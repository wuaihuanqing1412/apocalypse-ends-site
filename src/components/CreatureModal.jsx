import React, { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'
import ModelViewer from './ModelViewer.jsx'
import ItemModal from './ItemModal.jsx'
import { MODELS } from '../data/models.js'
import { WEAPONS } from '../data/weapons.js'

function splitAbility(text) {
  const idx = text.search(/[：:]/)
  if (idx === -1) return { name: text, desc: '' }
  return { name: text.slice(0, idx), desc: text.slice(idx + 1).trim() }
}

export default function CreatureModal({ creature, faction, onClose, onPrev, onNext, position }) {
  const { t, pick, lang } = useLang()
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  const color = faction?.color || 'var(--gold)'
  const weapon = WEAPONS[creature.id]
  const [itemInfo, setItemInfo] = useState(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev?.()
      if (e.key === 'ArrowRight') onNext?.()
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    const prev = document.activeElement
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
      if (prev instanceof HTMLElement) prev.focus()
    }
  }, [onClose, onPrev, onNext])

  useEffect(() => {
    const el = panelRef.current
    if (!el) return undefined
    el.scrollTop = 0
    // 模型异步加载可能改变布局，稍后再归零一次
    const timer = window.setTimeout(() => {
      el.scrollTop = 0
    }, 180)
    return () => window.clearTimeout(timer)
  }, [creature.id])

  const modelConfig = MODELS[creature.id]
  const split = Boolean(modelConfig)

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="creature-title">
      <div className="modal__backdrop" onClick={onClose} />
      <div className={`modal__panel ${split ? 'modal__panel--split' : ''}`} ref={panelRef} style={{ '--f': color }}>
        <button type="button" className="modal__close" onClick={onClose} aria-label={t('common.close')} ref={closeRef}>
          ✕
        </button>

        <div className="detail__hero" style={split ? { gridArea: 'hero' } : undefined}>
          <div className="detail__tex" />
          <div className="detail__glyph">{faction?.glyph}</div>
          <div className="detail__veil" />
          <div className="detail__head">
            <span className="detail__faction">
              <i />
              {pick(faction.zh ? { zh: faction.zh, en: faction.en } : faction.name)}
              <span style={{ color: 'var(--muted)', letterSpacing: '0.18em', marginLeft: 6 }}>· {t(`tier.${creature.tier}`)}</span>
            </span>
            <h2 className="display detail__name" id="creature-title">
              {lang === 'zh' ? creature.zh : creature.en}
            </h2>
            <div className="detail__en">{lang === 'zh' ? creature.en : creature.zh}</div>
            {creature.epithets?.length ? (
              <div className="detail__id" style={{ color: 'rgba(217,171,94,0.75)' }}>
                {lang === 'zh' ? '尊号' : 'Epithets'} · {creature.epithets.join(' · ')}
              </div>
            ) : null}
            <div className="detail__id mono">{t('detail.id')} · apocalypse_ends:{creature.id}</div>
          </div>
        </div>

        {modelConfig ? (
          <aside className="detail__model" style={{ gridArea: 'model' }}>
            <div className="detail__modelInner">
              <ModelViewer
                key={creature.id}
                config={modelConfig}
                name={lang === 'zh' ? creature.zh : creature.en}
              />
            </div>
          </aside>
        ) : null}

        <div className="detail__body" style={split ? { gridArea: 'body' } : undefined}>
          <div>
            <div className="detail__section">
              <h4>{t('detail.lore')}</h4>
              <p className="detail__lore">{pick(creature.lore)}</p>
            </div>

            {weapon ? (
              <div className="detail__section detail__weapon">
                <h4>{lang === 'zh' ? '主手武器' : 'Main-hand weapon'}</h4>
                <div
                  className="weapon is-clickable"
                  onClick={() =>
                    weapon.itemId &&
                    setItemInfo({ id: weapon.itemId, icon: weapon.icon, zh: weapon.zh, en: weapon.en })
                  }
                >
                  {weapon.icon ? <img src={weapon.icon} alt="" loading="lazy" /> : null}
                  <div>
                    <b>{lang === 'zh' ? weapon.zh : weapon.en}</b>
                    <p>{lang === 'zh' ? weapon.descZh : weapon.descEn}</p>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="detail__section">
              <h4>{t('detail.abilities')}</h4>
              <div className="ability-list">
                {(creature.abilities || []).map((a, i) => {
                  const { name, desc } = splitAbility(pick(a))
                  return (
                    <div className="ability" key={i}>
                      <span className="ability__idx">{String(i + 1).padStart(2, '0')}</span>
                      <span>
                        <b>{name}</b>
                        {desc ? `　${desc}` : ''}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div>
            <div className="detail__statgrid">
              <div className="detail__stat">
                <span>{t('detail.hp')}</span>
                <b>{creature.hp ?? '—'}</b>
              </div>
              <div className="detail__stat">
                <span>{t('detail.armor')}</span>
                <b>{creature.armor ?? '—'}</b>
              </div>
              {creature.shield ? (
                <div className="detail__stat">
                  <span>{lang === 'zh' ? '护盾' : 'Shield'}</span>
                  <b>{creature.shield}</b>
                </div>
              ) : null}
              <div className="detail__stat">
                <span>{t('detail.tier')}</span>
                <b style={{ fontSize: 16 }}>{t(`tier.${creature.tier}`)}</b>
              </div>
              <div className="detail__stat">
                <span>{t('detail.faction')}</span>
                <b style={{ fontSize: 16 }}>{pick({ zh: faction.zh, en: faction.en })}</b>
              </div>
            </div>

            {creature.phases?.length ? (
              <div className="detail__section">
                <h4>{t('detail.phases')}</h4>
                <div className="phase-list">
                  {creature.phases.map((p, i) => {
                    const text = pick(p)
                    const idx = text.search(/[（(]/)
                    return (
                      <div className="phase" key={i}>
                        <i>{idx > 0 ? text.slice(0, idx) : `P${i + 1}`}</i>
                        <span>{idx > 0 ? text.slice(idx) : text}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            ) : null}

            {creature.drops?.length ? (
              <div className="detail__section">
                <h4>{t('detail.drops')}</h4>
                <div className="drop-list">
                  {creature.drops.map((d, i) => (
                    <span key={i}>{pick(d)}</span>
                  ))}
                </div>
              </div>
            ) : null}

            {creature.notes ? (
              <div className="detail__section">
                <h4>{t('detail.notes')}</h4>
                <p style={{ fontSize: 12.5, lineHeight: 1.95, color: 'var(--muted)' }}>{pick(creature.notes)}</p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="detail__nav" style={split ? { gridArea: 'nav' } : undefined}>
          <button type="button" className="detail__navbtn" onClick={onPrev}>
            ← {t('common.prev')}
          </button>
          <span className="mono" style={{ alignSelf: 'center', color: 'var(--muted)' }}>
            {position}
          </span>
          <button type="button" className="detail__navbtn" onClick={onNext}>
            {t('common.next')} →
          </button>
        </div>
      </div>
      <ItemModal data={itemInfo} onClose={() => setItemInfo(null)} />
    </div>
  )
}
