import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { openDatabase, apiMiddleware } from '../server/local.mjs'
import { onRequest } from '../functions/api/spells.js'
import { encodeShareCode, MAX_PAYLOAD_BYTES, decodeAnySpell } from '../src/lib/spellCodec.js'

const source = 'spell "星河" () { play_sound("test") }'
const payload = JSON.stringify({ name: '星河', source, cooldownTicks: 0 })
const post = { title: '星河', payload, format: 'aether_json', category: 'vfx' }

function fixture(t) {
  const DB = openDatabase(':memory:')
  t.after(() => DB.close())
  const env = { DB }
  const request = (path = '', method = 'GET', data, headers = {}) => onRequest({
    env, request: new Request('https://example.test/api/spells' + path, {
      method, headers: { 'content-type': 'application/json', ...headers },
      body: data === undefined ? undefined : JSON.stringify(data),
    })
  })
  const publish = async (record = post) => {
    const res = await request('', 'POST', record)
    assert.equal(res.status, 201)
    return (await res.json()).item
  }
  return { request, publish, env }
}

test('Pages entry points import successfully and unbound database fails explicitly', async () => {
  for (const path of ['health', 'spells/[id]', 'spells/[id]/like', 'spells/[id]/download']) {
    const route = await import('../functions/api/' + path + '.js')
    const res = await route.onRequest({ request: new Request('https://example.test/api/health'), env: {} })
    assert.equal(res.status, 503)
  }
})

test('four formats, old code alias, decoded share-code uploads and derived fields', async t => {
  const { publish, request } = fixture(t)
  const code = await encodeShareCode(payload)
  const parsed = await decodeAnySpell(code)
  const cases = [
    [post.format, payload, payload],
    ['aether_code', code, payload],
    ['aether_code', parsed.payload, payload],
    ['aether', source, source],
    ['java', 'void cast(AetherSpellContext ctx) {}', 'void cast(AetherSpellContext ctx) {}'],
    ['java', 'public class Star implements AetherSpell {}', 'public class Star implements AetherSpell {}'],
  ]
  for (const [format, body, expected] of cases) {
    const item = await publish({ ...post, payload: body, format, sourcePreview: 'fake', likes: 10000,
      meta: { features: ['fake'] }, filename: '../星河\r\n.exe' })
    assert.equal(item.likes, 0)
    assert.ok(!item.meta.features.includes('fake'))
    assert.doesNotMatch(item.filename, /[\\/\r\n]/)
    assert.equal(item.sourcePreview, format === 'java' ? body : source)
    if (format.startsWith('aether_')) assert.equal(item.meta.cooldownTicks, 0)
    const res = await request('/' + item.id + '/download')
    assert.equal(await res.text(), expected)
    assert.equal(res.headers.get('x-workshop-downloads'), '1')
    assert.match(res.headers.get('content-disposition'), /^attachment;/)
    const detail = (await (await request('/' + item.id)).json()).item
    assert.equal(detail.downloads, 1)
    assert.equal(detail.payload, expected)
  }
  const legacy = await publish({ ...post, payload: JSON.stringify({ code: source }) })
  assert.equal(legacy.sourcePreview, source)
})

test('search, literal wildcards, pagination, grouping, sorting and list size', async t => {
  const { publish, request } = fixture(t)
  const a = await publish({ ...post, title: '100%_星' })
  await publish({ ...post, title: 'foo', format: 'aether_code' })
  await publish({ ...post, payload: source, format: 'aether', category: 'combat' })
  const list = async p => (await (await request('?' + p)).json())
  assert.equal((await list('category=vfx&format=aether_json')).items.length, 2)
  assert.equal((await list('q=%25_')).items.length, 1)
  assert.equal((await list('q=OGG')).items.length, 3)
  const first = await list('limit=2')
  assert.equal(first.nextOffset, 2)
  assert.ok(!('payload' in first.items[0]))
  const last = await list('limit=2&offset=2')
  assert.equal(last.nextOffset, null)
  assert.equal(new Set([...first.items, ...last.items].map(s => s.id)).size, 3)
  await request('/' + a.id + '/like', 'POST')
  assert.equal((await list('sort=likes')).items[0].id, a.id)
  assert.equal((await request('?offset=-1')).status, 400)
  assert.equal((await request('?sort=invalid')).status, 400)
})

test('idempotent likes, simultaneous downloads, admin deletion and cleanup', async t => {
  const { publish, request, env } = fixture(t)
  const path = '/' + (await publish()).id
  await Promise.all(Array.from({length: 8}, () => request(path + '/like', 'POST')))
  assert.equal((await (await request(path)).json()).item.likes, 1)
  await request(path + '/like', 'POST', undefined, { 'cf-connecting-ip': '192.0.2.2' })
  assert.equal((await (await request(path)).json()).item.likes, 2)
  const files = await Promise.all(Array.from({length: 8}, () => request(path + '/download')))
  assert.equal(new Set(files.map(r => r.headers.get('x-workshop-downloads'))).size, 8)
  assert.equal((await request(path, 'DELETE')).status, 403)
  env.ADMIN_TOKEN = crypto.randomUUID()
  assert.equal((await request(path, 'DELETE')).status, 401)
  const auth = { authorization: 'Bearer ' + env.ADMIN_TOKEN }
  assert.equal((await request(path, 'DELETE', undefined, auth)).status, 200)
  assert.equal((await request(path, 'DELETE', undefined, auth)).status, 404)
  assert.equal((await request(path + '/like', 'POST')).status, 404)
  assert.equal((await request(path + '/download')).status, 404)
  assert.equal(env.DB.prepare('SELECT count(*) AS n FROM spell_likes').first().n, 0)
})

test('invalid submissions, limits and bounded decompression', async t => {
  const { request } = fixture(t)
  for (const patch of [{category: 'other'}, {website:'spam'}, {payload:'{"name":"empty"}'}, {payload: 'bad'}]) {
    assert.equal((await request('', 'POST', {...post, ...patch})).status, 400)
  }
  assert.equal((await request('', 'POST', post, { origin:'https://elsewhere.test' })).status, 403)
  const large = '大'.repeat(MAX_PAYLOAD_BYTES / 3 + 1)
  assert.equal((await request('', 'POST', {...post, payload:large})).status, 413)
  await assert.rejects(encodeShareCode({source:large}), /768 KiB/)
  const { gzipSync } = await import('node:zlib')
  const compressed = 'AETHER1:' + gzipSync(JSON.stringify({source:large})).toString('base64url')
  await assert.rejects(decodeAnySpell(compressed), /768 KiB/)
  assert.equal((await request('', 'POST', {...post,format:'aether_code',payload:compressed})).status, 400)
  for (let i=0;i<4;i++) assert.equal((await request('', 'POST', post)).status, 201)
  assert.equal((await request('', 'POST', post)).status, 429)
})

test('real HTTP and disk SQLite persistence across reopen', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'mythwoven-site-'))
  const filename = join(dir, 'test.sqlite')
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  for (let pass=0;pass<2;pass++) {
    const db = openDatabase(filename)
    const server = createServer(apiMiddleware(db)).listen(0, '127.0.0.1')
    await once(server, 'listening')
    try {
      const url = 'http://127.0.0.1:' + server.address().port + '/api/spells'
      if (!pass) {
        const res = await fetch(url, {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(post)})
        assert.equal(res.status, 201)
      }
      const data = await (await fetch(url)).json()
      assert.equal(data.backend, 'sqlite')
      assert.equal(data.items.length, 1)
      assert.equal(data.items[0].title, '星河')
    } finally {
      await new Promise(resolve => server.close(resolve))
      db.close()
    }
  }
})
