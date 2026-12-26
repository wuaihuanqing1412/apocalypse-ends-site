import { createServer } from 'node:http'
import { createReadStream, readFileSync, statSync } from 'node:fs'
import { extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { openDatabase, apiMiddleware } from './local.mjs'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
if (!statSync(resolve(dist, 'index.html'), { throwIfNoEntry: false })?.isFile()) {
  throw Error('Run pnpm build before pnpm start')
}
const types = {
  '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.mcmeta': 'application/json',
  '.html': 'text/html', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.txt': 'text/plain', '.woff2': 'font/woff2',
}
const common = { 'X-Content-Type-Options': 'nosniff' }
for (const line of readFileSync(resolve(dist, '_headers'), 'utf8').split(/\r?\n/).slice(1)) {
  if (!line.startsWith('  ')) break
  const split = line.indexOf(':')
  const name = line.slice(0, split).trim()
  if (name !== 'Strict-Transport-Security') common[name] = line.slice(split + 1).trim().replace('; upgrade-insecure-requests', '')
}
const db = openDatabase()
const api = apiMiddleware(db)
const server = createServer((req, res) => api(req, res, () => {
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end()
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    const name = path === '/' ? 'index.html' : path.slice(1)
    const file = resolve(dist, name)
    const type = types[extname(file).toLowerCase()]
    if (!type || !file.startsWith(dist) || name.includes('\\') || name.includes(':') ||
        name.split('/').some(part => part.startsWith('.') && part !== '.well-known') ||
        !statSync(file, { throwIfNoEntry: false })?.isFile()) return res.writeHead(404).end()
    res.writeHead(200, { ...common, 'content-type': type })
    if (req.method === 'HEAD') return res.end()
    createReadStream(file).on('error', () => res.destroy()).pipe(res)
  } catch {
    res.writeHead(400).end()
  }
}))
server.once('close', db.close)
server.listen(Number(process.env.PORT || 4173), '127.0.0.1', () => {
  console.log('Mythwoven workshop http://127.0.0.1:' + server.address().port + '/#/workshop')
})
