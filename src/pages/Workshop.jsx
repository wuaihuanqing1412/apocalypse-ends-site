import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { useLang } from '../i18n.jsx'
import { itemIcon } from '../lib/itemIcons.js'
import {
  decodeAnySpell,
  encodeShareCode,
  FORMAT_META,
  TRIGGER_LABELS,
  triggerFileDownload,
} from '../lib/spellCodec.js'
import { SPELL_CATEGORIES, STARTER_SPELLS } from '../data/starterSpells.js'

const PAGE_SIZE = 24
const LOCAL_STORE_KEY = 'mw_workshop_local_spells_v1'
const LIKED_STORE_KEY = 'mw_workshop_liked_ids_v1'

function loadLocalSpells() {
  try {
    const raw = localStorage.getItem(LOCAL_STORE_KEY)
    const parsed = JSON.parse(raw || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveLocalSpells(list) {
  try {
    localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(list.slice(0, 30)))
  } catch {
    return false
  }
}

function loadLikedSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem(LIKED_STORE_KEY) || '[]'))
  } catch {
    return new Set()
  }
}

function saveLikedSet(set) {
  try {
    localStorage.setItem(LIKED_STORE_KEY, JSON.stringify([...set]))
  } catch {
    /* ignore */
  }
}

export default function Workshop() {
  const { lang, pick } = useLang()
  const zh = lang === 'zh'

  const [cloudMode, setCloudMode] = useState('checking') // 'checking' | 'cloud' | 'local'
  const [cloudSpells, setCloudSpells] = useState([])
  const [localSpells, setLocalSpells] = useState(() => loadLocalSpells())
  const [likedIds, setLikedIds] = useState(() => loadLikedSet())

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [formatFilter, setFormatFilter] = useState('all')
  const [sortBy, setSortBy] = useState('latest')

  const [backend, setBackend] = useState('')
  const [offset, setOffset] = useState(0)
  const [nextOffset, setNextOffset] = useState(null)
  const [revision, setRevision] = useState(0)
  const [loadingList, setLoadingList] = useState(true)
  const detailRequest = useRef(0)
  const decodeRequest = useRef(0)
  const [selected, setSelected] = useState(null)
  const [selectedLoading, setSelectedLoading] = useState(false)
  const [toast, setToast] = useState('')

  // Upload modal state
  const [uploadOpen, setUploadOpen] = useState(false)
  const [rawInput, setRawInput] = useState('')
  const [rawFileName, setRawFileName] = useState('')
  const [parsed, setParsed] = useState(null)
  const [parseError, setParseError] = useState('')
  const [author, setAuthor] = useState('')
  const [titleOverride, setTitleOverride] = useState('')
  const [summary, setSummary] = useState('')
  const [uploadCat, setUploadCat] = useState('combat')
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 2800)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    setLoadingList(true)
    const timer = setTimeout(async () => {
      const params = new URLSearchParams({
        q: query.trim(), category, format: formatFilter, sort: sortBy,
        limit: String(PAGE_SIZE), offset: String(offset),
      })
      const timeout = setTimeout(() => controller.abort('timeout'), 10000)
      try {
        const res = await fetch('/api/spells?' + params, { signal, headers: { accept: 'application/json' } })
        if (!res.ok || !res.headers.get('content-type')?.includes('application/json')) throw new Error()
        const data = await res.json()
        if (!data?.ok || !Array.isArray(data.items)) throw new Error()
        if (signal.aborted) return
        setCloudMode('cloud')
        setBackend(data.backend)
        setCloudSpells(data.items)
        setNextOffset(data.nextOffset ?? null)
      } catch {
        if (signal.aborted && signal.reason !== 'timeout') return
        setCloudMode('local')
        setNextOffset(null)
      } finally {
        clearTimeout(timeout)
        if (!signal.aborted || signal.reason === 'timeout') setLoadingList(false)
      }
    }, query ? 240 : 0)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query, category, formatFilter, sortBy, offset, revision])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelected(null)
        setUploadOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  // Merge community spells + official starter presets
  const allSpells = useMemo(() => {
    const base = cloudMode === 'cloud' ? [...cloudSpells, ...STARTER_SPELLS] : [...localSpells, ...STARTER_SPELLS]
    const seen = new Set()
    return base.filter((s) => {
      if (seen.has(s.id)) return false
      seen.add(s.id)
      return true
    })
  }, [cloudMode, cloudSpells, localSpells])

  const filteredSpells = useMemo(() => {
    if (cloudMode === 'cloud' && !STARTER_SPELLS.length) return cloudSpells
    const q = query.trim().toLowerCase()
    const list = allSpells.filter((s) => {
      if (category !== 'all' && s.category !== category) return false
      if (formatFilter !== 'all') {
        if (formatFilter === 'aether_json' && s.format !== 'aether_json' && s.format !== 'aether_code') return false
        if (formatFilter !== 'aether_json' && s.format !== formatFilter) return false
      }
      if (
        q &&
        !`${s.title} ${s.author} ${s.summary} ${s.sourcePreview || ''} ${(s.meta?.features || []).join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        return false
      }
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'likes') return (b.likes || 0) - (a.likes || 0)
      if (sortBy === 'downloads') return (b.downloads || 0) - (a.downloads || 0)
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
    })
  }, [allSpells, category, formatFilter, query, sortBy, cloudMode, cloudSpells])

  const openSpellDetail = async (spell) => {
    const version = ++detailRequest.current
    setSelected(spell)
    setSelectedLoading(false)
    if (cloudMode === 'cloud' && !spell.official && !spell.payload) {
      setSelectedLoading(true)
      try {
        const res = await fetch(`/api/spells/${encodeURIComponent(spell.id)}`)
        const data = await res.json()
        if (!res.ok || !data?.ok || !data.item?.payload) throw new Error()
        if (version === detailRequest.current) setSelected(cur => cur?.id === spell.id ? data.item : cur)
      } catch {
        if (version === detailRequest.current) {
          setSelected(null)
          showToast(zh ? '无法读取完整法术，请刷新重试' : 'Could not load spell. Please refresh.')
          setRevision(r => r + 1)
        }
      } finally {
        if (version === detailRequest.current) setSelectedLoading(false)
      }
    }
  }

  const handleDecodeInput = async (text, fname = '') => {
    const version = ++decodeRequest.current
    setParsed(null)
    setRawInput(text)
    if (fname) setRawFileName(fname)
    if (!text.trim()) {
      setParsed(null)
      setParseError('')
      return
    }
    try {
      const res = await decodeAnySpell(text, fname || rawFileName)
      if (version !== decodeRequest.current) return
      setParsed(res)
      setTitleOverride(res.title)
      setParseError('')
    } catch (err) {
      if (version !== decodeRequest.current) return
      setParsed(null)
      setParseError(err?.message || '解析失败')
    }
  }

  const handleFileSelected = async (file) => {
    if (!file) return
    const version = ++decodeRequest.current
    setParsed(null)
    if (file.size > 768 * 1024) {
      setParseError('文件体积超过 768 KiB 上限（与模组 SpellShareCodec 限制一致）')
      return
    }
    const text = await file.text()
    if (version === decodeRequest.current) await handleDecodeInput(text, file.name)
  }

  const handlePublish = async (e) => {
    e.preventDefault()
    if (submitting || cloudMode === 'checking' || loadingList) return
    if (!parsed) {
      setParseError(zh ? '请先粘贴有效法术代码或上传 .aether.json / .java / .aether 文件' : 'Please load a valid spell first')
      return
    }
    const finalTitle = (titleOverride || parsed.title).trim().slice(0, 64)
    const finalAuthor = author.trim().slice(0, 32) || (zh ? '匿名织法者' : 'Anonymous Weaver')
    const finalSummary =
      summary.trim().slice(0, 320) ||
      (zh ? '玩家分享的 AetherScript 自定义法术。' : 'Community-created AetherScript custom spell.')

    const newRecord = {
      title: finalTitle,
      author: finalAuthor,
      summary: finalSummary,
      category: uploadCat,
      format: parsed.format,
      filename: parsed.filename,
      iconB64: parsed.iconB64,
      sourcePreview: (parsed.source || parsed.payload).slice(0, 4000),
      payload: parsed.payload,
      meta: parsed.meta,
      website: honeypot,
    }

    setSubmitting(true)
    try {
      if (cloudMode === 'cloud') {
        const res = await fetch('/api/spells', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ title: finalTitle, author: finalAuthor, summary: finalSummary,
            category: uploadCat, format: parsed.format, filename: parsed.filename,
            payload: parsed.payload, website: honeypot }),
        })
        const data = await res.json()
        if (!res.ok || !data?.ok) {
          throw new Error(data?.error || '发布失败')
        }
        setQuery('')
        setCategory('all')
        setFormatFilter('all')
        setSortBy('latest')
        setOffset(0)
        setRevision(r => r + 1)
        setSelected(data.item)
        showToast(zh ? `✦ 法术「${finalTitle}」已保存至工坊数据库` : 'Published to the workshop.')
      } else {
        const localItem = {
          ...newRecord,
          id: `local_${Date.now().toString(36)}`,
          likes: 0,
          downloads: 0,
          createdAt: new Date().toISOString().slice(0, 10),
        }
        const next = [localItem, ...localSpells]
        if (saveLocalSpells(next) === false) throw new Error(zh ? '浏览器存储空间不足' : 'Browser storage full')
        setLocalSpells(next)
        showToast(zh ? `✦ 仅保存在此浏览器，联网后需重新发布` : `Saved locally for preview`)
      }
      setUploadOpen(false)
      setRawInput('')
      setRawFileName('')
      setParsed(null)
      setTitleOverride('')
      setSummary('')
    } catch (err) {
      setParseError(err?.message || '发布失败，请稍后重试')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDownloadOriginal = async (spell) => {
    if (spell.id.startsWith('sp_')) {
      try {
        const res = await fetch(`/api/spells/${encodeURIComponent(spell.id)}/download`)
        if (!res.ok || !res.headers.get('content-disposition')?.startsWith('attachment')) throw new Error()
        triggerFileDownload(spell.filename, await res.blob(), res.headers.get('content-type').split(';')[0])
        const downloads = Number(res.headers.get('x-workshop-downloads'))
        setCloudSpells(prev => prev.map(s => s.id === spell.id ? { ...s, downloads } : s))
        setSelected(cur => cur?.id === spell.id ? { ...cur, downloads } : cur)
        showToast(zh ? `已开始下载 ${spell.filename}` : `Downloading ${spell.filename}`)
      } catch {
        showToast(zh ? '下载失败，请稍后再试' : 'Download failed. Please retry.')
      }
      return
    }
    const content = spell.payload || spell.sourcePreview || ''
    const mime = spell.format === 'java' || spell.format === 'aether' ? 'text/plain' : 'application/json'
    triggerFileDownload(spell.filename || `${spell.title}.aether.json`, content, mime)
    showToast(zh ? `⬇ 已下载 ${spell.filename}（放入 config/mythwoven_spells/ 导入）` : `Downloaded ${spell.filename}`)
  }

  const handleCopyShareCode = async (spell) => {
    try {
      const payload = spell.payload || ''
      if (!payload) throw new Error('无完整数据')
      const code = await encodeShareCode(payload)
      await navigator.clipboard.writeText(code)
      showToast(zh ? '✦ 已复制 AETHER1 分享码！进游戏工作室点「剪贴板导入」即可' : 'Copied AETHER1 share code!')
    } catch {
      showToast(zh ? '复制失败，请点击下载 .aether.json 文件' : 'Copy failed; download .aether.json instead')
    }
  }

  const handleCopySource = async (spell) => {
    try {
      const txt = spell.payload ? (await decodeAnySpell(spell.payload, spell.filename)).source : spell.sourcePreview
      if (!txt) throw new Error()
      await navigator.clipboard.writeText(txt)
      showToast(zh ? '✦ 已复制法术源码至剪贴板' : 'Copied spell source!')
    } catch {
      showToast(zh ? '复制失败，请手动选中复制' : 'Copy failed')
    }
  }

  const handleLike = async (spell) => {
    if (likedIds.has(spell.id)) {
      showToast(zh ? '你已经给这枚法术点过赞啦' : 'Already liked')
      return
    }
    if (spell.id.startsWith('sp_')) {
      try {
        const res = await fetch(`/api/spells/${encodeURIComponent(spell.id)}/like`, { method: 'POST' })
        const data = await res.json()
        if (!res.ok || !data?.ok) throw new Error()
        setCloudSpells(prev => prev.map(s => s.id === spell.id ? { ...s, likes: data.likes } : s))
        setSelected(cur => cur?.id === spell.id ? { ...cur, likes: data.likes } : cur)
      } catch {
        showToast(zh ? '点赞失败，请稍后重试' : 'Like failed. Please retry.')
        return
      }
    } else {
      setLocalSpells((prev) => {
        const updated = prev.map((s) => (s.id === spell.id ? { ...s, likes: (s.likes || 0) + 1 } : s))
        saveLocalSpells(updated)
        return updated
      })
      setSelected((cur) => (cur && cur.id === spell.id ? { ...cur, likes: (cur.likes || 0) + 1 } : cur))
    }
    const nextLiked = new Set([...likedIds, spell.id])
    setLikedIds(nextLiked)
    saveLikedSet(nextLiked)
    showToast(zh ? '♥ 感谢点赞支持作者！' : '♥ Liked!')
  }

  return (
    <>
      <header className="page-hero">
        <div className="page-hero__bg" />
        <div className="wrap page-hero__inner">
          <span className="eyebrow">{zh ? '社区共创 · AETHERSCRIPT WORKSHOP' : 'COMMUNITY · AETHERSCRIPT WORKSHOP'}</span>
          <h1 className="display page-title gold-text">{zh ? '玩家法术工坊' : 'Community Spell Workshop'}</h1>
          <p className="page-lead">
            {zh
              ? '上传与分享你在游戏内编织的原创法术！原生兼容 AETHER1 剪贴板分享码、.aether.json 便携法术包、.java 统一 SDK 源码与 .aether 纯脚本，一键在线解码像素图标并下载至 config/mythwoven_spells/ 即可导入游玩。'
              : 'Share and download custom AetherScript spells in .aether.json, AETHER1 share codes, .java SDK source, or raw .aether scripts — decoded live in your browser and ready to drop into config/mythwoven_spells/.'}
          </p>

          <div className="workshop-hero-actions">
            <button type="button" className="btn btn--primary" onClick={() => setUploadOpen(true)}>
              ✦ {zh ? '上传 / 分享我的法术' : 'Upload / Share Spell'}
            </button>
            <Link className="btn btn--ghost" to="/systems?tab=programming">
              {zh ? '查看 AetherScript 编程文档 →' : 'AetherScript Docs →'}
            </Link>
            <span className={`workshop-status ${cloudMode === 'cloud' ? 'is-cloud' : ''}`}>
              <i />
              {cloudMode === 'checking' ? (zh ? '正在连接工坊…' : 'Connecting…')
                : cloudMode === 'cloud'
                  ? backend === 'sqlite' ? (zh ? '已连接站点数据库（SQLite）' : 'Site database connected (SQLite)')
                    : (zh ? '云端社区已连接（Cloudflare D1）' : 'Cloud community connected (D1)')
                  : (zh ? '社区未连接，仅保存在浏览器' : 'Offline · browser storage only')}
            </span>
            {cloudMode === 'local' && <button type="button" className="filter-pill" onClick={() => setRevision(r => r + 1)}>
              {zh ? '重试连接' : 'Reconnect'}
            </button>}
          </div>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="workshop-toolbar panel">
              <div className="workshop-toolbar__row">
                <input
                  type="search" maxLength={80}
                  className="crystal-search"
                  style={{ marginBottom: 0, flex: '1 1 280px' }}
                  value={query}
                  onChange={(e) => { setOffset(0); setQuery(e.target.value) }}
                  placeholder={zh ? '搜索法术名、作者、效果或脚本关键词（如：步枪、星环、raycast、java）…' : 'Search spell title, author, or code…'}
                />
                <div className="workshop-sort">
                  {[
                    { id: 'latest', zh: '最新发布', en: 'Latest' },
                    { id: 'likes', zh: '最多点赞', en: 'Most Liked' },
                    { id: 'downloads', zh: '最多下载', en: 'Most Downloaded' },
                  ].map((s) => (
                    <button
                      type="button"
                      key={s.id}
                      className={`filter-pill ${sortBy === s.id ? 'is-on' : ''}`}
                      onClick={() => { setOffset(0); setSortBy(s.id) }}
                    >
                      {zh ? s.zh : s.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-pills" style={{ marginBottom: 8 }}>
                {SPELL_CATEGORIES.map((c) => (
                  <button
                    type="button"
                    key={c.id}
                    className={`filter-pill ${category === c.id ? 'is-on' : ''}`}
                    onClick={() => { setOffset(0); setCategory(c.id) }}
                  >
                    {zh ? c.zh : c.en}
                  </button>
                ))}
              </div>

              <div className="filter-pills" style={{ marginBottom: 0 }}>
                {[
                  { id: 'all', zh: '全部格式', en: 'All Formats', color: '#f0c259' },
                  { id: 'aether_json', zh: '.aether.json / 分享码', en: '.aether.json / Share Code', color: '#9b7bff' },
                  { id: 'java', zh: '.java 源码', en: '.java SDK', color: '#f0c259' },
                  { id: 'aether', zh: '.aether 纯脚本', en: '.aether Script', color: '#3ce8d8' },
                ].map((f) => (
                  <button
                    type="button"
                    key={f.id}
                    className={`filter-pill ${formatFilter === f.id ? 'is-on' : ''}`}
                    style={{ '--st': f.color }}
                    onClick={() => { setOffset(0); setFormatFilter(f.id) }}
                  >
                    {zh ? f.zh : f.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="workshop-grid">
              {filteredSpells.map((sp) => {
                const fm = FORMAT_META[sp.format] || FORMAT_META.aether_json
                const catObj = SPELL_CATEGORIES.find((c) => c.id === sp.category)
                return (
                  <article className="panel workshop-card" key={sp.id} style={{ '--st': fm.color }}>
                    <div className="workshop-card__head">
                      <div className="workshop-card__icon">
                        {sp.iconB64 ? (
                          <img src={`data:image/png;base64,${sp.iconB64}`} alt="" />
                        ) : (
                          <img src={itemIcon('aether_codex.png')} alt="" />
                        )}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="workshop-card__badges">
                          <span className="tier" style={{ '--f': fm.color }}>
                            {zh ? fm.zh : fm.en}
                          </span>
                          {sp.official ? (
                            <span className="tier" style={{ '--f': '#f0c259' }}>
                              {zh ? '官方精选' : 'Official'}
                            </span>
                          ) : null}
                          {catObj ? <span className="workshop-card__cat">{zh ? catObj.zh : catObj.en}</span> : null}
                        </div>
                        <h3>{sp.title}</h3>
                        <div className="workshop-card__author">
                          by <b>{sp.author}</b> · {String(sp.createdAt || '').slice(0, 10)}
                        </div>
                      </div>
                    </div>

                    <p className="workshop-card__summary">{sp.summary}</p>

                    {sp.meta?.features?.length ? (
                      <div className="workshop-card__feats">
                        {sp.meta.features.slice(0, 4).map((ft) => (
                          <span key={ft}>{ft}</span>
                        ))}
                      </div>
                    ) : null}

                    <div className="workshop-card__foot">
                      <div className="workshop-card__counts">
                        <span>♥ {sp.likes || 0}</span>
                        <span>⬇ {sp.downloads || 0}</span>
                      </div>
                      <div className="workshop-card__btns">
                        <button type="button" className="filter-pill is-on" onClick={() => openSpellDetail(sp)}>
                          {zh ? '查看与下载 →' : 'Inspect & Download →'}
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            {loadingList && <p role="status">{zh ? '正在查询法术…' : 'Loading spells…'}</p>}
            {cloudMode === 'cloud' && (offset > 0 || nextOffset !== null) && (
              <div className="filter-pills" style={{ justifyContent: 'center', marginTop: 24 }}>
                <button className="filter-pill" disabled={loadingList || !offset} onClick={() => setOffset(Math.max(0, offset - PAGE_SIZE))}>
                  {zh ? '上一页' : 'Previous'}
                </button>
                <span>{offset / PAGE_SIZE + 1}</span>
                <button className="filter-pill" disabled={loadingList || nextOffset === null} onClick={() => setOffset(nextOffset)}>
                  {zh ? '下一页' : 'Next'}
                </button>
              </div>
            )}
            {!loadingList && filteredSpells.length === 0 ? (
              <div className="panel workshop-empty">
                <b>
                  {!query.trim() && category === 'all' && formatFilter === 'all' && !offset
                    ? zh
                      ? '工坊当前还没有玩家发布的法术'
                      : 'No spells published yet'
                    : zh
                      ? '没有符合当前筛选条件的法术'
                      : 'No matching spells'}
                </b>
                <p>
                  {!query.trim() && category === 'all' && formatFilter === 'all' && !offset
                    ? zh
                      ? '支持拖拽上传你在游戏内导出的 .aether.json、.java、.aether 文件，或直接粘贴 AETHER1: 剪贴板分享码发布第一枚法术。'
                      : 'Upload your exported .aether.json, .java, .aether file or paste an AETHER1: share code to publish the first spell.'
                    : zh
                      ? '试试清空搜索关键词或切换其他分类/格式筛选。'
                      : 'Try clearing your search query or changing filters.'}
                </p>
                {!query.trim() && category === 'all' && formatFilter === 'all' && !offset ? (
                  <button type="button" className="btn btn--primary" onClick={() => setUploadOpen(true)}>
                    ✦ {zh ? '发布第一枚原创法术' : 'Publish First Spell'}
                  </button>
                ) : null}
              </div>
            ) : null}

            <div className="aside-note" style={{ marginTop: 32 }}>
              <h4>{zh ? '游戏内导入指南（四种格式通用）' : 'How to Import into Minecraft'}</h4>
              <p style={{ lineHeight: 1.85 }}>
                {zh
                  ? '① 剪贴板快导：点击法术卡片的「复制 AETHER1 分享码」，在游戏中打开 AetherScript 工作室 → 点击「导入/导出」→「剪贴板导入」即可一键还原（含自定义 32×32 图标、蓝图/多体工程与内嵌音效）。② 文件导入：直接下载 .aether.json / .java / .aether 文件放入游戏目录 config/mythwoven_spells/，在工作室「导入/导出」列表单击即可解析导入！'
                  : '1) Clipboard: Click Copy AETHER1 Share Code and paste inside AetherScript Studio → Import/Export. 2) File: Download .aether.json / .java / .aether into config/mythwoven_spells/ and click the file inside Studio!'}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== 法术详情与多格式下载弹窗 ==================== */}
      {selected ? (
        <div className="item-modal" role="dialog" aria-modal="true" onClick={() => setSelected(null)}>
          <div className="item-modal__panel item-modal__panel--wide" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="item-modal__close" onClick={() => setSelected(null)} aria-label="close">
              ×
            </button>

            <header className="item-modal__head">
              {selected.iconB64 ? (
                <img src={`data:image/png;base64,${selected.iconB64}`} alt="" />
              ) : (
                <img src={itemIcon('aether_codex.png')} alt="" />
              )}
              <div>
                <h3>{selected.title}</h3>
                <p>
                  by {selected.author} · {zh ? (FORMAT_META[selected.format]?.zh || selected.format) : selected.format} · ♥ {selected.likes || 0} · ⬇ {selected.downloads || 0}
                </p>
              </div>
            </header>

            <section>
              <p className="item-modal__line">{selected.summary}</p>
              <div className="workshop-meta-row">
                <span>
                  {zh ? '触发方式：' : 'Trigger: '}
                  <b>{pick(TRIGGER_LABELS[selected.meta?.triggerType ?? 0] || TRIGGER_LABELS[0])}</b>
                </span>
                <span>
                  {zh ? '冷却：' : 'Cooldown: '}
                  <b>{((selected.meta?.cooldownTicks ?? 20) / 20).toFixed(1)}s</b>
                </span>
                <span>
                  {zh ? '前摇：' : 'Windup: '}
                  <b>{((selected.meta?.windupTicks ?? 14) / 20).toFixed(2)}s</b>
                </span>
              </div>
            </section>

            <section>
              <h4>{zh ? '一键下载与游戏内导入' : 'Download & Import'}</h4>
              <div className="workshop-dl-bar">
                <button
                  type="button"
                  className="btn btn--primary"
                  disabled={selectedLoading}
                  onClick={() => handleDownloadOriginal(selected)}
                >
                  ⬇ {zh ? `下载 ${selected.filename}` : `Download ${selected.filename}`}
                </button>
                {(selected.format === 'aether_json' || selected.format === 'aether_code') && (
                  <button
                    type="button"
                    className="btn"
                    disabled={selectedLoading}
                    onClick={() => handleCopyShareCode(selected)}
                  >
                    📋 {zh ? '复制 AETHER1 分享码' : 'Copy AETHER1 Code'}
                  </button>
                )}
                <button type="button" className="btn btn--ghost" disabled={selectedLoading} onClick={() => handleCopySource(selected)}>
                  {zh ? '复制源码' : 'Copy Source'}
                </button>
                <button
                  type="button"
                  className={`btn btn--ghost ${likedIds.has(selected.id) ? 'is-liked' : ''}`}
                  onClick={() => handleLike(selected)}
                >
                  ♥ {likedIds.has(selected.id) ? (zh ? '已点赞' : 'Liked') : zh ? '点赞' : 'Like'} ({selected.likes || 0})
                </button>
              </div>
            </section>

            <section>
              <h4>{zh ? '法术源码预览' : 'Source Preview'}</h4>
              <div className="panel prog-code" style={{ maxHeight: 320, overflow: 'auto' }}>
                <pre>
                  <code>{selected.sourcePreview || selected.payload || '// (无纯文本预览)'}</code>
                </pre>
              </div>
            </section>
          </div>
        </div>
      ) : null}

      {/* ==================== 上传 / 分享法术弹窗 ==================== */}
      {uploadOpen ? (
        <div className="item-modal" role="dialog" aria-modal="true" onClick={() => setUploadOpen(false)}>
          <div className="item-modal__panel item-modal__panel--wide" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="item-modal__close" onClick={() => setUploadOpen(false)} aria-label="close">
              ×
            </button>
            <header className="item-modal__head">
              <img src={parsed?.iconB64 ? `data:image/png;base64,${parsed.iconB64}` : itemIcon('aether_codex.png')} alt="" />
              <div>
                <h3>{zh ? '发布我的原创法术' : 'Publish Custom Spell'}</h3>
                <p>
                  {zh
                    ? '支持拖拽上传 .aether.json / .java / .aether 文件，或直接粘贴 AETHER1:... 分享码（最大 768 KiB）'
                    : 'Drop .aether.json / .java / .aether or paste an AETHER1: share code (max 768 KiB)'}
                </p>
              </div>
            </header>

            <form className="workshop-form" onSubmit={handlePublish}>
              {/* 隐形反垃圾蜜罐 */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />

              <label
                className="workshop-dropzone"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const file = e.dataTransfer?.files?.[0]
                  if (file) handleFileSelected(file)
                }}
              >
                <input
                  type="file"
                  accept=".json,.aether,.java,.txt"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFileSelected(e.target.files?.[0])}
                />
                <b>📂 {zh ? '点击选择或拖拽法术文件到此' : 'Click or drop spell file here'}</b>
                <span>
                  {rawFileName
                    ? `${zh ? '已载入：' : 'Loaded: '}${rawFileName}`
                    : zh
                      ? '支持 .aether.json / .java / .aether（从 config/mythwoven_spells/ 导出）'
                      : 'Supports .aether.json / .java / .aether from config/mythwoven_spells/'}
                </span>
              </label>

              <textarea
                className="workshop-textarea"
                rows={5}
                value={rawInput}
                onChange={(e) => handleDecodeInput(e.target.value)}
                placeholder={
                  zh
                    ? '或者直接在此粘贴 AETHER1:... 剪贴板分享码 / .aether.json 内容 / .java 或 .aether 源码，系统将自动解码校验…'
                    : 'Or paste AETHER1:... share code / .aether.json / .java / .aether source here…'
                }
              />

              {parseError ? <p className="workshop-error">✗ {parseError}</p> : null}

              {parsed ? (
                <div className="panel workshop-parsed">
                  <div className="workshop-parsed__top">
                    <span className="tier" style={{ '--f': FORMAT_META[parsed.format]?.color || '#9b7bff' }}>
                      ✓ {zh ? '已识别：' : 'Detected: '}
                      {zh ? FORMAT_META[parsed.format]?.zh : FORMAT_META[parsed.format]?.en}
                    </span>
                    <span className="mono" style={{ fontSize: 11.5, color: 'var(--muted)' }}>
                      {(parsed.meta.sizeBytes / 1024).toFixed(1)} KiB · {parsed.filename}
                    </span>
                  </div>
                  {parsed.meta.features?.length ? (
                    <div className="workshop-card__feats" style={{ marginTop: 8 }}>
                      {parsed.meta.features.map((ft) => (
                        <span key={ft}>{ft}</span>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div className="workshop-form__grid">
                <div>
                  <label>{zh ? '法术标题' : 'Title'}</label>
                  <input
                    type="text"
                    className="crystal-search"
                    style={{ width: '100%', marginBottom: 0 }}
                    maxLength={64}
                    value={titleOverride}
                    onChange={(e) => setTitleOverride(e.target.value)}
                    placeholder={zh ? '自动从法术内读取，也可微调' : 'Auto-filled from spell'}
                    required
                  />
                </div>
                <div>
                  <label>{zh ? '作者署名' : 'Author'}</label>
                  <input
                    type="text"
                    className="crystal-search"
                    style={{ width: '100%', marginBottom: 0 }}
                    maxLength={32}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder={zh ? '你的游戏 ID / 昵称' : 'Your Minecraft IGN'}
                    required
                  />
                </div>
                <div>
                  <label>{zh ? '法术分类' : 'Category'}</label>
                  <select
                    className="crystal-search"
                    style={{ width: '100%', marginBottom: 0 }}
                    value={uploadCat}
                    onChange={(e) => setUploadCat(e.target.value)}
                  >
                    {SPELL_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {zh ? c.zh : c.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label>{zh ? '法术简介与玩法说明' : 'Description'}</label>
                <input
                  type="text"
                  className="crystal-search"
                  style={{ width: '100%', marginBottom: 0 }}
                  maxLength={320}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder={zh ? '简述法术效果、推荐镶嵌部位或是否需要外链 .ogg 音效…' : 'Describe spell effects, combos, or socket tips…'}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
                <button type="button" className="btn btn--ghost" onClick={() => setUploadOpen(false)}>
                  {zh ? '取消' : 'Cancel'}
                </button>
                <button type="submit" className="btn btn--primary" disabled={!parsed || submitting || loadingList || cloudMode === 'checking'}>
                  {submitting
                    ? zh
                      ? '正在发布…'
                      : 'Publishing…'
                    : cloudMode === 'cloud'
                      ? zh
                        ? '✦ 发布到站点工坊'
                        : '✦ Publish to Workshop'
                      : zh
                        ? '✦ 保存到本地预览工坊'
                        : '✦ Save to Local Preview'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {toast ? <div className="workshop-toast">{toast}</div> : null}
    </>
  )
}
