import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Sigil from '../components/Sigil.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import CreatureCard from '../components/CreatureCard.jsx'
import { useLang } from '../i18n.jsx'
import { asset } from '../lib/assets.js'
import { itemIcon } from '../lib/itemIcons.js'
import { LINKS, GALLERY, HERO_META } from '../data/site.js'
import { useModrinthStats, formatCount } from '../lib/modrinth.js'
import { FACTIONS, factionMap } from '../data/factions.js'
import { ACTS } from '../data/story.js'
import { SYSTEM_CARDS } from '../data/systems.js'
import { BESTIARY } from '../data/bestiary.js'

const FEATURED = ['ben_mo_origin', 'sun_apostle', 'apostle_terminator', 'broken_will', 'dream_keeper', 'lunar_dragon']

export default function Home() {
  const { t, pick, lang } = useLang()
  const { stats } = useModrinthStats()
  const navigate = useNavigate()
  const [lightbox, setLightbox] = useState(null)

  const featured = useMemo(
    () => FEATURED.map((id) => BESTIARY.find((c) => c.id === id)).filter(Boolean),
    [],
  )

  const factionCounts = useMemo(() => {
    const map = {}
    BESTIARY.forEach((c) => {
      map[c.faction] = (map[c.faction] || 0) + 1
    })
    return map
  }, [])

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__grid-lines" />
        <div className="hero__sigil">
          <Sigil />
        </div>

        <div className="hero__inner">
          <span className="eyebrow hero__eyebrow">{t('home.eyebrow')}</span>

          <h1 className="hero__title display gold-text">{lang === 'zh' ? '神话编织者' : 'MYTHWOVEN'}</h1>
          <div className="hero__latin">{lang === 'zh' ? 'MYTHWOVEN · 原名：天启终焉' : 'APOCALYPSE ENDS · 神话编织者'}</div>

          <p className="hero__quote">
            {t('home.quote')
              .split('\n')
              .map((line, i) => (
                <React.Fragment key={i}>
                  {i === 1 ? <em>{line}</em> : line}
                  <br />
                </React.Fragment>
              ))}
          </p>

          <div className="hero__cta">
            <a className="btn btn--primary" href={LINKS.modrinth} target="_blank" rel="noopener noreferrer">
              <span className="btn__icon">⬇</span> {t('nav.download')}
            </a>
            <Link className="btn" to="/guide">
              {lang === 'zh' ? '完整流程攻略' : 'Full Walkthrough'} <span className="btn__icon">→</span>
            </Link>
            <Link className="btn btn--ghost" to="/systems?tab=programming">
              {lang === 'zh' ? '魔法编程与体系' : 'Magic & Systems'}
            </Link>
          </div>

          <div className="hero__meta">
            {HERO_META.map((m) => {
              const isDownloads = /下载|Downloads/i.test(pick(m.label))
              return (
                <span key={pick(m.label)}>
                  {pick(m.label)}{' '}
                  <b>{isDownloads && stats ? formatCount(stats.downloads) : m.value}</b>
                </span>
              )
            })}
          </div>
          {stats ? (
            <p className="hero__sync">
              <span className="hero__sync-dot" />
              MODRINTH · {formatCount(stats.downloads)} downloads · {stats.followers} followers
              {stats.latestVersion ? ` · v${stats.latestVersion.version}` : ''}
            </p>
          ) : null}
        </div>

        <div className="hero__scroll">
          SCROLL <i />
        </div>
      </section>

      {/* ============ 序章 ============ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="prologue">
            <Reveal className="prologue__book">
              <div className="prologue__halo" />
              <figure className="prologue__shot frame">
                <img
                  src={asset('gallery/g4.jpg')}
                  alt={lang === 'zh' ? '游戏内使徒家族的合影与首领血条' : 'The apostle family in game with their boss bars'}
                  loading="lazy"
                />
                <figcaption>
                  {lang === 'zh' ? '使徒家族 · 六道首领血条同时亮起' : 'The apostle family · six boss bars at once'}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal className="prologue__text" delay={120}>
              <span className="eyebrow">{lang === 'zh' ? '序 · 神话编织者编年史' : 'Prologue · Chronicles of Mythwoven'}</span>
              <h2 className="display section-title">{t('home.prologue.title')}</h2>
              <p>{t('home.prologue.p1')}</p>
              <p>{t('home.prologue.p2')}</p>
              <p>{t('home.prologue.p3')}</p>
              <div className="prologue__sign">{t('home.prologue.sign')}</div>
            </Reveal>
          </div>

          <Reveal style={{ marginTop: 'clamp(48px, 8vw, 90px)' }}>
            <div className="stats">
              <div className="stat">
                <div className="stat__num">
                  {BESTIARY.length}
                  <small>+</small>
                </div>
                <div className="stat__label">{t('home.stats.creatures')}</div>
              </div>
              <div className="stat">
                <div className="stat__num">{FACTIONS.length}</div>
                <div className="stat__label">{t('home.stats.factions')}</div>
              </div>
              <div className="stat">
                <div className="stat__num">5</div>
                <div className="stat__label">{t('home.stats.acts')}</div>
              </div>
              <div className="stat">
                <div className="stat__num">
                  57<small>adv</small>
                </div>
                <div className="stat__label">{t('home.stats.versions')}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 五幕 ============ */}
      <section className="section section--tight" style={{ background: 'linear-gradient(180deg, transparent, rgba(217,171,94,0.02), transparent)' }}>
        <div className="wrap">
          <SectionHead eyebrow={t('acts.title')} title={t('home.actsLead')} lead={t('acts.lead')} />
          <Reveal>
            <div className="acts">
              {ACTS.map((act) => (
                <Link to="/guide" className="act" key={act.num}>
                  <div className="act__num">ACT {act.num}</div>
                  <div className="act__title">{pick({ zh: act.zh, en: act.en })}</div>
                  <div className="act__desc">{pick(act.steps[0])}</div>
                  <span className="act__tag">{pick(act.act)}</span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 阵营 ============ */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow={lang === 'zh' ? `${FACTIONS.length} 大阵营` : `${FACTIONS.length} Powers`}
            title={lang === 'zh' ? '神格、神印、腐芽与星境' : 'Thrones, seals, wilds, and starlight'}
            lead={t('home.factionsLead')}
          />
          <Reveal>
            <div className="factions">
              {FACTIONS.map((f) => (
                <Link to={`/bestiary?faction=${f.id}`} className="faction" key={f.id} style={{ '--f': f.color }}>
                  <div>
                    <div className="faction__name">{lang === 'zh' ? f.zh : f.en}</div>
                    <div className="faction__en">{lang === 'zh' ? f.en : f.zh}</div>
                  </div>
                  <div>
                    <div className="faction__desc">{pick(f.desc)}</div>
                    <div className="faction__count">
                      {factionCounts[f.id] || 0} {lang === 'zh' ? '条档案' : 'records'}
                    </div>
                  </div>
                  <span className="faction__glyph">{f.glyph}</span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 体系 ============ */}
      <section className="section section--tight">
        <div className="wrap">
          <SectionHead
            eyebrow={lang === 'zh' ? '多维成长体系' : 'Core Systems'}
            title={lang === 'zh' ? '诅咒与共生并行，多套体系助你直面终焉' : 'Curse and symbiosis side by side — systems built for the endgame.'}
            lead={t('home.systemsLead')}
          />
          <div className="systems-grid">
            {SYSTEM_CARDS.map((s, i) => (
              <Reveal key={s.idx} delay={i * 70}>
                <Link to={`/systems?tab=${s.tab || 'programming'}`} className="system-card panel panel--glow" style={{ height: '100%' }}>
                  <span className="system-card__idx">{s.idx}</span>
                  <img className="system-card__icon" src={itemIcon(s.icon)} alt="" />
                  <h3>{lang === 'zh' ? s.zh : s.en}</h3>
                  <p>{pick(s.desc)}</p>
                  <span className="system-card__more">
                    {t('common.more')} →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 精选首领 ============ */}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={t('common.record')} title={t('home.featuredTitle')} lead={t('home.featuredLead')} />
          <Reveal>
            <div className="featured-grid">
              {featured.map((c) => (
                <CreatureCard
                  key={c.id}
                  creature={c}
                  faction={factionMap[c.faction]}
                  onClick={() => navigate(`/bestiary?id=${c.id}`)}
                />
              ))}
            </div>
          </Reveal>
          <Reveal style={{ marginTop: 34, textAlign: 'center' }}>
            <Link className="btn" to="/bestiary">
              {t('common.viewAll')} <span className="btn__icon">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ 画廊 ============ */}
      <section className="section section--tight">
        <div className="wrap">
          <SectionHead eyebrow="SCREENSHOTS" title={t('home.galleryTitle')} lead={t('home.galleryLead')} />
          <Reveal>
            <div className="gallery">
              {GALLERY.map((g, i) => (
                <figure key={g.src} onClick={() => setLightbox(g)}>
                  <img src={asset(g.src)} alt={pick(g.caption)} loading="lazy" />
                  <figcaption>{pick(g.caption)}</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="cta">
              <span className="eyebrow is-center" style={{ justifyContent: 'center' }}>
                {lang === 'zh' ? '终章之后，新的循环' : 'After the finale, a new loop'}
              </span>
              <h2 className="display gold-text" style={{ marginTop: 20 }}>
                {t('home.ctaTitle')}
              </h2>
              <p>{t('home.ctaBody')}</p>
              <div className="cta__actions">
                <a className="btn btn--primary" href={LINKS.modrinth} target="_blank" rel="noopener noreferrer">
                  {t('nav.download')} · MODRINTH
                </a>
                <a className="btn" href={LINKS.afdian} target="_blank" rel="noopener noreferrer">
                  {lang === 'zh' ? '爱发电支持' : 'Support on Afdian'}
                </a>
              </div>
              <div className="cta__note">{t('home.ctaNote')}</div>
            </div>
          </Reveal>
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <img src={asset(lightbox.src)} alt={pick(lightbox.caption)} />
        </div>
      )}
    </>
  )
}
