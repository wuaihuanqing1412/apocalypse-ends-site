import { decodeAnySpell, FORMAT_META, MAX_PAYLOAD_BYTES, sanitizeFilename } from '../src/lib/spellCodec.js'
import { SPELL_CATEGORIES } from '../src/data/starterSpells.js'

const categories = new Set(SPELL_CATEGORIES.map(c => c.id).filter(id => id !== 'all'))
const formats = new Set(Object.keys(FORMAT_META))
const sorts = new Map([['latest', ''], ['likes', 'likes DESC, '], ['downloads', 'downloads DESC, ']])
const encoder = new TextEncoder()
const headers = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }
const json = (data, status = 200) => Response.json(data, { status, headers })
const clean = (v, limit) => typeof v === 'string' ? v.replace(/[\x00-\x1f\x7f]/g, ' ').trim().slice(0, limit) : ''
const maxBody = MAX_PAYLOAD_BYTES * 2 + 128 * 1024

class InputError extends Error {
  constructor(message, status = 400) {
    super(message)
    this.status = status
  }
}

async function readPost(request) {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json')
    throw new InputError('请使用 application/json', 415)
  if (!request.body) throw new InputError('缺少投稿内容')
  const reader = request.body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let text = '', size = 0
  try {
    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > maxBody) {
        await reader.cancel()
        throw new InputError('请求体过大', 413)
      }
      text += decoder.decode(value, { stream: true })
    }
    const data = JSON.parse(text + decoder.decode())
    if (data && typeof data === 'object' && !Array.isArray(data)) return data
  } catch (err) {
    if (err instanceof InputError) throw err
  }
  throw new InputError('请求必须为有效 JSON 对象')
}

function present(row) {
  let meta
  try { meta = JSON.parse(row.meta_json) } catch {}
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) meta = {}
  meta.features = Array.isArray(meta.features) ? meta.features.filter(f => typeof f === 'string').slice(0, 12) : []
  return {
    id: row.id, title: row.title, author: row.author, summary: row.summary,
    category: row.category, format: row.format, filename: row.filename,
    iconB64: row.icon_b64, sourcePreview: row.source_preview, payload: row.payload,
    meta, likes: row.likes, downloads: row.downloads, createdAt: row.created_at,
  }
}

async function list(db, params, backend) {
  const category = params.get('category') || 'all'
  const format = params.get('format') || 'all'
  const sort = params.get('sort') || 'latest'
  const query = clean(params.get('q'), 80)
  const limit = Math.min(100, Number(params.get('limit') || 30))
  const offset = Number(params.get('offset') || 0)
  if (!sorts.has(sort) || !Number.isInteger(limit) || limit < 1 || !Number.isSafeInteger(offset) || offset < 0)
    throw new InputError('排序或分页参数无效')
  const terms = [], values = []
  if (category !== 'all') {
    if (!categories.has(category)) throw new InputError('未知分类')
    terms.push('category = ?')
    values.push(category)
  }
  if (format !== 'all') {
    if (!formats.has(format)) throw new InputError('未知格式')
    if (format === 'aether_json') terms.push("format IN ('aether_json','aether_code')")
    else {
      terms.push('format = ?')
      values.push(format)
    }
  }
  if (query) {
    terms.push("instr(lower(title || ' ' || author || ' ' || summary || ' ' || source_preview || ' ' || meta_json), lower(?)) > 0")
    values.push(query)
  }
  const where = terms.length ? 'WHERE ' + terms.join(' AND ') : ''
  const { results } = await db.prepare(`SELECT id,title,author,summary,category,format,filename,icon_b64,
    source_preview,meta_json,likes,downloads,created_at FROM spells ${where}
    ORDER BY ${sorts.get(sort)}created_at DESC, id DESC LIMIT ? OFFSET ?`)
    .bind(...values, limit + 1, offset).all()
  return json({ ok: true, backend, items: results.slice(0, limit).map(present),
    nextOffset: results.length > limit ? offset + limit : null })
}

