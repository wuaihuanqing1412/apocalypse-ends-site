import { DatabaseSync } from 'node:sqlite'
import { mkdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Readable } from 'node:stream'
import { workshop } from './workshop.js'

const root = fileURLToPath(new URL('../', import.meta.url))

export function openDatabase(file = process.env.WORKSHOP_DB || resolve(root, '.workshop/workshop.sqlite')) {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true })
  const db = new DatabaseSync(file)
  db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;')
  db.exec(readFileSync(resolve(root, 'db/schema.sql'), 'utf8'))
  // Only the small D1 statement surface used by workshop.js is needed locally.
  return {
    close: () => db.close(),
    prepare(sql) {
      const stmt = db.prepare(sql)
      const bound = (...args) => ({
        bind: bound,
        all: () => ({ results: stmt.all(...args) }),
        first: () => stmt.get(...args) ?? null,
        run: () => stmt.run(...args),
      })
      return bound()
    },
  }
}

export function apiMiddleware(DB) {
  return async (req, res, next) => {
    if (!req.url.startsWith('/api/')) return next()
    try {
      const opts = { method: req.method, headers: req.headers }
      if (req.method === 'POST') {
        opts.body = Readable.toWeb(req)
        opts.duplex = 'half'
      }
      const protocol = req.socket.encrypted ? 'https' : 'http'
      const request = new Request(protocol + '://' + req.headers.host + req.url, opts)
      const response = await workshop(request, { DB, ADMIN_TOKEN: process.env.ADMIN_TOKEN }, req.socket.remoteAddress)
      res.writeHead(response.status, Object.fromEntries(response.headers))
      res.end(Buffer.from(await response.arrayBuffer()))
    } catch {
      if (!res.headersSent) res.writeHead(400, { 'content-type': 'application/json' })
      res.end('{"ok":false,"error":"Invalid request"}')
    }
  }
}

export function attachWorkshop(server) {
  const db = openDatabase()
  server.middlewares.use(apiMiddleware(db))
  server.httpServer?.once('close', db.close)
}
