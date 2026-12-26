import React, { useMemo, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { useLang } from '../i18n.jsx'
import { CURSES, REVERSALS, EROSION, ORDER_COLLAPSE, DIMENSIONS, ACTS } from '../data/story.js'
import { STRUCTURES } from '../data/structures.js'
import { itemIcon } from '../lib/itemIcons.js'
import worldExtraData from '../data/worldExtraData.json'

const ALL_STRUCTURES = [...STRUCTURES, ...worldExtraData.extraStructures]

function structRegionGroup(s) {
  const reg = s.region?.zh || ''
  if (reg.includes('上界')) return 'upper'
  if (reg.includes('花海')) return 'huahai'
  if (reg.includes('归尘')) return 'guichen'
  return 'overworld'
}

export default function World() {
  const { t, pick, lang } = useLang()
  const [mode, setMode] = useState('curse')
  const [phase, setPhase] = useState(1)
  const [collapseIdx, setCollapseIdx] = useState(3)
  const [biomeDim, setBiomeDim] = useState('all')
  const [structGroup, setStructGroup] = useState('all')
  const [structQuery, setStructQuery] = useState('')

  const current = EROSION.phases[phase]
  const currentCollapse = ORDER_COLLAPSE.states[collapseIdx] || ORDER_COLLAPSE.states[0]

  const filteredBiomes = useMemo(() => {
    if (biomeDim === 'all') return worldExtraData.biomes
    if (biomeDim === 'dream') return worldExtraData.biomes.filter((b) => b.dimId === 'hai_hua_jing' || b.dimId === 'battle_huahai' || b.dimId === 'gui_chen_jing')
    return worldExtraData.biomes.filter((b) => b.dimId === biomeDim)
  }, [biomeDim])

  const filteredStructures = useMemo(() => {
    const q = structQuery.trim().toLowerCase()
    return ALL_STRUCTURES.filter((s) => {
      if (structGroup !== 'all' && structRegionGroup(s) !== structGroup) return false
      if (q && !`${s.zh} ${s.en} ${s.id} ${s.region?.zh || ''} ${s.lore?.zh || ''}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [structGroup, structQuery])

  return (
    <>
      <header className="page-hero">
        <div className="page-hero__bg" />
        <div className="wrap page-hero__inner">
          <span className="eyebrow">{t('world.eyebrow')}</span>
          <h1 className="display page-title gold-text">{t('world.title')}</h1>
          <p className="page-lead">{t('world.lead')}</p>
          <div className="page-hero__meta">
            <span>12 CURSES · 12 TOMES</span>
            <span>{DIMENSIONS.length} DIMENSIONS</span>
            <span>2 WORLD EVENTS</span>
            <button
              type="button"
              className="meta-link"
              onClick={() => document.getElementById('biomes')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {worldExtraData.biomes.length} BIOMES ↓
            </button>
            <button
              type="button"
              className="meta-link"
              onClick={() => document.getElementById('structures')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {ALL_STRUCTURES.length} STRUCTURES ↓
            </button>
            <span>57 ADVANCEMENTS</span>
          </div>
        </div>
      </header>

      {/* 引文 */}
      <section className="section section--tight" style={{ paddingTop: 'clamp(20px, 4vw, 40px)' }}>
        <div className="wrap">
          <Reveal>
            <div className="quote-block">
              <span className="gold-text">{lang === 'zh' ? '当星穹裂隙揭开纪元的序幕，' : 'When the astral rift parts the old heavens,'}</span>
              <br />
              {lang === 'zh' ? '旧日的神谕便不再算数——' : 'ancient decrees lose their hold —'}
              <br />
              <em>{lang === 'zh' ? '执掌碎落权能、编织原创法术，与万灵共赴新神话的诞生。' : 'wield fallen authorities, weave original spells, and author a myth of your own.'}</em>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 十二诅咒 */}
      <section className="section" id="curse">
        <div className="wrap">
          <div className="curses-head">
            <SectionHead eyebrow="THE TWELVE TRACES" title={t('curse.title')} lead={t('curse.lead')} />
            <Reveal delay={100}>
              <div className="toggle" role="tablist" aria-label={t('curse.title')}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'curse'}
                  className={mode === 'curse' ? 'is-on' : ''}
                  onClick={() => setMode('curse')}
                >
                  {t('curse.tab.curse')}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'reverse'}
                  className={mode === 'reverse' ? 'is-on' : ''}
                  onClick={() => setMode('reverse')}
                >
                  {t('curse.tab.reverse')}
                </button>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="curses">
              {mode === 'curse'
                ? CURSES.map((c) => (
                    <div className="curse" key={c.num}>
                      <div className="curse__num">
                        <span>{c.num}</span>
                        <span>{lang === 'zh' ? 'CURSE' : '诅咒'}</span>
                      </div>
                      <div className="curse__name">{lang === 'zh' ? c.zh : c.en}</div>
                      <div className="curse__desc">{pick(c.desc)}</div>
                    </div>
                  ))
                : REVERSALS.map((r) => (
                    <div className="curse is-reversed" key={r.num}>
                      <div className="curse__num">
                        <span>{r.num}</span>
                        <span>{lang === 'zh' ? 'REVERSAL' : '逆反'}</span>
                      </div>
                      <div className="curse__name">
                        <img
                          src={itemIcon(r.icon)}
                          alt=""
                          width="30"
                          height="30"
                          style={{ imageRendering: 'pixelated', verticalAlign: '-5px', marginRight: 10 }}
                        />
                        {lang === 'zh' ? r.zh : r.en}
                      </div>
                      <div className="curse__desc">{pick(r.effect)}</div>
                    </div>
                  ))}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <p style={{ marginTop: 22, fontSize: 12.5, color: 'var(--muted)', maxWidth: 760 }}>
              {mode === 'curse' ? t('curse.note') : t('curse.reversedNote')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 终焉侵蚀 */}
      <section className="section section--tight" id="erosion">
        <div className="wrap">
          <SectionHead eyebrow="WORLD EVENT" title={t('erosion.title')} lead={t('erosion.lead')} />
          <Reveal>
            <div className="erosion">
              <div className="erosion__sky">
                <div className="erosion__sky-layer" style={{ opacity: phase === 0 ? 0.35 : phase === 1 ? 1 : 0.12 }} />
              </div>
              <div className="erosion__phases">
                {EROSION.phases.map((p, i) => (
                  <button
                    type="button"
                    key={p.key}
                    className={`erosion__phase ${i === phase ? 'is-on' : ''}`}
                    onClick={() => setPhase(i)}
                    style={{ borderBottom: i === phase ? '1px solid var(--gold)' : '1px solid transparent' }}
                  >
                    <em>
                      {p.tag.zh} · {t('erosion.index')} {p.index}
                    </em>
                    <b>{lang === 'zh' ? p.zh : p.en}</b>
                    <span>{pick(p.desc)}</span>
                  </button>
                ))}
              </div>
              <p className="mono" style={{ marginTop: 22, color: 'var(--muted)' }}>
                {pick(EROSION.command)}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 秩序崩塌与星律齿轮 */}
      <section className="section section--tight" id="order-collapse">
        <div className="wrap">
          <SectionHead
            eyebrow="WORLD EVENT II · ASTRAL GEAR"
            title={lang === 'zh' ? '空间稳定度与秩序崩塌' : 'Spatial Stability & Order Collapse'}
            lead={pick(ORDER_COLLAPSE.lead)}
          />
          <Reveal>
            <div className="erosion">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 16,
                  padding: '18px 20px',
                  marginBottom: 18,
                  border: `1px solid ${currentCollapse.color}55`,
                  background: `linear-gradient(90deg, ${currentCollapse.color}18, rgba(8,6,13,0.72))`,
                }}
              >
                <div>
                  <div className="mono" style={{ fontSize: 11, letterSpacing: '.14em', color: currentCollapse.color }}>
                    {currentCollapse.badge}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>
                    {lang === 'zh' ? currentCollapse.zh : currentCollapse.en}
                  </div>
                </div>
                <div className="mono" style={{ fontSize: 12.5, color: currentCollapse.color }}>
                  ⚙ {pick(currentCollapse.spin)}
                </div>
              </div>

              <div className="erosion__phases" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
                {ORDER_COLLAPSE.states.map((st, i) => (
                  <button
                    type="button"
                    key={st.key}
                    className={`erosion__phase ${i === collapseIdx ? 'is-on' : ''}`}
                    onClick={() => setCollapseIdx(i)}
                    style={{ borderBottom: i === collapseIdx ? `2px solid ${st.color}` : '2px solid transparent' }}
                  >
                    <em style={{ color: st.color }}>{st.badge}</em>
                    <b>{lang === 'zh' ? st.zh : st.en}</b>
                    <span>{pick(st.desc)}</span>
                  </button>
                ))}
              </div>
              <p className="mono" style={{ marginTop: 22, color: 'var(--muted)' }}>
                {lang === 'zh'
                  ? '指令：/ordercollapse start|stop|status|set <0-100>|grace · 神龛 14 格献祭立即驱逐天启巨蟒并赐予 10 分钟秩序庇佑'
                  : 'Command: /ordercollapse start|stop|status|set <0-100>|grace · Sacrifice within 14m of a Shrine for 10m Order Ward'}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 维度 */}
      <section className="section" id="dimensions">
        <div className="wrap">
          <SectionHead eyebrow="DIMENSIONS" title={t('dims.title')} lead={t('dims.lead')} />
          <div className="dims">
            {DIMENSIONS.map((d, i) => (
              <Reveal key={d.id} delay={i * 100}>
                <div
                  className={`dim frame ${
                    d.id === 'hun_luan_can_jie'
                      ? 'dim--canjie'
                      : d.id === 'hai_hua_jing'
                        ? 'dim--haihua'
                        : d.id === 'gui_chen_jing'
                          ? 'dim--guichen'
                          : d.id === 'shang_jie'
                            ? 'dim--shangjie'
                            : 'dim--feisheng'
                  }`}
                >
                  <div className="dim__bg" />
                  <div className="dim__veil" />
                  <div className="dim__content">
                    <div className="dim__tag">{pick(d.tag)}</div>
                    <h3 className="dim__name">{lang === 'zh' ? d.zh : d.en}</h3>
                    <div className="dim__id mono">apocalypse_ends:{d.id}</div>
                    <p className="dim__desc">{pick(d.desc)}</p>

                    <div className="dim__chips">
                      {d.chips.map((c, ci) => (
                        <span key={ci}>{pick(c)}</span>
                      ))}
                    </div>

                    {d.biomes ? (
                      <div style={{ marginTop: 22, display: 'grid', gap: 1, background: 'rgba(255,255,255,0.06)' }}>
                        {d.biomes.map((b) => (
                          <div
                            key={b.id}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              gap: 12,
                              padding: '8px 12px',
                              background: 'rgba(8,6,13,0.72)',
                              fontSize: 12,
                            }}
                          >
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                              <i style={{ width: 6, height: 6, background: b.color, display: 'inline-block', transform: 'rotate(45deg)' }} />
                              {pick({ zh: b.zh, en: b.en })}
                            </span>
                            <span style={{ color: 'var(--muted)' }}>{pick(b.seal)}</span>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {d.swatches ? (
                      <div className="swatches">
                        {d.swatches.map((s) => (
                          <i key={s} style={{ background: s }} />
                        ))}
                      </div>
                    ) : null}

                    {d.facts ? (
                      <ul className="spec-list" style={{ marginTop: 18 }}>
                        {d.facts.map((f, fi) => (
                          <li key={fi} style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                            <span style={{ color: 'rgba(236,228,214,0.55)' }}>{pick(f.k)}</span>
                            <b style={{ color: 'var(--ink-dim)' }}>{pick(f.v)}</b>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 五幕 */}
      <section className="section" id="acts">
        <div className="wrap">
          <SectionHead eyebrow="MAIN STORY" title={t('acts.title')} lead={t('acts.lead')} />
          <div className="timeline">
            {ACTS.map((a) => (
              <Reveal key={a.num} className={`tl-item ${a.major ? 'is-major' : ''}`}>
                <div className="tl-item__act">{pick(a.act)}</div>
                <h3 className="tl-item__title">
                  <span style={{ color: 'var(--gold)', marginRight: 12, fontFamily: 'var(--font-latin)', fontSize: '0.7em' }}>{a.num}</span>
                  {lang === 'zh' ? a.zh : a.en}
                </h3>
                <p className="tl-item__desc">{pick(a.desc)}</p>
                <div className="tl-item__steps">
                  {a.steps.map((s, i) => (
                    <span key={i}>
                      <b>{String(i + 1).padStart(2, '0')}</b>
                      {pick(s)}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 24 个自定义群系总览 */}
      <section className="section section--tight" id="biomes">
        <div className="wrap">
          <SectionHead
            eyebrow="24 CUSTOM BIOMES"
            title={lang === 'zh' ? '二十四个自定义群系总览' : 'All 24 Custom Biomes'}
            lead={
              lang === 'zh'
                ? '涵盖主世界朝圣净土与四域七大群系、花海境与归尘境，以及上界十三个高空生态群系。'
                : 'Spanning 7 Overworld realm biomes, Blossom Sea & Return to Dust biomes, and 13 Celestial Upper Realm biomes.'
            }
          />
          <div className="filter-pills" style={{ marginTop: 20 }}>
            {[
              { id: 'all', zh: `全部群系 (${worldExtraData.biomes.length})`, en: `All (${worldExtraData.biomes.length})` },
              { id: 'overworld', zh: '主世界 / 残界系 (7)', en: 'Overworld / Remnant (7)' },
              { id: 'shang_jie', zh: '上界天穹生态 (13)', en: 'Upper Realm (13)' },
              { id: 'dream', zh: '花海境 & 归尘境 (4)', en: 'Blossom & Dust (4)' },
            ].map((f) => (
              <button
                type="button"
                key={f.id}
                className={`filter-pill ${biomeDim === f.id ? 'is-on' : ''}`}
                onClick={() => setBiomeDim(f.id)}
              >
                {lang === 'zh' ? f.zh : f.en}
              </button>
            ))}
          </div>
          <div className="biome-grid">
            {filteredBiomes.map((b) => (
              <div className="panel biome-card" key={b.id}>
                <div className="biome-card__top">
                  <b>{lang === 'zh' ? b.zh : b.en}</b>
                  <span className="tier" style={{ '--f': b.dimId === 'shang_jie' ? '#88c9f0' : b.dimId === 'overworld' ? '#f0c259' : '#e68fb8' }}>
                    {b.dimZh}
                  </span>
                </div>
                <code className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>apocalypse_ends:{b.id}</code>
                <p>{b.descZh}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 结构（全 81 座） */}
      <section className="section" id="structures">
        <div className="wrap">
          <SectionHead
            eyebrow={`ALL ${ALL_STRUCTURES.length} STRUCTURES`}
            title={lang === 'zh' ? `全模组世界结构库（共 ${ALL_STRUCTURES.length} 座）` : `All Generated Structures (${ALL_STRUCTURES.length})`}
            lead={
              lang === 'zh'
                ? '完整收录主世界朝圣系与四域葬神塔、上界八大首领圣殿与浮空遗迹、花海境城邦群与归尘境遗迹——支持按维度分组筛选与关键词检索。'
                : 'All 81 structures across the Overworld, Upper Realm boss sanctums, Blossom Sea townscapes, and Dust ruins.'
            }
          />
          <div className="crystal-filters" style={{ marginTop: 22 }}>
            <input
              type="search"
              className="crystal-search"
              value={structQuery}
              onChange={(e) => setStructQuery(e.target.value)}
              placeholder={lang === 'zh' ? '搜索结构名、所属群系或 Boss（如：葬神塔、月冕、哨塔、酒馆、花海）…' : 'Search structure, region, or boss…'}
            />
            <div className="filter-pills">
              {[
                { id: 'all', zh: `全部结构 (${ALL_STRUCTURES.length})`, en: `All (${ALL_STRUCTURES.length})` },
                { id: 'overworld', zh: '主世界 / 朝圣 / 林野 / 下界', en: 'Overworld / Pilgrim / Nether' },
                { id: 'upper', zh: '上界八圣殿 & 浮空遗迹', en: 'Upper Realm Sanctums' },
                { id: 'huahai', zh: '花海境城邦群', en: 'Blossom Sea Towns' },
                { id: 'guichen', zh: '归尘境遗迹', en: 'Return to Dust' },
              ].map((f) => (
                <button
                  type="button"
                  key={f.id}
                  className={`filter-pill ${structGroup === f.id ? 'is-on' : ''}`}
                  onClick={() => setStructGroup(f.id)}
                >
                  {lang === 'zh' ? f.zh : f.en}
                </button>
              ))}
            </div>
          </div>
          <div className="struct-grid">
            {filteredStructures.map((s) => (
              <div key={s.id} className="struct-card">
                <header>
                  <span className="struct-card__kind">{pick(s.kind)}</span>
                  <span className="struct-card__region">{pick(s.region)}</span>
                </header>
                <h3>{lang === 'zh' ? s.zh : s.en}</h3>
                <p className="struct-card__en">{lang === 'zh' ? s.en : s.zh}</p>
                {s.size ? (
                  <div className="struct-card__size">
                    <span>{lang === 'zh' ? '占地' : 'Footprint'}</span>
                    <b>{s.size}</b>
                  </div>
                ) : null}
                <p className="struct-card__lore">{pick(s.lore)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
