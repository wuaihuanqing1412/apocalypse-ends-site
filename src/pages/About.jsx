import React from 'react'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { useLang } from '../i18n.jsx'
import { asset } from '../lib/assets.js'
import { ABOUT, CHANGELOG, LINKS, MOD_INFO } from '../data/site.js'
import { MOD_COMMANDS } from '../data/magicGuideData.js'
import { useModrinthStats, formatCount } from '../lib/modrinth.js'

export default function About() {
  const { t, pick, lang } = useLang()
  const { stats } = useModrinthStats()

  return (
    <>
      <header className="page-hero">
        <div className="page-hero__bg" />
        <div className="wrap page-hero__inner">
          <span className="eyebrow">{t('about.eyebrow')}</span>
          <h1 className="display page-title gold-text">{t('about.title')}</h1>
          <p className="page-lead">{t('about.lead')}</p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="about-grid">
            <Reveal className="author-card panel frame">
              <img className="author-card__mark" src={asset('img/logo-mark.png')} alt="" />
              <h3>{pick(MOD_INFO.author)}</h3>
              <div className="author-card__role">
                {lang === 'zh' ? '独立开发者 · 神话编织者（Mythwoven）' : 'Solo developer · Mythwoven'}
              </div>
              <div className="link-row">
                <a className="btn" href={LINKS.modrinth} target="_blank" rel="noopener noreferrer">
                  MODRINTH ↗
                </a>
                <a className="btn btn--ghost" href={LINKS.afdian} target="_blank" rel="noopener noreferrer">
                  {lang === 'zh' ? '爱发电' : 'AFDIAN'} ↗
                </a>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <ul className="spec-list">
                {ABOUT.specs.map((s, i) => {
                  const isDownloads = /下载|Downloads/i.test(pick(s.k))
                  const live = isDownloads && stats
                  return (
                    <li key={i}>
                      <span>{pick(s.k)}</span>
                      <b>{live ? formatCount(stats.downloads) : pick(s.v)}</b>
                    </li>
                  )
                })}
              </ul>

              <div className="aside-note" style={{ marginTop: 24 }}>
                <h4>{lang === 'zh' ? '安装与开局提示' : 'Install & start notes'}</h4>
                <p>
                  {lang === 'zh'
                    ? '将模组 jar 与 TerraBlender、Curios、GeckoLib 一起放进 mods 文件夹即可（单人与独立服务端均已完整适配）。游戏内自带《终焉之语》全内容手册，可自由选择「十二忆痕逆反」或「生灵·起源十二灵书」任意一条主线推进。'
                    : 'Place the mod jar with TerraBlender, Curios, and GeckoLib into your mods folder (both singleplayer and dedicated servers supported). Use the in-game manual to choose either the Twelve Curses Reversal or Twelve Spirit Tomes route.'}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight" id="changelog">
        <div className="wrap">
          <SectionHead
            eyebrow={lang === 'zh' ? '版本动态' : 'RELEASE NOTES'}
            title={lang === 'zh' ? '最新更新日志' : 'Latest Changelog'}
            lead={
              lang === 'zh'
                ? 'Forge 1.20.1 与 NeoForge 1.21.1 双端同步更新记录。'
                : 'Synchronized update highlights for Forge 1.20.1 and NeoForge 1.21.1.'
            }
          />
          <Reveal style={{ marginTop: 24 }}>
            <div style={{ display: 'grid', gap: 20 }}>
              {CHANGELOG.map((rel) => (
                <div className="panel frame" key={rel.version} style={{ padding: 'clamp(20px, 3vw, 32px)' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 14, marginBottom: 14 }}>
                    <span className="gold-text mono" style={{ fontSize: 15, fontWeight: 700 }}>{rel.version}</span>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>{rel.date}</span>
                    <h3 style={{ margin: 0, fontSize: 18 }}>{pick(rel.title)}</h3>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 10, color: 'var(--ink-dim)', fontSize: 13.5, lineHeight: 1.75 }}>
                    {rel.items.map((item, idx) => (
                      <li key={idx}>{pick(item)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" id="commands">
        <div className="wrap">
          <SectionHead
            eyebrow="COMMANDS REFERENCE"
            title={lang === 'zh' ? '玩家与管理员实用指令速查' : 'Player & Operator Commands'}
            lead={
              lang === 'zh'
                ? '收录《神话编织者》及内嵌 AetherScript 核心的全部 5 组常用命令。'
                : 'All 5 command suites across Mythwoven and its embedded AetherScript magic core.'
            }
          />
          <Reveal style={{ marginTop: 22 }}>
            <div className="cmd-list">
              {MOD_COMMANDS.map((c) => (
                <div className="panel cmd-card" key={c.cmd}>
                  <div className="cmd-card__top">
                    <span className="tier" style={{ '--f': '#f0c259' }}>{pick(c.cat)}</span>
                    <span className="mono" style={{ fontSize: 11.5, color: 'var(--muted)' }}>{pick(c.perm)}</span>
                  </div>
                  <code className="cmd-card__code">{c.cmd}</code>
                  <p>{pick(c.desc)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <SectionHead
            eyebrow={lang === 'zh' ? '关于本站' : 'ABOUT THIS SITE'}
            title={lang === 'zh' ? '数据从哪里来' : 'Where the data comes from'}
            lead={
              lang === 'zh'
                ? '本网站是《神话编织者 · Mythwoven》（原《天启终焉》）的官方设定展示站。生物数值、技能、成就与掉落整理自双端最新源码；剧情与设定取自游戏内《终焉之语》全内容手册。'
                : 'This is the official lore site for Mythwoven (formerly Apocalypse Ends). Creature stats, abilities, advancements, and drops come directly from the latest Forge & NeoForge sources and the in-game manual.'
            }
          />
          <Reveal style={{ marginTop: 28 }}>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', maxWidth: 1000 }}>
              {[
                {
                  k: lang === 'zh' ? '双端与联机支持' : 'Dual-Loader & Server Parity',
                  v:
                    lang === 'zh'
                      ? '1.20.1 Forge 与 1.21.1 NeoForge 现已实现双主线、五大维度、结构、刷怪池与 57 项成就全量同步，并完整支持独立多人服务端（Dedicated Server）。'
                      : 'Forge 1.20.1 and NeoForge 1.21.1 now share full parity across both story routes, five dimensions, structures, spawns, 57 advancements, and Dedicated Server stability.',
                },
                {
                  k: lang === 'zh' ? '剧透提示' : 'Spoilers',
                  v:
                    lang === 'zh'
                      ? '本网站完整展示了双主线流程、世界事件、首领机制与掉落。首次游玩建议先读「世界」页的序章，其他内容留到卡关时再查阅。'
                      : 'This site reveals both main story routes, world events, boss mechanics, and drops. For a first playthrough, read the prologue first and check details when needed.',
                },
                {
                  k: lang === 'zh' ? '素材版权' : 'Assets',
                  v:
                    lang === 'zh'
                      ? '模组贴图、模型、Logo 与截图均来自《神话编织者》（天启终焉），版权归作者 huanqing1412 所有。'
                      : 'Mod textures, models, logo, and screenshots belong to Mythwoven (Apocalypse Ends) and its author, huanqing1412.',
                },
              ].map((item, i) => (
                <div className="aside-note" key={i}>
                  <h4>{item.k}</h4>
                  <p>{item.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingBottom: 'clamp(60px, 9vw, 110px)' }}>
        <div className="wrap">
          <Reveal>
            <div className="quote-block" style={{ fontSize: 'clamp(18px, 2.6vw, 28px)' }}>
              {lang === 'zh' ? '感谢每一位踏上' : 'To every adventurer who walked'} <em>{lang === 'zh' ? '飞升之路' : 'the road of ascension'}</em>
              {lang === 'zh' ? '的冒险者。' : '.'}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
