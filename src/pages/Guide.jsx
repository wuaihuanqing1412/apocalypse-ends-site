import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { useLang } from '../i18n.jsx'
import { itemIcon } from '../lib/itemIcons.js'
import { avatarUrl } from '../lib/avatars.js'
import { BESTIARY } from '../data/bestiary.js'
import { OPENING_ROUTES, PROGRESSION_STAGES, WORKSTATION_TIERS } from '../data/guideData.js'

const bestiaryById = Object.fromEntries(BESTIARY.map((c) => [c.id, c]))

export default function Guide() {
  const { pick, lang } = useLang()
  const [activeStage, setActiveStage] = useState('00')
  const [routeFocus, setRouteFocus] = useState('both')

  const visibleRoutes =
    routeFocus === 'both' ? OPENING_ROUTES : OPENING_ROUTES.filter((r) => r.id === routeFocus)

  return (
    <>
      <header className="page-hero">
        <div className="page-hero__bg" />
        <div className="wrap page-hero__inner">
          <span className="eyebrow">
            {lang === 'zh' ? '编年史 · 完整通关流程线' : 'Chronicle · Complete Walkthrough'}
          </span>
          <h1 className="display page-title gold-text">
            {lang === 'zh' ? '从开荒到本末终结' : 'From Awakening to the Finale'}
          </h1>
          <p className="page-lead">
            {lang === 'zh'
              ? '整理自游戏内《终焉之语》17 章节与模组源码的完整生存路线图：自由双主线开局、五档浸染矿脉起步、花海境与归尘境支线、双世界事件应对、混沌残界二次逆反、上界八大首领，直至飞升幻界本末起源四阶段神战。'
              : 'A complete survival roadmap curated directly from the 17-chapter in-game manual and mod source: dual opening routes, infused ore progression, Blossom & Dust realms, dual world events, Chaos Remnant, Upper Realm bosses, and the 4-phase BenMo Origin finale.'}
          </p>

          <div className="guide-jump">
            {PROGRESSION_STAGES.map((st) => (
              <button
                key={st.num}
                type="button"
                className={`guide-jump__pill ${activeStage === st.num ? 'is-on' : ''}`}
                style={{ '--st': st.color }}
                onClick={() => {
                  setActiveStage(st.num)
                  document.getElementById(`stage-${st.num}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
              >
                <b>{st.num}</b>
                <span>{pick(st.tag)}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ============ 双主线开局择路 ============ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead
            eyebrow={lang === 'zh' ? '开局分岔 · 任选其一' : 'Opening Fork · Choose One'}
            title={lang === 'zh' ? '两条主线，同一终点' : 'Two Opening Paths, One Destination'}
            lead={
              lang === 'zh'
                ? '进入世界时系统发放的「起源徽记」不再强制佩戴。你可以在苦难逆反与万灵共生之间自由抉择——只要走通任意一条，即可打开混沌残界与飞升幻界之门。'
                : 'The Origin Insignia granted on world entry is optional to equip. Choose either Curse Reversal or Spirit Tome Symbiosis — completing either unlocks both endgame dimensions.'
            }
          />

          <div className="tabs" style={{ marginBottom: 24 }}>
            {[
              { id: 'both', zh: '双线对比', en: 'Compare Both' },
              { id: 'curse', zh: '路线 A · 十二徽记', en: 'Route A · 12 Badges' },
              { id: 'lingshu', zh: '路线 B · 十二灵书', en: 'Route B · 12 Tomes' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                className={`tab ${routeFocus === b.id ? 'is-on' : ''}`}
                onClick={() => setRouteFocus(b.id)}
              >
                {lang === 'zh' ? b.zh : b.en}
              </button>
            ))}
          </div>

          <div className={`guide-routes ${visibleRoutes.length === 1 ? 'guide-routes--single' : ''}`}>
            {visibleRoutes.map((route) => (
              <Reveal key={route.id}>
                <article className="guide-route panel panel--glow" style={{ '--st': route.color }}>
                  <div className="guide-route__head">
                    <img src={itemIcon(route.icon)} alt="" width="44" height="44" />
                    <div>
                      <span className="tier" style={{ '--f': route.color }}>
                        {pick(route.badge)}
                      </span>
                      <h3>{pick(route.title)}</h3>
                    </div>
                  </div>
                  <p className="guide-route__summary">{pick(route.summary)}</p>
                  <ul className="guide-route__list">
                    {route.highlights.map((h, i) => (
                      <li key={i}>{pick(h)}</li>
                    ))}
                  </ul>
                  <Link className="btn" to={route.cta.to} style={{ marginTop: 18 }}>
                    {pick(route.cta.label)} →
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 六阶段完整流程线 ============ */}
      <section className="section section--tight">
        <div className="wrap">
          <SectionHead
            eyebrow={lang === 'zh' ? '完整流程时间轴' : 'Full Progression Timeline'}
            title={lang === 'zh' ? '六阶段全闭环通关攻略' : 'Six-Stage Complete Progression'}
            lead={
              lang === 'zh'
                ? '点击任意阶段内的首领头像，可直接跳转到 3D 生物图鉴查看完整技能机制与掉落。'
                : 'Click any boss portrait inside a stage to jump straight to its 3D Bestiary record and drop table.'
            }
          />

          <div className="guide-timeline">
            {PROGRESSION_STAGES.map((st) => (
              <Reveal key={st.num}>
                <article
                  id={`stage-${st.num}`}
                  className="guide-stage panel"
                  style={{ '--st': st.color }}
                  onMouseEnter={() => setActiveStage(st.num)}
                >
                  <div className="guide-stage__rail">
                    <span className="guide-stage__num">{st.num}</span>
                    <span className="guide-stage__tag">{pick(st.tag)}</span>
                  </div>

                  <div className="guide-stage__body">
                    <h3 className="display">{pick(st.title)}</h3>

                    <ol className="guide-stage__goals">
                      {st.goals.map((g, i) => (
                        <li key={i}>
                          <b>{String(i + 1).padStart(2, '0')}</b>
                          <span>{pick(g)}</span>
                        </li>
                      ))}
                    </ol>

                    <div className="guide-stage__subgrid">
                      <div className="guide-stage__box">
                        <h4>{lang === 'zh' ? '关键要点与机制' : 'Key Checkpoints'}</h4>
                        <ul>
                          {st.checkpoints.map((cp, i) => (
                            <li key={i}>{pick(cp)}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="guide-stage__box">
                        <h4>{lang === 'zh' ? '本阶段核心首领（点击看 3D）' : 'Key Bosses (Click for 3D)'}</h4>
                        <div className="guide-bosses">
                          {st.bossIds.map((bid) => {
                            const c = bestiaryById[bid]
                            if (!c) return null
                            const av = avatarUrl(bid)
                            return (
                              <Link key={bid} to={`/bestiary?id=${bid}`} className="guide-boss">
                                {av ? <img src={av} alt="" /> : null}
                                <div>
                                  <b>{lang === 'zh' ? c.zh : c.en}</b>
                                  <span>{c.hp ? `${c.hp} HP` : 'Boss'}</span>
                                </div>
                              </Link>
                            )
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="guide-stage__tip">
                      <b>{lang === 'zh' ? '实战贴士' : 'Pro Tip'}</b>
                      <span>{pick(st.tip)}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 工作台与装备门槛速查 ============ */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow={lang === 'zh' ? '工坊解锁节奏' : 'Workstation Unlock Pace'}
            title={lang === 'zh' ? '三阶段工作台与成长设施一览' : 'Stations & Gear by Game Stage'}
            lead={
              lang === 'zh'
                ? '前期核心工作台已全面下调门槛，无需等到下界合金阶段就能开始打孔、镶嵌核晶与编织原创法术。'
                : 'Core crafting stations now unlock early so you can start socketing crystals and writing spells right from iron & diamond tiers.'
            }
          />
          <div className="guide-tiers">
            {WORKSTATION_TIERS.map((wt) => (
              <Reveal key={wt.tier.en}>
                <div className="panel guide-tier" style={{ '--st': wt.color }}>
                  <span className="tier" style={{ '--f': wt.color }}>
                    {pick(wt.tier)}
                  </span>
                  <ul>
                    {wt.items.map((it, i) => (
                      <li key={i}>{pick(it)}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal style={{ marginTop: 40, textAlign: 'center', display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn--primary" to="/systems?tab=programming">
              {lang === 'zh' ? '进入 AetherScript 魔法编程体系' : 'Explore AetherScript Programming'} →
            </Link>
            <Link className="btn" to="/systems?tab=crystals">
              {lang === 'zh' ? '浏览 70 种装备核晶与镶嵌' : 'Browse 70 Core Crystals & Socketing'}
            </Link>
            <Link className="btn btn--ghost" to="/systems?tab=spells">
              {lang === 'zh' ? '查看 130 枚法晶与六系法杖' : 'View 130 Spell Crystals & Staves'}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
