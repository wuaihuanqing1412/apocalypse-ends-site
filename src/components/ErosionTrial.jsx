import React, { useEffect, useReducer, useRef } from 'react'
import ModelViewer from './ModelViewer.jsx'
import { MODELS } from '../data/models.js'
import { useLang } from '../i18n.jsx'

const MAX_HP = 5
const MAX_BOSS = 120

function initialGame() {
  return {
    status: 'idle',
    hp: MAX_HP,
    bossHp: MAX_BOSS,
    erosion: 0,
    phase: 1,
    attackCd: 0,
    dodgeCd: 0,
    tele: null,
    nextAttack: 0,
    logs: [],
    flash: '',
  }
}

export default function ErosionTrial() {
  const { lang } = useLang()
  const zh = lang === 'zh'
  const g = useRef(initialGame())
  const [, force] = useReducer((x) => x + 1, 0)
  const sync = () => force()

  const log = (text) => {
    g.current.logs = [text, ...g.current.logs].slice(0, 4)
  }

  const start = () => {
    g.current = initialGame()
    g.current.status = 'running'
    g.current.nextAttack = Date.now() + 2600
    log(zh ? '使徒抬起本末长弓。终焉侵蚀开始累积。' : 'The Apostle raises the Origin Longbow. Finality Erosion begins.')
    sync()
  }

  const attack = () => {
    const s = g.current
    if (s.status !== 'running' || s.attackCd > 0) return
    s.attackCd = 620
    const dmg = s.phase === 2 ? 8 : 10
    s.bossHp = Math.max(0, s.bossHp - dmg)
    if (s.bossHp > 0 && s.bossHp <= 60 && s.phase === 1) {
      s.phase = 2
      log(zh ? '使徒进入二阶段：九色气泡开始共鸣。' : 'Phase II: the nine-colored bubbles resonate.')
    }
    log(zh ? `你命中使徒，造成 ${dmg} 点伤害。` : `You hit the Apostle for ${dmg}.`)
    if (s.bossHp <= 0) {
      s.status = 'won'
      log(zh ? '使徒的本末长弓折断。机制切片完成。' : 'The Origin Longbow breaks. Trial complete.')
    }
    sync()
  }

  const dodge = () => {
    const s = g.current
    if (s.status !== 'running' || s.dodgeCd > 0) return
    if (!s.tele) {
      log(zh ? '没有可闪避的攻击。' : 'Nothing to dodge.')
      sync()
      return
    }
    s.tele = null
    s.dodgeCd = 1100
    s.nextAttack = Date.now() + (s.phase === 2 ? 2200 : 3000)
    s.erosion = Math.max(0, s.erosion - 4)
    s.flash = 'dodge'
    log(zh ? '完美闪避：侵蚀回退 4 点。' : 'Perfect dodge: erosion -4.')
    window.setTimeout(() => {
      if (g.current.flash === 'dodge') {
        g.current.flash = ''
        sync()
      }
    }, 220)
    sync()
  }

  useEffect(() => {
    const id = window.setInterval(() => {
      const s = g.current
      if (s.status !== 'running') return
      const now = Date.now()
      s.attackCd = Math.max(0, s.attackCd - 100)
      s.dodgeCd = Math.max(0, s.dodgeCd - 100)

      if (s.tele && now >= s.tele.until) {
        s.hp = Math.max(0, s.hp - 1)
        s.erosion = Math.min(100, s.erosion + (s.phase === 2 ? 18 : 14))
        s.flash = 'hit'
        log(zh ? `被${s.tele.kind}命中：生命 -1，侵蚀 +${s.phase === 2 ? 18 : 14}。` : `Hit by ${s.tele.kind}: -1 HP, +${s.phase === 2 ? 18 : 14} erosion.`)
        s.tele = null
        s.nextAttack = now + (s.phase === 2 ? 2200 : 3000)
        window.setTimeout(() => {
          if (g.current.flash === 'hit') {
            g.current.flash = ''
            sync()
          }
        }, 240)
      }

      if (!s.tele && now >= s.nextAttack && s.status === 'running') {
        const kind = Math.random() < 0.5 ? (zh ? '崩解波' : 'Collapse Wave') : (zh ? '圣柱坠落' : 'Holy Pillar Fall')
        s.tele = { kind, until: now + 900 }
        log(zh ? `使徒抬手：${kind} —— 准备闪避。` : `Telegraph: ${kind} — dodge now.`)
      }

      if (s.bossHp <= 0) s.status = 'won'
      else if (s.hp <= 0 || s.erosion >= 100) {
        s.status = 'lost'
        log(zh ? '终焉侵蚀爆发。你被本末长弓吞没。' : 'Finality Erosion bursts. The Origin Longbow consumes you.')
      }
      sync()
    }, 100)
    return () => window.clearInterval(id)
  }, [zh])

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault()
        dodge()
      }
      if (e.key === 'j' || e.key === 'J') attack()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const s = g.current
  const phaseLabel = s.phase === 2 ? (zh ? '阶段 II' : 'Phase II') : (zh ? '阶段 I' : 'Phase I')

  return (
    <div className="trial">
      <div className="trial__stage">
        <div className="trial__model">
          <ModelViewer config={MODELS.apostle} name={zh ? '使徒' : 'Apostle'} />
        </div>
        <div className={`trial__fx trial__fx--${s.flash || 'none'}`} />
        <div className="trial__erosionVeil" style={{ opacity: Math.min(0.7, s.erosion / 140) }} />
        {s.tele ? (
          <div className="trial__warning">
            <span>{s.tele.kind}</span>
            <small>{zh ? '空格闪避' : 'Space to dodge'}</small>
          </div>
        ) : null}
        {s.status !== 'running' ? (
          <div className="trial__overlay">
            <span className="trial__overlayKicker">{zh ? '机制切片 · 终焉侵蚀' : 'MECHANIC SLICE · FINALITY EROSION'}</span>
            <b>{s.status === 'won' ? (zh ? '切片完成' : 'Trial Complete') : s.status === 'lost' ? (zh ? '侵蚀爆发' : 'Erosion Burst') : (zh ? '使徒 · 本末长弓' : 'The Apostle · Origin Longbow')}</b>
            <p>
              {zh
                ? '只复现一条机制：攻击使徒、在抬手时闪避、控制终焉侵蚀。不是完整模组战斗。'
                : 'One mechanic only: strike the Apostle, dodge its wind-up, keep Finality Erosion down. Not the full mod fight.'}
            </p>
            <button type="button" className="btn btn--primary" onClick={start}>
              {s.status === 'idle' ? (zh ? '开始切片' : 'Start trial') : (zh ? '再来一次' : 'Retry')}
            </button>
          </div>
        ) : null}
      </div>

      <div className="trial__hud">
        <div className="trial__bar trial__bar--boss">
          <div className="trial__barHead">
            <span>{zh ? '使徒 · 本末长弓' : 'Apostle · Origin Longbow'}</span>
            <em>{phaseLabel}</em>
          </div>
          <div className="trial__track">
            <i style={{ width: `${(s.bossHp / MAX_BOSS) * 100}%` }} />
          </div>
        </div>

        <div className="trial__bar trial__bar--erosion">
          <div className="trial__barHead">
            <span>{zh ? '终焉侵蚀' : 'Finality Erosion'}</span>
            <em>{s.erosion} / 100</em>
          </div>
          <div className="trial__track">
            <i style={{ width: `${s.erosion}%` }} />
          </div>
        </div>

        <div className="trial__statusRow">
          <div className="trial__hearts" aria-label={zh ? '生命' : 'Health'}>
            {Array.from({ length: MAX_HP }).map((_, i) => (
              <span key={i} className={i < s.hp ? 'is-on' : ''}>
                ◆
              </span>
            ))}
          </div>
          <div className="trial__keys">
            <span>J / {zh ? '攻击' : 'Attack'}</span>
            <span>Space / {zh ? '闪避' : 'Dodge'}</span>
          </div>
        </div>

        <div className="trial__actions">
          <button type="button" className="btn" onClick={attack} disabled={s.status !== 'running' || s.attackCd > 0}>
            {zh ? '攻击' : 'Attack'}
          </button>
          <button type="button" className="btn" onClick={dodge} disabled={s.status !== 'running' || s.dodgeCd > 0}>
            {zh ? '闪避' : 'Dodge'}
          </button>
        </div>

        <ul className="trial__log">
          {s.logs.map((line, i) => (
            <li key={`${line}-${i}`}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
