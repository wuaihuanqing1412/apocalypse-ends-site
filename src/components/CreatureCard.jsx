import React from 'react'
import { useLang } from '../i18n.jsx'
import { hasModel } from '../data/models.js'
import { avatarUrl } from '../lib/avatars.js'

export default function CreatureCard({ creature, faction, onClick }) {
  const { t, pick, lang } = useLang()
  const color = faction?.color || 'var(--gold)'
  const avatar = avatarUrl(creature.id)
  const abilityTags = (creature.abilities || []).slice(0, 2).map((a) => {
    const text = typeof a === 'string' ? a : pick(a)
    return text.split(/[：:]/)[0]
  })

  return (
    <button
      type="button"
      className="creature frame"
      style={{ '--f': color }}
      onClick={onClick}
      aria-label={lang === 'zh' ? creature.zh : creature.en}
    >
      <span className="creature__tex" />
      <span className="creature__glyph">{faction?.glyph}</span>
      {avatar ? <img className="creature__avatar" src={avatar} alt="" loading="lazy" /> : null}
      <span className="creature__veil" />

      <span className="creature__body">
        <span className="creature__top">
          <span className="tier">{t(`tier.${creature.tier}`)}</span>
          {creature.hp ? (
            <span className="creature__hp">
              <b>{creature.hp}</b> HP
            </span>
          ) : (
            <span className="creature__hp muted">{lang === 'zh' ? '未知' : 'Unknown'}</span>
          )}
        </span>

        <span className="creature__name">{lang === 'zh' ? creature.zh : creature.en}</span>
        <span className="creature__en">{lang === 'zh' ? creature.en : creature.zh}</span>

        <span className="creature__tags">
          {abilityTags.map((tag, i) => (
            <span className="creature__tag" key={i}>
              {tag}
            </span>
          ))}
          {hasModel(creature.id) ? <span className="creature__tag creature__tag--3d">3D</span> : null}
        </span>
      </span>
      <span className="creature__arrow">→</span>
    </button>
  )
}