// Only use the edge-supplied client address or the local TCP peer, never forwarded headers.
async function identity(db, address, scope) {
  const { salt } = await db.prepare('SELECT salt FROM workshop_identity WHERE singleton = 1').first()
  const key = await crypto.subtle.importKey('raw', encoder.encode(salt), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const digest = await crypto.subtle.sign('HMAC', key, encoder.encode(scope + ':' + address))
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
}

async function checkRate(db, address) {
  const client = await identity(db, address, 'post')
  const now = Math.floor(Date.now() / 1000)
  const entry = await db.prepare(`INSERT INTO workshop_limits VALUES (?, ?, 1)
    ON CONFLICT(client) DO UPDATE SET attempts = CASE WHEN expires <= ? THEN 1 ELSE attempts + 1 END,
    expires = CASE WHEN expires <= ? THEN excluded.expires ELSE expires END
    WHERE expires <= ? OR attempts < 10 RETURNING attempts`)
    .bind(client, now + 600, now, now, now).first()
  if (!entry) throw new InputError('投稿过于频繁，请稍后再试', 429)
  if (entry.attempts === 1) await db.prepare('DELETE FROM workshop_limits WHERE expires <= ?').bind(now).run()
}

async function publish(db, request, address) {
  if (Number(request.headers.get('content-length')) > maxBody) throw new InputError('请求体过大', 413)
  await checkRate(db, address)
  const body = await readPost(request)
  const title = clean(body.title, 64)
  const author = clean(body.author, 32) || '匿名织法者'
  const summary = clean(body.summary, 320)
  const { category = 'combat', format = 'aether_json', payload } = body
  if (body.website || !title || !categories.has(category) || !formats.has(format))
    throw new InputError('请检查法术名、分类和格式')
  if (typeof payload !== 'string' || !payload.trim() || payload.includes('\0'))
    throw new InputError('缺少有效法术数据')
  if (encoder.encode(payload).length > MAX_PAYLOAD_BYTES) throw new InputError('法术超过 768 KiB 上限', 413)
  const ext = FORMAT_META[format].ext
  const filename = sanitizeFilename(clean(body.filename, 80) || title, ext)
  let spell
  try {
    spell = await decodeAnySpell(payload, filename)
  } catch {
    throw new InputError('无法解码法术，请检查源码、分享码或法术包大小')
  }
  // The browser sends decoded JSON for share codes. Direct clients may send AETHER1: as well.
  if (spell.format !== format && !(format === 'aether_code' && spell.format === 'aether_json'))
    throw new InputError('文件内容与格式不匹配')
  if (format === 'java' && !/(?:\bclass\s+[\w$]+[^{}]*|\bvoid\s+cast\s*\([^)]*\)\s*)\{/.test(spell.source))
    throw new InputError('Java 法术缺少类或 cast 定义')
  if (format === 'aether' && !/\bspell\s+[^{}]*\{/.test(spell.source))
    throw new InputError('AetherScript 缺少 spell 定义')
  const meta = { ...spell.meta, catalystItem: clean(spell.meta.catalystItem, 128),
    castResourceId: clean(spell.meta.castResourceId, 128), windupColor: clean(spell.meta.windupColor, 16) }
  const id = 'sp_' + crypto.randomUUID().replaceAll('-', '')
  const icon = /^iVBORw0KGgo[A-Za-z0-9+/]*={0,2}$/.test(spell.iconB64) ? spell.iconB64 : ''
  const row = await db.prepare(`INSERT INTO spells
    (id,title,author,summary,category,format,filename,icon_b64,source_preview,payload,meta_json)
    VALUES (?,?,?,?,?,?,?,?,?,?,?) RETURNING *`)
    .bind(id,title,author,summary,category,format,filename,icon,spell.source.slice(0,4000),
      spell.payload,JSON.stringify(meta)).first()
  return json({ ok: true, item: present(row) }, 201)
}

async function like(db, id, address) {
  const voter = await identity(db, address, 'like:' + id)
  await db.prepare('INSERT OR IGNORE INTO spell_likes SELECT id, ? FROM spells WHERE id = ?')
    .bind(voter, id).run()
  const row = await db.prepare('SELECT likes FROM spells WHERE id = ?').bind(id).first()
  if (!row) throw new InputError('未找到法术', 404)
  return json({ ok: true, likes: row.likes })
}

async function download(db, id) {
  const row = await db.prepare(`UPDATE spells SET downloads = downloads + 1 WHERE id = ?
    RETURNING title,filename,format,payload,downloads`).bind(id).first()
  if (!row) throw new InputError('未找到法术', 404)
  const ext = FORMAT_META[row.format]?.ext || '.aether.json'
  const filename = sanitizeFilename(row.filename || row.title, ext)
  const encoded = encodeURIComponent(new TextDecoder().decode(encoder.encode(filename))).replace(/['()*]/g, c => '%' + c.charCodeAt(0).toString(16))
  return new Response(row.payload, { headers: {
    ...headers,
    'content-type': ext === '.aether.json' ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8',
    'content-disposition': `attachment; filename="mythwoven_spell${ext}"; filename*=UTF-8''${encoded}`,
    'x-workshop-downloads': String(row.downloads),
  } })
}

export async function workshop(request, env, peer) {
  try {
    const url = new URL(request.url)
    const db = env.DB
    const backend = peer ? 'sqlite' : 'd1'
    const address = peer || request.headers.get('cf-connecting-ip') || 'local'
    const method = request.method
    const path = url.pathname.replace(/\/$/, '')
    if (!db) return json({ ok: false, mode: 'unconfigured', error: '未绑定工坊数据库' }, 503)
    if (method !== 'GET' && request.headers.has('origin') && request.headers.get('origin') !== url.origin)
      throw new InputError('仅允许同源操作', 403)
    if (path === '/api/health' && method === 'GET') {
      await db.prepare('SELECT 1 FROM spells, spell_likes, workshop_limits, workshop_identity LIMIT 0').all()
      return json({ ok: true, backend })
    }
    if (path === '/api/spells') {
      if (method === 'GET') return await list(db, url.searchParams, backend)
      if (method === 'POST') return await publish(db, request, address)
    } else {
      const match = /^\/api\/spells\/(sp_[0-9a-f]{12,32})(?:\/(like|download))?$/.exec(path)
      if (!match) throw new InputError('未找到接口或法术', 404)
      const [, id, action] = match
      if (action === 'like' && method === 'POST') return await like(db, id, address)
      if (action === 'download' && method === 'GET') return await download(db, id)
      if (!action && method === 'GET') {
        const row = await db.prepare('SELECT * FROM spells WHERE id = ?').bind(id).first()
        if (!row) throw new InputError('未找到法术', 404)
        return json({ ok: true, item: present(row) })
      }
      if (!action && method === 'DELETE') {
        if (!env.ADMIN_TOKEN) throw new InputError('管理删除未启用', 403)
        if (request.headers.get('authorization') !== 'Bearer ' + env.ADMIN_TOKEN)
          throw new InputError('管理员凭据无效', 401)
        const removed = await db.prepare('DELETE FROM spells WHERE id = ? RETURNING id').bind(id).first()
        if (!removed) throw new InputError('未找到法术', 404)
        return json({ ok: true, deleted: id })
      }
    }
    throw new InputError('此接口不支持该方法', 405)
  } catch (err) {
    if (err instanceof InputError) return json({ ok: false, error: err.message }, err.status)
    console.error('Workshop database request failed', err.name)
    return json({ ok: false, error: '工坊数据库暂不可用，请检查绑定与表结构' }, 503)
  }
}

export function onRequest({ request, env }) {
  return workshop(request, env)
}
