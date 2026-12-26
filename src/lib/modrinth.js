import { useEffect, useState } from 'react'

const PROJECT = 'apocalypse_end'
const API = `https://api.modrinth.com/v2/project/${PROJECT}`
const VERSION_API = `https://api.modrinth.com/v2/project/${PROJECT}/version?limit=1`
const CACHE_KEY = 'ae:modrinth:v1'
const TTL = 10 * 60 * 1000
const MAX_CACHE = 20_000

// 外部数据一律当作不可信输入：类型收窄、长度截断、去掉控制字符
const asCount = (v) => {
  const n = Number(v)
  return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0
}
const asText = (v, max = 80) =>
  typeof v === 'string' ? v.replace(/[<>\u0000-\u001f]/g, '').slice(0, max) : ''
const asList = (v, max = 8) =>
  Array.isArray(v) ? v.filter((x) => typeof x === 'string').slice(0, max).map((x) => asText(x, 32)) : []


export function formatCount(n) {
  if (!Number.isFinite(n)) return '—'
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
  if (n >= 10_000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`
  return n.toLocaleString('en-US')
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw || raw.length > MAX_CACHE) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed.at !== 'number' || Date.now() - parsed.at > TTL) return null
    const data = parsed.data
    if (!data || typeof data !== 'object' || !Number.isFinite(data.downloads)) return null
    return data
  } catch {
    return null
  }
}

function writeCache(data) {
  try {
    const raw = JSON.stringify({ at: Date.now(), data })
    if (raw.length > MAX_CACHE) return
    localStorage.setItem(CACHE_KEY, raw)
  } catch {
    /* ignore quota / private mode */
  }
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    mode: 'cors',
  })
  if (!res.ok) throw new Error(`Modrinth ${res.status}`)
  return res.json()
}

export async function fetchModrinthStats() {
  const [project, versions] = await Promise.all([
    fetchJson(API),
    fetchJson(VERSION_API).catch(() => []),
  ])
  if (!project || typeof project !== 'object') throw new Error('Invalid Modrinth payload')
  const latest = Array.isArray(versions) && versions[0] ? versions[0] : null
  const icon = asText(project.icon_url, 300)
  return {
    downloads: asCount(project.downloads),
    followers: asCount(project.followers),
    updated: asText(project.updated, 40),
    published: asText(project.published, 40),
    title: asText(project.title, 80),
    icon: icon.startsWith('https://cdn.modrinth.com/') ? icon : '',
    gameVersions: asList(project.game_versions),
    loaders: asList(project.loaders, 4),
    latestVersion: latest
      ? {
          version: asText(latest.version_number, 40),
          name: asText(latest.name, 80),
          date: asText(latest.date_published, 40),
          downloads: asCount(latest.downloads),
          gameVersions: asList(latest.game_versions),
          loaders: asList(latest.loaders, 4),
        }
      : null,
    fetchedAt: Date.now(),
  }
}

/**
 * 实时跟随 Modrinth：先读 10 分钟缓存，再后台刷新；每 5 分钟自动同步一次。
 */
export function useModrinthStats() {
  const [stats, setStats] = useState(() => readCache())
  const [loading, setLoading] = useState(!stats)
  const [error, setError] = useState(null)

  useEffect(() => {
    let alive = true

    const load = async () => {
      try {
        const data = await fetchModrinthStats()
        if (!alive) return
        setStats(data)
        setError(null)
        writeCache(data)
      } catch (e) {
        if (alive) setError(e instanceof Error ? e.message : 'fetch failed')
      } finally {
        if (alive) setLoading(false)
      }
    }

    load()
    const timer = setInterval(load, 5 * 60 * 1000)
    return () => {
      alive = false
      clearInterval(timer)
    }
  }, [])

  return { stats, loading, error }
}
