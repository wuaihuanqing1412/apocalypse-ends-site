import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import CreatureCard from '../components/CreatureCard.jsx'
import CreatureModal from '../components/CreatureModal.jsx'
import { useLang } from '../i18n.jsx'
import { FACTIONS, factionMap } from '../data/factions.js'
import { BESTIARY } from '../data/bestiary.js'
import { TIERS } from '../data/bestiaryMeta.js'
import { hasModel, MODEL_COUNT } from '../data/models.js'

export default function Bestiary() {
  const { t, pick, lang } = useLang()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [tier, setTier] = useState('all')
  const [only3d, setOnly3d] = useState(false)
  const inputRef = useRef(null)

  const faction = params.get('faction') || 'all'
  const openId = params.get('id')

  const setFaction = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('faction')
    else next.set('faction', id)
    next.delete('id')
    setParams(next, { replace: true })
  }

  const setOpenId = (id) => {
    const next = new URLSearchParams(params)
    if (id) next.set('id', id)
    else next.delete('id')
    setParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return BESTIARY.filter((c) => {
      if (faction !== 'all' && c.faction !== faction) return false
      if (tier !== 'all' && c.tier !== tier) return false
      if (only3d && !hasModel(c.id)) return false
      if (!q) return true
      const hay = [c.zh, c.en, c.id, ...(c.abilities || []).map((a) => pick(a)), ...(c.epithets || [])]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [faction, tier, query, pick, only3d])

  const openIndex = filtered.findIndex((c) => c.id === openId)
  const openCreature = openIndex >= 0 ? filtered[openIndex] : null

  const step = (dir) => {
    if (!filtered.length) return
    const nextIndex = (openIndex + dir + filtered.length) % filtered.length
    setOpenId(filtered[nextIndex].id)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const counts = useMemo(() => {
    const m = {}
    BESTIARY.forEach((c) => {
      m[c.faction] = (m[c.faction] || 0) + 1
    })
    return m
  }, [])

  const factionOptions = FACTIONS.filter((f) => counts[f.id])

  return (
    <>
      <header className="page-hero">
        <div className="page-hero__bg" />
        <div className="wrap page-hero__inner">
          <span className="eyebrow">{t('bestiary.eyebrow')}</span>
          <h1 className="display page-title gold-text">
            {t('bestiary.title')}{' '}
            <span style={{ fontFamily: 'var(--font-latin)', fontSize: '0.38em', color: 'var(--muted)', letterSpacing: '0.3em' }}>
              {lang === 'zh' ? 'BESTIARY' : '生物图鉴'}
            </span>
          </h1>
          <p className="page-lead">{t('bestiary.lead')}</p>
          <div className="page-hero__meta">
            <span>
              {t('bestiary.count')} {BESTIARY.length}
            </span>
            <span>{factionOptions.length} {lang === 'zh' ? '阵营' : 'factions'}</span>
            <span>{lang === 'zh' ? '数据取自源码' : 'Stats from source'}</span>
          </div>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="bestiary-toolbar">
              <div className="search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value.slice(0, 80))}
                  maxLength={80}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={t('common.search')}
                  aria-label={t('common.search')}
                />
              </div>

              <div className="pills" role="group" aria-label={t('detail.faction')}>
                <button type="button" className={`pill ${faction === 'all' ? 'is-on' : ''}`} onClick={() => setFaction('all')}>
                  {t('common.all')} <span style={{ opacity: 0.7 }}>{BESTIARY.length}</span>
                </button>
                {factionOptions.map((f) => (
                  <button
                    type="button"
                    key={f.id}
                    className={`pill ${faction === f.id ? 'is-on' : ''}`}
                    onClick={() => setFaction(f.id)}
                    style={{ '--f': f.color }}
                  >
                    <i style={{ background: f.color, boxShadow: `0 0 8px ${f.color}` }} />
                    {lang === 'zh' ? f.zh : f.en}
                    <span style={{ opacity: 0.7 }}>{counts[f.id]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pills" style={{ marginBottom: 24 }} role="group" aria-label={t('bestiary.tier')}>
              <span className="mono" style={{ color: 'var(--muted)', marginRight: 10, alignSelf: 'center' }}>
                {lang === 'zh' ? '威胁等级' : 'THREAT'}
              </span>
              <button type="button" className={`pill ${tier === 'all' ? 'is-on' : ''}`} onClick={() => setTier('all')}>
                {t('common.all')}
              </button>
              {TIERS.map((tr) => (
                <button type="button" key={tr} className={`pill ${tier === tr ? 'is-on' : ''}`} onClick={() => setTier(tr)}>
                  {t(`tier.${tr}`)}
                </button>
              ))}
              <span style={{ width: 1, height: 18, background: 'var(--line-soft)', margin: '0 8px' }} />
              <button
                type="button"
                className={`pill ${only3d ? 'is-on' : ''}`}
                onClick={() => setOnly3d((v) => !v)}
                style={{ '--f': 'var(--gold)' }}
              >
                <i style={{ background: 'var(--gold)', boxShadow: '0 0 8px var(--gold)' }} />
                {lang === 'zh' ? '含 3D 模型' : '3D models'}
                <span style={{ opacity: 0.7 }}>{MODEL_COUNT}</span>
              </button>
            </div>
          </Reveal>

          {filtered.length ? (
            <div className="bestiary-grid">
              {filtered.map((c) => (
                <CreatureCard
                  key={c.id}
                  creature={c}
                  faction={factionMap[c.faction]}
                  onClick={() => setOpenId(c.id)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">{t('bestiary.empty')}</div>
          )}

          <p style={{ marginTop: 34, fontSize: 11.5, color: '#6d6559', letterSpacing: '0.04em' }}>{t('common.source')}</p>
        </div>
      </section>

      {openCreature && (
        <CreatureModal
          creature={openCreature}
          faction={factionMap[openCreature.faction]}
          onClose={() => setOpenId(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
          position={`${openIndex + 1} / ${filtered.length}`}
        />
      )}
    </>
  )
}
