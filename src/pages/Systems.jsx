import React, { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ItemModal from '../components/ItemModal.jsx'
import RitualModal from '../components/RitualModal.jsx'
import CoreCrystalModal from '../components/CoreCrystalModal.jsx'
import CatalogBrowser from '../components/CatalogBrowser.jsx'
import AltarBlueprints from '../components/AltarBlueprints.jsx'
import { useLang } from '../i18n.jsx'
import { itemIcon } from '../lib/itemIcons.js'
import { avatarUrl } from '../lib/avatars.js'
import {
  RINGS,
  CHISELS,
  PLATES,
  TRINKETS,
  CURIOS_SLOTS,
  EFFECTS,
  SOCKET_STEPS,
  REPAIR_STEPS,
  SKILLBOOK,
  LINGSHU,
} from '../data/systems.js'
import { REVERSALS } from '../data/story.js'
import { ITEMS } from '../data/items.js'
import orbRituals from '../data/orbRituals.json'
import crystalsData from '../data/crystalsData.json'
import worldExtraData from '../data/worldExtraData.json'
import {
  SPELL_SCHOOLS,
  DREAM_STAFF_STEPS,
  SOCKET_RULES,
  AETHERSCRIPT_TABS,
  AETHERSCRIPT_ADVANCED,
  AETHERSCRIPT_SAMPLE,
  INFUSED_ORES,
  UPPER_BOSS_SETS,
  ALL_RITUALS,
  BOSS_ALTAR_TOKENS,
  STAVES_AND_WEAPONS,
} from '../data/magicGuideData.js'

const TABS = [
  { id: 'programming', key: 'systems.tab.programming' },
  { id: 'spells', key: 'systems.tab.spells' },
  { id: 'rituals', key: 'systems.tab.rituals' },
  { id: 'crystals', key: 'systems.tab.crystals' },
  { id: 'gear', key: 'systems.tab.gear' },
  { id: 'rings', key: 'systems.tab.rings' },
  { id: 'insignia', key: 'systems.tab.insignia' },
  { id: 'lingshu', key: 'systems.tab.lingshu' },
  { id: 'effects', key: 'systems.tab.effects' },
  { id: 'advancements', key: 'systems.tab.advancements' },
  { id: 'items', key: 'systems.tab.items' },
  { id: 'blocks', key: 'systems.tab.blocks' },
  { id: 'recipes', key: 'systems.tab.recipes' },
]

const EGG_TO_AVATAR = {
  broken_will_spawn_egg: 'broken_will',
  pilgrim_lord_spawn_egg: 'pilgrim_lord',
  shou_ying_spawn_egg: 'shouying',
  soul_reaper_spawn_egg: 'soul_reaper',
  ben_mo_origin_spawn_egg: 'ben_mo_origin',
}

const LEGACY_TAB_MAP = {
  orbs: 'spells',
  socket: 'crystals',
  repair: 'rings',
  trinkets: 'effects',
}

const SCHOOL_BY_ID = Object.fromEntries(SPELL_SCHOOLS.map((s) => [s.id, s]))

const SLOT_LABELS = {
  weapon: { zh: '武器', en: 'Weapon', color: '#e0748c' },
  armor: { zh: '防具', en: 'Armor', color: '#8cd8ff' },
  universal: { zh: '通用', en: 'Universal', color: '#f0c259' },
  core: { zh: '核心（单件限1）', en: 'Core (1/piece)', color: '#d676ff' },
}

export default function Systems() {
  const { t, pick, lang } = useLang()
  const [params, setParams] = useSearchParams()
  const rawReq = params.get('tab')
  const mappedReq = LEGACY_TAB_MAP[rawReq] || rawReq
  const tab = TABS.some((item) => item.id === mappedReq) ? mappedReq : 'programming'
  const setTab = (id) => setParams({ tab: id }, { replace: true })

  const [itemInfo, setItemInfo] = useState(null)
  const [ritualInfo, setRitualInfo] = useState(null)
  const [coreCrystalInfo, setCoreCrystalInfo] = useState(null)
  const [crystalSchool, setCrystalSchool] = useState('all')
  const [crystalSlot, setCrystalSlot] = useState('all')
  const [crystalQuery, setCrystalQuery] = useState('')
  const [dreamSource, setDreamSource] = useState('all')
  const [bossGroup, setBossGroup] = useState('all')
  const [bossQuery, setBossQuery] = useState('')
  const [advCategory, setAdvCategory] = useState('all')
  const [advQuery, setAdvQuery] = useState('')

  const openItem = (it) => setItemInfo({ id: it.id, icon: it.icon, zh: it.zh, en: it.en })

  const paramItem = params.get('item')
  const paramRitual = params.get('ritual')
  useEffect(() => {
    if (!paramRitual) return
    const r = orbRituals.rituals.find((it) => it.key === paramRitual)
    if (r) setRitualInfo(r)
  }, [paramRitual])
  useEffect(() => {
    if (!paramItem) return
    const all = [
      ...RINGS,
      ...CHISELS,
      ...PLATES,
      ...TRINKETS,
      ...REVERSALS.map((r) => ({ ...r, id: r.itemId })),
      ...LINGSHU,
    ]
    const found = all.find((it) => it.id === paramItem)
    if (found) {
      setItemInfo({ id: found.id, icon: found.icon, zh: found.zh, en: found.en })
      return
    }
    const raw = ITEMS[paramItem]
    if (raw) setItemInfo({ id: raw.id, icon: raw.icon, zh: raw.zh, en: raw.en })
  }, [paramItem])

  const filteredCrystals = useMemo(() => {
    const q = crystalQuery.trim().toLowerCase()
    return crystalsData.coreCrystals.filter((c) => {
      if (crystalSchool !== 'all' && c.school !== crystalSchool) return false
      if (crystalSlot !== 'all' && c.slot !== crystalSlot) return false
      if (q && !c.zh.toLowerCase().includes(q) && !c.en.toLowerCase().includes(q) && !c.descZh.toLowerCase().includes(q)) {
        return false
      }
      return true
    })
  }, [crystalSchool, crystalSlot, crystalQuery])

  const filteredDreamCrystals = useMemo(() => {
    if (dreamSource === 'all') return crystalsData.dreamCrystals
    return crystalsData.dreamCrystals.filter((c) => c.sourceType === dreamSource)
  }, [dreamSource])

  const visibleBossGroups = useMemo(() => {
    const q = bossQuery.trim().toLowerCase()
    const base =
      bossGroup === 'all'
        ? crystalsData.bossCrystalGroups
        : crystalsData.bossCrystalGroups.filter((g) => g.key === bossGroup)
    if (!q) return base
    return base
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (it) =>
            it.nameZh.toLowerCase().includes(q) ||
            it.nameEn.toLowerCase().includes(q) ||
            it.descZh.toLowerCase().includes(q) ||
            it.recipeZh.toLowerCase().includes(q) ||
            g.bossZh.toLowerCase().includes(q),
        ),
      }))
      .filter((g) => g.items.length > 0)
  }, [bossGroup, bossQuery])

  const totalBossCrystals = useMemo(
    () => crystalsData.bossCrystalGroups.reduce((acc, g) => acc + g.items.length, 0),
    [],
  )

  const matchedBossCrystals = useMemo(
    () => visibleBossGroups.reduce((acc, g) => acc + g.items.length, 0),
    [visibleBossGroups],
  )

  const filteredAdvancements = useMemo(() => {
    const q = advQuery.trim().toLowerCase()
    return worldExtraData.advancements.filter((a) => {
      if (advCategory !== 'all' && a.category !== advCategory) return false
      if (q && !`${a.titleZh} ${a.titleEn} ${a.descZh} ${a.descEn} ${a.id}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [advCategory, advQuery])

  return (
    <>
      <header className="page-hero">
        <div className="page-hero__bg" />
        <div className="wrap page-hero__inner">
          <span className="eyebrow">{t('systems.eyebrow')}</span>
          <h1 className="display page-title gold-text">{t('systems.title')}</h1>
          <p className="page-lead">{t('systems.lead')}</p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="tabs" role="tablist">
            {TABS.map((item) => (
              <button
                type="button"
                key={item.id}
                role="tab"
                aria-selected={tab === item.id}
                className={`tab ${tab === item.id ? 'is-on' : ''}`}
                onClick={() => setTab(item.id)}
              >
                {t(item.key)}
              </button>
            ))}
          </div>

          <div className="tab-panel">
            {/* ==================== 1. AetherScript 魔法编程 ==================== */}
            {tab === 'programming' && (
              <Reveal>
                <div className="sys-banner panel panel--glow">
                  <img src={itemIcon('aether_codex.png')} alt="" width="56" height="56" />
                  <div>
                    <span className="tier" style={{ '--f': '#9b7bff' }}>
                      MYTHWOVEN MAGIC · AETHERSCRIPT v4.0
                    </span>
                    <h2 className="display" style={{ margin: '8px 0 8px', fontSize: 'clamp(24px, 3vw, 34px)' }}>
                      {lang === 'zh'
                        ? '游戏内可视化蓝图 × 函数式魔法编程工作室'
                        : 'In-Game Visual Blueprint & Functional Spell Studio'}
                    </h2>
                    <p style={{ color: 'var(--ink-dim)', margin: 0, lineHeight: 1.75 }}>
                      {lang === 'zh'
                        ? '主模组已直接内嵌独立法术核心（mythwoven_magic）。合成并放置「魔法撰写台」并在周围摆放「法术撰写祭坛」，右键即可打开工作室（或执行 /aether studio）；完成的原创法术印记可收入「以太法典」轮盘，绑定键盘长按引导，甚至直接镶嵌进武器、工具与护甲自动触发！'
                        : 'Mythwoven embeds Mythwoven Magic directly. Place a Magic Scribing Table surrounded by Offering Pedestals (or run /aether studio) to craft original spells — store them in the Aether Codex radial wheel, bind hold-to-channel hotkeys, or socket them directly into weapons, tools, and armor!'}
                    </p>
                    <div style={{ marginTop: 14 }}>
                      <Link className="btn btn--primary" to="/workshop">
                        ✦ {lang === 'zh' ? '进入玩家法术工坊（上传 / 下载 .aether.json / .java / 分享码）→' : 'Open Community Spell Workshop →'}
                      </Link>
                    </div>
                  </div>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '工作室六大创作面板' : 'Six Studio Workbenches'}
                </h3>
                <div className="prog-grid">
                  {AETHERSCRIPT_TABS.map((m) => (
                    <div className="panel prog-card" key={m.idx} style={{ '--st': m.color }}>
                      <div className="prog-card__top">
                        <span className="prog-card__idx">{m.idx}</span>
                        <span className="prog-card__tag">{m.tag}</span>
                      </div>
                      <h4>{pick(m.name)}</h4>
                      <p>{pick(m.desc)}</p>
                    </div>
                  ))}
                </div>

                <div className="prog-split">
                  <div className="panel prog-code">
                    <div className="prog-code__bar">
                      <span>AetherScript v4.0 · Functional Spell Combinators</span>
                      <code>/aether studio · /aether codex</code>
                    </div>
                    <pre>
                      <code>{AETHERSCRIPT_SAMPLE}</code>
                    </pre>
                  </div>

                  <aside className="aside-note">
                    <h4>{lang === 'zh' ? '从零铸造原创法术 · 4 步上手' : 'Forge a Custom Spell in 4 Steps'}</h4>
                    <ol className="ritual-steps" style={{ marginTop: 12 }}>
                      {(lang === 'zh'
                        ? [
                            '合成并放置「魔法撰写台」，在周围摆放若干「法术撰写祭坛」。',
                            '右键打开 AetherScript 工作室：用蓝图节点连线、写脚本、设计粒子着色器/3D网格/合成音效与 32×32 无底框图标。',
                            '在「前摇与媒介」选择触发方式（右键 / 键盘按下 / 长按引导 / 装备镶嵌）与消耗能量源（源力/铁魔法/诡厄/新生/植魔/XP/血祭）。',
                            '按系统自动评估的材料清单放上祭坛并支付经验等级，点击铸造观看仪式动画并收获成品「以太法术印记」！',
                          ]
                        : [
                            'Place a Magic Scribing Table surrounded by Offering Pedestals.',
                            'Open AetherScript Studio: connect blueprint nodes or write code, design shaders/3D meshes/synth SFX, and paint a 32×32 frameless icon.',
                            'Configure windup pose, trigger mode (right-click, keybind, hold-channel, or equipment socket), and cross-mod mana resource.',
                            'Place the auto-calculated materials on pedestals and forge with XP to watch the ritual condense your Spell Sigil!',
                          ]
                      ).map((s, i) => (
                        <li key={i}>
                          <b>{String(i + 1).padStart(2, '0')}</b>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ol>
                  </aside>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '四大高阶引擎能力（零重启热构筑）' : 'Four Zero-Restart Engine Systems'}
                </h3>
                <div className="prog-adv-grid">
                  {AETHERSCRIPT_ADVANCED.map((adv) => (
                    <div className="panel prog-adv" key={adv.badge}>
                      <span className="prog-card__tag">{adv.badge}</span>
                      <h4>{pick(adv.title)}</h4>
                      <p>{pick(adv.desc)}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {/* ==================== 2. 法晶与法杖（130 枚法晶 + 守梦者） ==================== */}
            {tab === 'spells' && (
              <Reveal>
                <h3 className="sys-subhead" style={{ marginTop: 0 }}>
                  {lang === 'zh' ? '七大法术派系与法印体系' : 'Seven Spell Schools & Sigils'}
                </h3>
                <div className="school-grid">
                  {SPELL_SCHOOLS.map((sc) => (
                    <div className="panel school-card" key={sc.id} style={{ '--st': sc.color }}>
                      <div className="school-card__head">
                        <i />
                        <b>{lang === 'zh' ? sc.zh : sc.en}</b>
                        <span>{pick(sc.sigil)}</span>
                      </div>
                      <p>{pick(sc.style)}</p>
                      <div className="school-card__meta">
                        <span>{lang === 'zh' ? '残片：' : 'Frag: '}{pick(sc.fragment)}</span>
                        <span>{lang === 'zh' ? '灵晶：' : 'Ling: '}{pick(sc.ling)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '守梦者施法路线 · 法杖圆形轮盘与印记仪式' : 'Dreamkeeper Route · Radial Staves & Sigil Rituals'}
                </h3>
                <div className="dream-steps">
                  {DREAM_STAFF_STEPS.map((st) => (
                    <div className="panel dream-step" key={st.step}>
                      <b>{st.step}</b>
                      <div>
                        <h4>{lang === 'zh' ? st.zh : st.en}</h4>
                        <p>{pick(st.detail)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh'
                    ? `施法法杖、权杖与特色远程神兵对照表（共 ${STAVES_AND_WEAPONS.length} 件 · 点击查看配方）`
                    : `Staves, Scepters & Special Ranged Weapons (${STAVES_AND_WEAPONS.length})`}
                </h3>
                <div className="ritual-table-wrap" style={{ marginBottom: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>{lang === 'zh' ? '装备' : 'Weapon'}</th>
                        <th>{lang === 'zh' ? '分类' : 'Type'}</th>
                        <th>{lang === 'zh' ? '核心机制与加成' : 'Mechanics & Bonus'}</th>
                        <th>{lang === 'zh' ? '获取 / 定位' : 'Source / Role'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {STAVES_AND_WEAPONS.map((w) => (
                        <tr key={w.id} className="is-clickable" onClick={() => openItem(w)}>
                          <td>
                            <img src={itemIcon(w.icon)} alt="" />
                            {lang === 'zh' ? w.zh : w.en}
                          </td>
                          <td>{w.catZh}</td>
                          <td style={{ color: 'var(--gold-bright)' }}>{w.bonusZh}</td>
                          <td>{w.noteZh}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '法球合成台仪式 · 常规与守梦者法晶' : 'Orb Table Ritual · Standard & Dream Spell Crystals'}
                </h3>
                <div className="ritual-layout">
                  <div>
                    <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 18, maxWidth: 720 }}>
                      {lang === 'zh'
                        ? '常规法晶在「法球合成台」通过环形仪式凝聚：以空白源力结晶为核心，外圈摆放 8 格材料，用满源力瓶右键点燃即可；放入戒环后按 X/C/V 或手持对应派系法杖 Shift+右键轮盘瞬发。'
                        : 'Ritual-craft spell crystals on the Spell Orb Synthesis Table using a Blank Source Crystal, 8 ring materials, and a full Source Bottle; socket into rings (X/C/V) or instant-cast via school staves.'}
                    </p>
                    <ol className="ritual-steps">
                      {(lang === 'zh'
                        ? [
                            '放置法球合成台，手持满源力瓶右键激活。',
                            '中心格放入 1 枚空白源力结晶，外圈八格按配方摆放材料。',
                            '再次手持满源力瓶右键启动仪式，等待 2–5 秒空手取出成品法晶。',
                            '装入戒环孔位（X 打开 / C 切换 / V 施放），或手持同派系法杖 Shift+右键轮盘切换、普通右键瞬发。',
                          ]
                        : [
                            'Place the Spell Orb Synthesis Table and activate it with a full Source Bottle.',
                            'Place 1 Blank Source Crystal in the center and 8 materials around the ring.',
                            'Right-click again with a full Source Bottle and collect the crystal after 2–5s.',
                            'Socket into a ring (X/C/V) or use a matching school staff (Shift+RC wheel, RC instant cast).',
                          ]
                      ).map((s, i) => (
                        <li key={i}>
                          <b>{String(i + 1).padStart(2, '0')}</b>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <aside className="aside-note">
                    <h4>{lang === 'zh' ? '法晶总览' : 'Crystal Totals'}</h4>
                    <ul>
                      <li><span>{lang === 'zh' ? '常规 / 守梦者法晶' : 'Standard / Dream'}</span><b>45</b></li>
                      <li><span>{lang === 'zh' ? '首领专属法晶' : 'Boss Crystals'}</span><b>{totalBossCrystals}</b></li>
                      <li><span>{lang === 'zh' ? '花之梦核种类' : 'Flower Dream Cores'}</span><b>17</b></li>
                      <li><span>{lang === 'zh' ? '法杖威力 / 省魔' : 'Staff Bonus'}</span><b>+40% / -50%</b></li>
                    </ul>
                  </aside>
                </div>

                <div className="orb-grid">
                  <button
                    type="button"
                    className="orb orb--button"
                    onClick={() =>
                      setItemInfo({
                        id: 'blank_source_crystal',
                        icon: 'mods/blank_source_crystal.png',
                        zh: '空白源力结晶',
                        en: 'Blank Source Crystal',
                      })
                    }
                  >
                    <img src={itemIcon('mods/blank_source_crystal.png')} alt="" />
                    <b>{lang === 'zh' ? '空白源力结晶' : 'Blank Source Crystal'}</b>
                    <span>{lang === 'zh' ? '点击查看配方' : 'View recipe'}</span>
                  </button>
                  {orbRituals.rituals.map((r) => (
                    <button
                      type="button"
                      className="orb orb--button"
                      key={r.key}
                      onClick={() => setRitualInfo(r)}
                    >
                      {r.resultIcon ? <img src={itemIcon(r.resultIcon)} alt="" /> : null}
                      <b>{lang === 'zh' ? r.zh : r.en}</b>
                      <span>{lang === 'zh' ? r.en : r.zh}</span>
                    </button>
                  ))}
                </div>
                <p className="ritual-hint">
                  {lang === 'zh'
                    ? '点击任意常规法晶可展开 8 槽仪式图解；全部 12 套模组仪式详解请切换至「全部仪式」标签页。'
                    : 'Click any standard crystal for its 8-slot ritual diagram; switch to the All Rituals tab for every mod ritual.'}
                </p>

                <h3 className="sys-subhead">
                  {lang === 'zh'
                    ? `守梦者专属法晶全图鉴（共 ${crystalsData.dreamCrystals.length} 枚 · 含耗魔、冷却与获取配方）`
                    : `Dreamkeeper Spell Crystals (${crystalsData.dreamCrystals.length} Total)`}
                </h3>
                <div className="filter-pills">
                  {[
                    { id: 'all', zh: `全部守梦者法晶 (${crystalsData.dreamCrystals.length})`, en: `All (${crystalsData.dreamCrystals.length})` },
                    { id: 'orb_starter', zh: '法球台 · 基础 (3)', en: 'Orb Table · Starter (3)' },
                    { id: 'orb_extended', zh: '法球台 · 梦核延伸 (5)', en: 'Orb Table · Dream Core (5)' },
                    { id: 'dream_trade', zh: '守梦者交易限定 (9)', en: 'Cereia Trade (9)' },
                  ].map((f) => (
                    <button
                      type="button"
                      key={f.id}
                      className={`filter-pill ${dreamSource === f.id ? 'is-on' : ''}`}
                      style={{ '--st': '#d676ff' }}
                      onClick={() => setDreamSource(f.id)}
                    >
                      {lang === 'zh' ? f.zh : f.en}
                    </button>
                  ))}
                </div>

                <div className="spell-grid">
                  {filteredDreamCrystals.map((c) => (
                    <button
                      type="button"
                      className="panel spell-card spell-card--button"
                      key={c.id}
                      style={{ '--st': '#d676ff' }}
                      onClick={() =>
                        setRitualInfo({
                          mode: c.sourceType === 'dream_trade' ? 'dream_trade' : 'orb',
                          zh: c.nameZh,
                          en: c.nameEn,
                          resultIcon: c.icon,
                          mana: c.mana,
                          cooldown: Math.round(c.cd * 20),
                          descZh: c.descZh,
                          descEn: c.descEn,
                          subtitleZh: `法球合成台 · ${c.sourceTagZh}`,
                          subtitleEn: `Orb Table · ${c.sourceTagEn}`,
                          ingredients: c.ingredients || [],
                          tradeCosts: c.tradeCosts || [],
                        })
                      }
                    >
                      <div className="spell-card__head">
                        <img src={itemIcon(c.icon)} alt="" width="36" height="36" />
                        <div>
                          <b>{lang === 'zh' ? c.nameZh : c.nameEn}</b>
                          <span className="spell-card__source">{lang === 'zh' ? c.sourceTagZh : c.sourceTagEn}</span>
                        </div>
                      </div>
                      <div className="spell-card__stats">
                        <span>{lang === 'zh' ? `源力 ${c.mana}` : `Mana ${c.mana}`}</span>
                        <span>{lang === 'zh' ? `冷却 ${c.cd}s` : `CD ${c.cd}s`}</span>
                      </div>
                      <p className="spell-card__desc">{lang === 'zh' ? c.descZh : c.descEn}</p>
                      <div className="spell-card__cta">
                        {c.sourceType === 'dream_trade'
                          ? lang === 'zh'
                            ? '点击查看守梦者交易配方 →'
                            : 'View trade recipe →'
                          : lang === 'zh'
                            ? '点击查看法球台仪式摆放 →'
                            : 'View Orb Table ritual →'}
                      </div>
                    </button>
                  ))}
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh'
                    ? `十五位首领专属法晶全图鉴（当前显示 ${matchedBossCrystals} / ${totalBossCrystals} 枚 · 均在法球合成台 60 tick 凝聚）`
                    : `Boss-Exclusive Spell Crystals (${matchedBossCrystals} / ${totalBossCrystals})`}
                </h3>
                <div className="crystal-filters">
                  <input
                    type="search"
                    className="crystal-search"
                    value={bossQuery}
                    onChange={(e) => setBossQuery(e.target.value)}
                    placeholder={
                      lang === 'zh'
                        ? '搜索首领法晶名、技能效果或合成材料（如：凋灵、护盾、光束、冰棱、雷球）…'
                        : 'Search boss crystal name, effect, or material…'
                    }
                  />
                  <div className="filter-pills">
                    <button
                      type="button"
                      className={`filter-pill ${bossGroup === 'all' ? 'is-on' : ''}`}
                      onClick={() => setBossGroup('all')}
                    >
                      {lang === 'zh' ? `全部首领 (${totalBossCrystals})` : `All Bosses (${totalBossCrystals})`}
                    </button>
                    {crystalsData.bossCrystalGroups.map((g) => (
                      <button
                        type="button"
                        key={g.key}
                        className={`filter-pill ${bossGroup === g.key ? 'is-on' : ''}`}
                        style={{ '--st': SCHOOL_BY_ID[g.school]?.color || g.color }}
                        onClick={() => setBossGroup(g.key)}
                      >
                        {lang === 'zh' ? g.bossZh : g.bossEn} ({g.items.length})
                      </button>
                    ))}
                  </div>
                </div>

                {visibleBossGroups.map((g) => {
                  const sc = SCHOOL_BY_ID[g.school]
                  const col = sc?.color || g.color
                  return (
                    <div className="boss-group-block" key={g.key} style={{ '--st': col }}>
                      <div className="boss-group-block__head">
                        <i />
                        <h4>{lang === 'zh' ? g.bossZh : g.bossEn}</h4>
                        <span>
                          {lang === 'zh'
                            ? `${sc?.zh || ''} · ${g.items.length} 枚法晶 · 核心材料：${g.coreMatZh}`
                            : `${sc?.en || ''} · ${g.items.length} crystals`}
                        </span>
                      </div>
                      <div className="spell-grid">
                        {g.items.map((it) => (
                          <button
                            type="button"
                            className="panel spell-card spell-card--button"
                            key={it.id}
                            style={{ '--st': col }}
                            onClick={() =>
                              setRitualInfo({
                                mode: 'orb',
                                zh: it.nameZh,
                                en: it.nameEn,
                                resultIcon: it.icon,
                                mana: it.mana,
                                cooldown: Math.round(it.cd * 20),
                                descZh: it.descZh,
                                descEn: it.descEn,
                                subtitleZh: `法球合成台 · ${g.bossZh}（${sc?.zh || ''}）`,
                                subtitleEn: `Orb Table · ${g.bossEn} (${sc?.en || ''})`,
                                ingredients: it.ingredients || [],
                              })
                            }
                          >
                            <div className="spell-card__head">
                              <img src={itemIcon(it.icon)} alt="" width="36" height="36" />
                              <div>
                                <b>{lang === 'zh' ? it.nameZh : it.nameEn}</b>
                                <span className="spell-card__source">{lang === 'zh' ? sc?.zh : sc?.en}</span>
                              </div>
                            </div>
                            <div className="spell-card__stats">
                              <span>{lang === 'zh' ? `源力 ${it.mana}` : `Mana ${it.mana}`}</span>
                              <span>{lang === 'zh' ? `冷却 ${it.cd}s` : `CD ${it.cd}s`}</span>
                            </div>
                            <p className="spell-card__desc">{lang === 'zh' ? it.descZh : it.descEn}</p>
                            <div className="spell-card__cta">
                              {lang === 'zh' ? '点击查看法球台仪式摆放 →' : 'View Orb Table ritual →'}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </Reveal>
            )}

            {/* ==================== 2.5 全部仪式与祭坛（12 套仪式全收录） ==================== */}
            {tab === 'rituals' && (
              <Reveal>
                <div className="sys-banner panel panel--glow">
                  <img src={itemIcon('lingshu/shenglingqiyuan.png')} alt="" width="56" height="56" />
                  <div>
                    <span className="tier" style={{ '--f': '#f0c259' }}>
                      MYTHWOVEN · ALL 12 RITUAL & ALTAR SYSTEMS
                    </span>
                    <h2 className="display" style={{ margin: '8px 0 8px', fontSize: 'clamp(24px, 3vw, 34px)' }}>
                      {lang === 'zh' ? '全模组 12 套仪式、祭坛与合成工作台总览' : 'Complete Index of All 12 Mod Rituals & Altars'}
                    </h2>
                    <p style={{ color: 'var(--ink-dim)', margin: 0, lineHeight: 1.75 }}>
                      {lang === 'zh'
                        ? '从法球合成台 121 枚法晶、幻梦聚合盆 17 种花之梦核、守梦者交易、七大派系印记合成仪式、灵书祭坛 12 本灵书残卷，到核心水晶合成仪双模式、打孔镶嵌、紫灵金砧板/本末嵌砧、精锻修补、朝圣祭坛 10 种 Boss 召唤、四系念柱 4 轮连战与天启神龛献祭——全部流程与精确配方一次查清。'
                        : 'Every ritual and workstation across Mythwoven & Mythwoven Magic in one place: exact structures, inputs, triggers, durations, and full source-verified recipe tables.'}
                    </p>
                  </div>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '零、多方块祭坛与传送门摆放蓝图（俯视 / 正视实测对齐源码）' : '0. Visual Multi-Block Altar & Portal Blueprints'}
                </h3>
                <AltarBlueprints />

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '一、十二套仪式与祭坛全解析' : 'I. All 12 Ritual & Workstation Systems'}
                </h3>
                <div className="ritual-cards">
                  {ALL_RITUALS.map((r) => (
                    <div className="panel ritual-card" key={r.idx} style={{ '--st': r.color }}>
                      <div className="prog-card__top">
                        <span className="prog-card__idx">{r.idx}</span>
                        <span className="prog-card__tag">{r.tag}</span>
                      </div>
                      <h4>{pick(r.name)}</h4>
                      <dl className="ritual-dl">
                        <div>
                          <dt>{lang === 'zh' ? '祭坛结构' : 'Structure'}</dt>
                          <dd>{pick(r.structure)}</dd>
                        </div>
                        <div>
                          <dt>{lang === 'zh' ? '核心材料' : 'Inputs'}</dt>
                          <dd>{pick(r.inputs)}</dd>
                        </div>
                        <div>
                          <dt>{lang === 'zh' ? '激活方式' : 'Trigger'}</dt>
                          <dd>{pick(r.trigger)}</dd>
                        </div>
                      </dl>
                      <p className="ritual-card__tip">{pick(r.tip)}</p>
                    </div>
                  ))}
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '二、印记合成台仪式 · 七大派系法印配方（每次产出 ×2 · 3 秒）' : 'II. Sigil Altar Ritual · All 7 School Sigils'}
                </h3>
                <p style={{ color: 'var(--ink-dim)', fontSize: 13.5, marginBottom: 14 }}>
                  {lang === 'zh'
                    ? '中心放 1 枚空白印记，周围 8 格内摆放 4 座基座与 2 座注能台，手持满源力瓶右键中心合成台启动。'
                    : 'Center: 1 Blank Sigil. Surround with 4 pedestals + 2 infusers within 8 blocks, then right-click with a Full Source Bottle.'}
                </p>
                <div className="ritual-table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>{lang === 'zh' ? '派系' : 'School'}</th>
                        <th>{lang === 'zh' ? '4 座基座材料' : '4 Pedestals'}</th>
                        <th>{lang === 'zh' ? '2 座注能台灵晶' : '2 Infusers'}</th>
                        <th>{lang === 'zh' ? '仪式产物' : 'Output'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {crystalsData.sigilRecipes.map((sr) => (
                        <tr key={sr.school}>
                          <td>
                            <b style={{ color: sr.color }}>{lang === 'zh' ? sr.schoolZh : sr.schoolEn}</b>
                          </td>
                          <td>{lang === 'zh' ? sr.pedestalZh : sr.pedestalEn}</td>
                          <td>{lang === 'zh' ? sr.infuserZh : sr.infuserEn}</td>
                          <td className="num">{lang === 'zh' ? sr.outputZh : sr.outputEn}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh'
                    ? `三、灵书祭坛仪式 · 全部 ${crystalsData.lingshuAltarRecipes.length} 本灵书残卷配方（6 色基柱 + 4 基座 + 空白灵书残卷 · 3 秒）`
                    : `III. Spirit Tome Altar · All ${crystalsData.lingshuAltarRecipes.length} Spirit Scroll Recipes`}
                </h3>
                <p style={{ color: 'var(--ink-dim)', fontSize: 13.5, marginBottom: 14 }}>
                  {lang === 'zh'
                    ? '祭坛中心放入 1 张「空白灵书残卷」，半径 5 格内恰好摆放 6 座灵晶基柱（齐备 6 色灵晶，消耗 4 点灵晶值）与 4 座灵书基座（按下列任意顺序放 4 件材料），手持满源力瓶右键激活。获得残卷后，在工作台用「8 张同类残卷围着 1 本原版书」即可合成为完整灵书！'
                    : 'Center: 1 Blank Spirit Scroll; within radius 5 place 6 Pillars (all 6 Spirit Crystals, consumes 4 energy) + 4 Pedestals in any order; trigger with Full Source Bottle. Surround 1 Book with 8 scrolls on a Crafting Table to finish the Spirit Tome!'}
                </p>
                <div className="ritual-table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>{lang === 'zh' ? '产物残卷' : 'Output Scroll'}</th>
                        <th className="num">{lang === 'zh' ? '单次产出' : 'Yield'}</th>
                        <th>{lang === 'zh' ? '4 座基座材料（顺序无关）' : '4 Pedestal Materials (Any Order)'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {crystalsData.lingshuAltarRecipes.map((lr) => (
                        <tr key={lr.outputId}>
                          <td>{lang === 'zh' ? lr.outputZh : lr.outputEn}</td>
                          <td className="num">×{lr.outputCount}</td>
                          <td>{(lang === 'zh' ? lr.pedestalsZh : lr.pedestalsEn).join(' + ')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh'
                    ? `四、幻梦聚合盆 · 全部 ${crystalsData.flowerCores.length} 种花之梦核配方（花朵 + 4 幻梦尘 + 满源力瓶 · 4 秒）`
                    : `IV. Dream Convergence Basin · All ${crystalsData.flowerCores.length} Flower Dream Cores`}
                </h3>
                <div className="flower-core-grid">
                  {crystalsData.flowerCores.map((fc) => (
                    <div className="panel flower-core-chip" key={fc.coreId}>
                      <span>{lang === 'zh' ? fc.flowerZh : fc.flowerEn}</span>
                      <em>→</em>
                      <b>{lang === 'zh' ? fc.coreZh : fc.coreEn}</b>
                    </div>
                  ))}
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh'
                    ? `五、守梦者·瑟蕾娅交易清单（共 ${crystalsData.dreamTrades.length} 项）`
                    : `V. Dream Keeper Cereia Trades (${crystalsData.dreamTrades.length} Offers)`}
                </h3>
                <div className="ritual-table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>{lang === 'zh' ? '兑换产物' : 'Reward'}</th>
                        <th>{lang === 'zh' ? '所需材料' : 'Required Cost'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {crystalsData.dreamTrades.map((tr) => (
                        <tr key={tr.index}>
                          <td>
                            {tr.icon && tr.icon.startsWith('fashu/') ? (
                              <img src={itemIcon(tr.icon)} alt="" />
                            ) : null}
                            {lang === 'zh' ? tr.outputZh : tr.outputEn}
                          </td>
                          <td>{lang === 'zh' ? tr.costZh : tr.costEn}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh'
                    ? `六、朝圣 / Boss 祭坛召唤信物对照表（共 ${BOSS_ALTAR_TOKENS.length} 种）`
                    : `VI. Pilgrim / Boss Altar Summoning Tokens (${BOSS_ALTAR_TOKENS.length})`}
                </h3>
                <div className="ritual-table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>{lang === 'zh' ? '召唤信物' : 'Summon Token'}</th>
                        <th>{lang === 'zh' ? '召唤首领' : 'Summoned Boss'}</th>
                        <th>{lang === 'zh' ? '说明' : 'Notes'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {BOSS_ALTAR_TOKENS.map((tk) => (
                        <tr key={tk.bossId}>
                          <td>{lang === 'zh' ? tk.tokenZh : tk.tokenEn}</td>
                          <td>
                            <Link to={`/bestiary?id=${tk.bossId}`} style={{ color: 'var(--gold-bright)', textDecoration: 'underline' }}>
                              {lang === 'zh' ? tk.bossZh : tk.bossEn} →
                            </Link>
                          </td>
                          <td>{lang === 'zh' ? tk.noteZh : tk.noteEn}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            )}

            {/* ==================== 3. 70 种装备核晶与打孔镶嵌 ==================== */}
            {tab === 'crystals' && (
              <Reveal>
                <div className="rings-layout" style={{ marginBottom: 28 }}>
                  <div>
                    <h3 className="sys-subhead" style={{ marginTop: 0 }}>
                      {lang === 'zh' ? '装备核晶 & 原创法术打孔镶嵌' : 'Equipment Core Crystals & Spell Socketing'}
                    </h3>
                    <p style={{ color: 'var(--ink-dim)', fontSize: 14, lineHeight: 1.8, marginBottom: 16 }}>
                      {lang === 'zh'
                        ? '使用「打孔机」（主手凿子 + 副手武器/工具/护甲）或在「核晶镶嵌台」为装备开孔（单件最多 3 孔），即可自由混嵌七大属系 70 种装备核晶或 AetherScript 原创法术印记，并支持随时无损拆卸！全身 4 件护甲 + 主副手 6 槽自动统计同属系数量，触发 3 枚 / 6 枚共鸣加成。'
                        : 'Unlock up to 3 sockets per weapon, tool, or armor piece via the Drilling Machine or Core Crystal Table. Mix and match 70 Core Crystals or custom AetherScript Spell Sigils with lossless extraction and 3/6-piece school resonance!'}
                    </p>
                    <div className="socket-triggers">
                      {SOCKET_RULES.triggers.map((tr, i) => (
                        <div className="panel socket-trigger" key={i}>
                          <b>{pick(tr.part)}</b>
                          <p>{pick(tr.desc)}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <aside className="aside-note">
                    <h4>{lang === 'zh' ? '核晶阶位与孔位上限' : 'Crystal Tiers & Socket Caps'}</h4>
                    <ul>
                      {SOCKET_RULES.tiers.map((tr) => (
                        <li key={tr.tier}>
                          <span style={{ color: tr.color }}>{pick(tr.label)}</span>
                          <b>{tr.scale}</b>
                        </li>
                      ))}
                    </ul>
                    <h4 style={{ marginTop: 18 }}>{lang === 'zh' ? '单件装备最大孔数' : 'Max Sockets per Piece'}</h4>
                    <ul>
                      {SOCKET_RULES.maxSockets.map((ms, i) => (
                        <li key={i}>
                          <span>{pick(ms.label)}</span>
                          <b>{ms.slots} {lang === 'zh' ? '孔' : 'slots'}</b>
                        </li>
                      ))}
                    </ul>
                  </aside>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh'
                    ? `七大属系 × 10 种装备核晶全图鉴（当前显示 ${filteredCrystals.length} / 70）`
                    : `70 Equipment Core Crystals (${filteredCrystals.length} / 70)`}
                </h3>

                <div className="crystal-filters">
                  <input
                    type="search"
                    className="crystal-search"
                    value={crystalQuery}
                    onChange={(e) => setCrystalQuery(e.target.value)}
                    placeholder={lang === 'zh' ? '搜索核晶名或效果（如：吸血、闪避、冷却、穿透、免死）…' : 'Search crystal name or effect…'}
                  />
                  <div className="filter-pills">
                    <button
                      type="button"
                      className={`filter-pill ${crystalSchool === 'all' ? 'is-on' : ''}`}
                      onClick={() => setCrystalSchool('all')}
                    >
                      {lang === 'zh' ? '全部属系 (70)' : 'All Schools (70)'}
                    </button>
                    {SPELL_SCHOOLS.map((sc) => (
                      <button
                        type="button"
                        key={sc.id}
                        className={`filter-pill ${crystalSchool === sc.id ? 'is-on' : ''}`}
                        style={{ '--st': sc.color }}
                        onClick={() => setCrystalSchool(sc.id)}
                      >
                        {lang === 'zh' ? sc.zh : sc.en} (10)
                      </button>
                    ))}
                  </div>
                  <div className="filter-pills">
                    {[
                      { id: 'all', zh: '全部部位', en: 'All Slots' },
                      { id: 'weapon', zh: '武器 (21)', en: 'Weapon (21)' },
                      { id: 'armor', zh: '防具 (21)', en: 'Armor (21)' },
                      { id: 'universal', zh: '通用 (14)', en: 'Universal (14)' },
                      { id: 'core', zh: '核心·单件限1 (14)', en: 'Core · Max 1 (14)' },
                    ].map((sl) => (
                      <button
                        type="button"
                        key={sl.id}
                        className={`filter-pill ${crystalSlot === sl.id ? 'is-on' : ''}`}
                        onClick={() => setCrystalSlot(sl.id)}
                      >
                        {lang === 'zh' ? sl.zh : sl.en}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="crystal-grid">
                  {filteredCrystals.map((c) => {
                    const sc = SCHOOL_BY_ID[c.school]
                    const sl = SLOT_LABELS[c.slot]
                    return (
                      <button
                        type="button"
                        className="panel crystal-card crystal-card--button"
                        key={c.id}
                        style={{ '--st': sc?.color || 'var(--gold)' }}
                        onClick={() => setCoreCrystalInfo(c)}
                      >
                        <div className="crystal-card__head">
                          {c.icon ? <img src={itemIcon(c.icon)} alt="" width="32" height="32" /> : null}
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div className="crystal-card__top">
                              <span className="crystal-card__school">{lang === 'zh' ? sc?.zh : sc?.en}</span>
                              <span className="tier" style={{ '--f': sl?.color || 'var(--gold)' }}>
                                {lang === 'zh' ? sl?.zh : sl?.en}
                              </span>
                            </div>
                            <b>{lang === 'zh' ? c.zh : c.en}</b>
                          </div>
                        </div>
                        <p>{c.descZh}</p>
                        <span className="crystal-card__cta">
                          {lang === 'zh' ? '点击查看合成仪双模式 →' : 'View synthesizer modes →'}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '戒环打孔凿子与本末嵌砧（属性掠夺）' : 'Ring Chisels & Origin Inlay Anvil'}
                </h3>
                <div className="rings-layout">
                  <div>
                    <table className="table">
                      <thead>
                        <tr>
                          <th>{lang === 'zh' ? '凿子' : 'Chisel'}</th>
                          <th className="num">{lang === 'zh' ? '成功率' : 'Success'}</th>
                          <th>{lang === 'zh' ? '耐久' : 'Durability'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {CHISELS.map((c) => (
                          <tr key={c.en} className="is-clickable" onClick={() => openItem(c)}>
                            <td>
                              <img src={itemIcon(c.icon)} alt="" />
                              {lang === 'zh' ? c.zh : c.en}
                            </td>
                            <td className="num">{c.rate}%</td>
                            <td>{c.dur}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p style={{ marginTop: 14, color: 'var(--muted)', fontSize: 12.5 }}>
                      {lang === 'zh'
                        ? '戒环打孔失败后会被锁定；木戒环与石戒环初始即为满孔。装备（武器/工具/护甲）则可在核晶镶嵌台安全开孔与无损拆卸。'
                        : 'A failed drill locks a ring permanently (wood/stone start full). Weapons, tools, and armor support safe socketing & lossless removal.'}
                    </p>
                  </div>
                  <aside className="aside-note">
                    <h4>{lang === 'zh' ? '本末嵌砧 · 戒环镶嵌流程' : 'Origin Inlay Anvil'}</h4>
                    <ul>
                      {SOCKET_STEPS.map((s, i) => (
                        <li key={i} style={{ display: 'block', lineHeight: 1.85 }}>
                          <b style={{ marginRight: 8 }}>{String(i + 1).padStart(2, '0')}</b>
                          <span style={{ color: 'var(--ink-dim)' }}>{pick(s)}</span>
                        </li>
                      ))}
                    </ul>
                  </aside>
                </div>
              </Reveal>
            )}

            {/* ==================== 4. 前期矿脉与特色神装 ==================== */}
            {tab === 'gear' && (
              <Reveal>
                <h3 className="sys-subhead" style={{ marginTop: 0 }}>
                  {lang === 'zh' ? '五档本末权能浸染矿脉与装备（原版同档 +2 · 无损镀层升级）' : 'Five BenMo-Infused Ore Tiers (+2 Stats & Lossless Coating)'}
                </h3>
                <p style={{ color: 'var(--ink-dim)', fontSize: 14, lineHeight: 1.75, marginBottom: 18 }}>
                  {lang === 'zh'
                    ? '主世界与下界矿洞自然生成微光紫金矿脉，烧炼后除直接合成全套武器/工具/护甲外，还支持用「原版对应装备 + 2 枚浸染锭/钻石」无损镀层升级，保留原有附魔与耐久！'
                    : 'Shimmering violet-gold veins spawn across the Overworld and Nether. Craft full sets directly or coat vanilla gear with 2 infused ingots/diamonds without losing enchantments!'}
                </p>
                <table className="table">
                  <thead>
                    <tr>
                      <th>{lang === 'zh' ? '矿脉档位' : 'Ore Tier'}</th>
                      <th>{lang === 'zh' ? '分布与镐级' : 'Depth & Pickaxe'}</th>
                      <th>{lang === 'zh' ? '武器特效' : 'Weapon'}</th>
                      <th>{lang === 'zh' ? '护甲与套装特效' : 'Armor & Set Bonus'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {INFUSED_ORES.map((o) => (
                      <tr key={o.en}>
                        <td>
                          <b style={{ color: o.color }}>{lang === 'zh' ? o.zh : o.en}</b>
                        </td>
                        <td>{pick(o.depth)}</td>
                        <td>{pick(o.sword)}</td>
                        <td>
                          <div>{pick(o.armor)}</div>
                          <div style={{ color: 'var(--gold)', fontSize: 12.5, marginTop: 2 }}>{pick(o.bonus)}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="aside-note" style={{ marginTop: 28 }}>
                  <h4>{lang === 'zh' ? '朝圣者圣剑 · 亡魂值与骷髅傀儡骑兵体系' : 'Pilgrim Holy Sword · Soul Meter & Skeletal Golem Cavalry'}</h4>
                  <p style={{ lineHeight: 1.8 }}>
                    {lang === 'zh'
                      ? '由朝圣锻造模板升级而成（攻击力 8.5 / 耐久 1000）：击杀中立或敌对生物时召唤存活 20 秒的「朝圣骷髅仆从」（目标生命 > 80 时仆从升级附魔装备并 50% 骑乘骷髅马），同时累计「亡魂值」（上限 10 点）。满 10 点右键消耗，立即召唤 80 HP「骷髅傀儡仆从」（铁傀儡骸骨魂火形态）+ 背乘全套钻石甲、手持力量 III 冲击 II 附魔弓的「骷髅弓箭手仆从」协同作战！'
                      : 'Upgraded via the Pilgrim Smithing Template (8.5 ATK / 1000 dur): kills summon 20s Pilgrim Skeleton minions (armored + 50% skeleton horse if target >80 HP) and charge up to 10 Soul Points. Right-click at 10 Souls to summon an 80 HP Skeletal Golem ridden by a full-diamond Power III Punch II Skeleton Archer!'}
                  </p>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '上界八大首领专属终局神装（破界挽歌在上界禁锢时的核心战力）' : 'Upper Realm Eight Boss Endgame Sets'}
                </h3>
                <div className="boss-crystals-grid">
                  {UPPER_BOSS_SETS.map((bs) => (
                    <Link to={`/bestiary?id=${bs.id}`} className="panel boss-crystal-card is-clickable" key={bs.id} style={{ '--st': '#f0c259' }}>
                      <header>
                        <b>{pick(bs.gear)}</b>
                        <span>{pick(bs.boss)} →</span>
                      </header>
                      <p style={{ margin: 0, color: 'var(--ink-dim)', fontSize: 13, lineHeight: 1.7 }}>
                        {pick(bs.effect)}
                      </p>
                    </Link>
                  ))}
                </div>
              </Reveal>
            )}

            {/* ==================== 5. 戒环与修补 ==================== */}
            {tab === 'rings' && (
              <Reveal>
                <div className="rings-layout">
                  <div>
                    <table className="table">
                      <thead>
                        <tr>
                          <th>{lang === 'zh' ? '戒环' : 'Ring'}</th>
                          <th className="num">{lang === 'zh' ? '法力' : 'Mana'}</th>
                          <th>{lang === 'zh' ? '孔位' : 'Sockets'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {RINGS.map((r) => (
                          <tr key={r.en} className="is-clickable" onClick={() => openItem(r)}>
                            <td>
                              <img src={itemIcon(r.icon)} alt="" />
                              {lang === 'zh' ? r.zh : r.en}
                            </td>
                            <td className="num">{r.mana}</td>
                            <td>{r.sockets}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <aside className="aside-note">
                    <h4>{lang === 'zh' ? '戒环与源力要点' : 'Ring & Source Notes'}</h4>
                    <ul>
                      <li><span>{lang === 'zh' ? '法力回复' : 'Mana regen'}</span><b>1 /s</b></li>
                      <li><span>{lang === 'zh' ? '满源力瓶回复' : 'Source Bottle'}</span><b>+50</b></li>
                      <li><span>{lang === 'zh' ? '佩戴 / 环槽' : 'Equip / Slot UI'}</span><b>I / X</b></li>
                      <li><span>{lang === 'zh' ? '切换 / 施放' : 'Switch / Cast'}</span><b>C / V</b></li>
                    </ul>
                    <p style={{ marginTop: 14 }}>
                      {lang === 'zh'
                        ? '每个戒环拥有独立源力池。副手拿空玻璃瓶击杀生物可积攒源力瓶（原版 +1 / 模组 +2，满 4 点）。'
                        : 'Each ring holds an independent mana pool. Hold glass bottles in offhand while killing mobs to fill Source Bottles (+1 vanilla / +2 mod, full at 4).'}
                    </p>
                  </aside>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '精锻台与装钉台 · 七档装备修补板' : 'Fine Forge & Repair Table · 7 Repair Plates'}
                </h3>
                <div className="rings-layout">
                  <div>
                    <table className="table">
                      <thead>
                        <tr>
                          <th>{lang === 'zh' ? '修补板' : 'Plate'}</th>
                          <th className="num">{lang === 'zh' ? '恢复耐久' : 'Restored'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {PLATES.map((p) => (
                          <tr key={p.en} className="is-clickable" onClick={() => openItem(p)}>
                            <td>
                              <img src={itemIcon(p.icon)} alt="" />
                              {lang === 'zh' ? p.zh : p.en}
                            </td>
                            <td className="num">{p.pct}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <aside className="aside-note">
                    <h4>{lang === 'zh' ? '精锻台 → 装钉台修补流程' : 'Forge → Repair Flow'}</h4>
                    <ul>
                      {REPAIR_STEPS.map((s, i) => (
                        <li key={i} style={{ display: 'block', lineHeight: 1.85 }}>
                          <b style={{ marginRight: 8 }}>{String(i + 1).padStart(2, '0')}</b>
                          <span style={{ color: 'var(--ink-dim)' }}>{pick(s)}</span>
                        </li>
                      ))}
                    </ul>
                  </aside>
                </div>
              </Reveal>
            )}

            {/* ==================== 6. 十二徽记 ==================== */}
            {tab === 'insignia' && (
              <Reveal>
                <div className="sigil-grid">
                  {REVERSALS.map((r) => (
                    <div className="sigil-card is-clickable" key={r.num} onClick={() => openItem({ ...r, id: r.itemId })}>
                      <img src={itemIcon(r.icon)} alt="" />
                      <div>
                        <b>{lang === 'zh' ? r.zh : r.en}</b>
                        <span>{pick(r.effect)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="badge-recipes">
                  <h3 className="badge-recipes__title">
                    {lang === 'zh' ? '十二徽记配方' : 'The Twelve Badge Recipes'}
                  </h3>
                  <div className="badge-recipes__grid">
                    {REVERSALS.map((r) => {
                      const rec = ITEMS[r.itemId]?.recipes?.[0]
                      return (
                        <button
                          type="button"
                          className="badge-recipe"
                          key={r.num}
                          onClick={() => openItem({ ...r, id: r.itemId })}
                        >
                          <header>
                            <span className="badge-recipe__num">{r.num}</span>
                            <b>{lang === 'zh' ? r.zh : r.en}</b>
                          </header>
                          {rec ? (
                            <div className="badge-recipe__grid">
                              {(rec.grid || []).map((row, y) =>
                                [0, 1, 2].map((x) => (
                                  <div className="badge-recipe__cell" key={`${y}-${x}`}>
                                    {row[x]?.icon ? (
                                      <img src={itemIcon(row[x].icon)} alt={row[x].zh} title={row[x].zh} />
                                    ) : null}
                                  </div>
                                )),
                              )}
                            </div>
                          ) : null}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="aside-note" style={{ marginTop: 22 }}>
                  <h4>{lang === 'zh' ? '技能书' : 'Skill Books'}</h4>
                  <p>{pick(SKILLBOOK.desc)}</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
                    {SKILLBOOK.stats.map((s) => (
                      <span key={s.en} className="pill">
                        {pick(s)}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {/* ==================== 7. 十二灵书 ==================== */}
            {tab === 'lingshu' && (
              <Reveal>
                <div className="aside-note" style={{ marginBottom: 24 }}>
                  <h4>
                    <img
                      src={itemIcon('lingshu/shenglingqiyuan.png')}
                      alt=""
                      width="24"
                      height="24"
                      style={{ imageRendering: 'pixelated', verticalAlign: '-6px', marginRight: 10 }}
                    />
                    {lang === 'zh' ? '生灵·起源 · 十二灵书共生体系' : 'Origin of Living Beings · Twelve Spirit Tomes'}
                  </h4>
                  <p>
                    {lang === 'zh'
                      ? '用 8 种树苗围住起源徽记合成「生灵·起源」（不消耗中心徽记）。佩戴后拥有 12 个灵书槽，放入后永久绑定；集齐全部十二灵书可替代十二徽记进入混沌残界与飞升幻界，并解锁「万灵归宗」等 14 项专属成就。'
                      : 'Surround the Origin Insignia with 8 sapling types to craft Origin of Living Beings without consuming the insignia. Socket all 12 Spirit Tomes to gain passive/active powers, unlock Chaos Remnant entry, and complete 14 dedicated advancements.'}
                  </p>
                </div>
                <div className="sigil-grid">
                  {LINGSHU.map((ls) => (
                    <div className="sigil-card is-clickable" key={ls.id} onClick={() => openItem(ls)}>
                      <img src={itemIcon(ls.icon)} alt="" />
                      <div>
                        <b>
                          <span style={{ color: 'var(--gold)', marginRight: 6 }}>{ls.num}</span>
                          {lang === 'zh' ? ls.zh : ls.en}
                        </b>
                        <span>
                          {lang === 'zh' ? '被动：' : 'Passive: '}
                          {pick(ls.passive)}
                        </span>
                        <span style={{ display: 'block', marginTop: 4, color: 'var(--gold)' }}>
                          {lang === 'zh' ? '主动：' : 'Active: '}
                          {pick(ls.active)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? '生灵·起源 合成配方 & 灵书祭坛摆放蓝图' : 'Origin of Living Beings Recipe & Spirit Altar Layout'}
                </h3>
                <div className="lingshu-setup-split">
                  {(() => {
                    const originRec = ITEMS.sheng_ling_qi_yuan_sigil_of_origin?.recipes?.[0]
                    return (
                      <button
                        type="button"
                        className="panel badge-recipe"
                        style={{ textAlign: 'left', padding: 18 }}
                        onClick={() =>
                          openItem({
                            id: 'sheng_ling_qi_yuan_sigil_of_origin',
                            icon: 'lingshu/shenglingqiyuan.png',
                            zh: '生灵·起源',
                            en: 'Origin of Living Beings',
                          })
                        }
                      >
                        <header>
                          <span className="badge-recipe__num">START</span>
                          <b>{lang === 'zh' ? '生灵·起源（8 种树苗围起源徽记）' : 'Origin of Living Beings (8 Saplings + Insignia)'}</b>
                        </header>
                        {originRec?.grid ? (
                          <div className="badge-recipe__grid">
                            {originRec.grid.map((row, y) =>
                              [0, 1, 2].map((x) => (
                                <div className="badge-recipe__cell" key={`${y}-${x}`}>
                                  {row[x]?.icon ? (
                                    <img src={itemIcon(row[x].icon)} alt={row[x].zh} title={row[x].zh} />
                                  ) : null}
                                </div>
                              )),
                            )}
                          </div>
                        ) : null}
                        <p style={{ margin: '10px 0 0', fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
                          {lang === 'zh'
                            ? '中心起源徽记不会被消耗；点击查看完整材料明细。'
                            : 'Center Origin Insignia is not consumed; click for material details.'}
                        </p>
                      </button>
                    )
                  })()}
                  <AltarBlueprints onlyId="lingshu" />
                </div>

                <div className="badge-recipes">
                  <h3 className="badge-recipes__title">
                    {lang === 'zh'
                      ? '十二灵书完整两步合成图鉴（步骤① 灵书祭坛凝聚残卷 → 步骤② 8 残卷 + 1 书合成灵书）'
                      : 'All 12 Spirit Tomes · 2-Step Crafting Recipes'}
                  </h3>
                  <div className="lingshu-chain-grid">
                    {LINGSHU.map((ls) => {
                      const rec = ITEMS[ls.id]?.recipes?.[0]
                      const scrollId = rec?.ings?.find((x) => x.id && x.id.includes('scroll'))?.id
                      const altarRec = crystalsData.lingshuAltarRecipes.find((r) => r.outputId === scrollId)
                      return (
                        <button
                          type="button"
                          className="panel lingshu-chain-card"
                          key={ls.id}
                          onClick={() => openItem(ls)}
                        >
                          <header>
                            <img src={itemIcon(ls.icon)} alt="" width="28" height="28" />
                            <div>
                              <span className="badge-recipe__num">{ls.num}</span>
                              <b>{lang === 'zh' ? ls.zh : ls.en}</b>
                            </div>
                          </header>
                          <div className="lingshu-chain-card__body">
                            {rec?.grid ? (
                              <div className="badge-recipe__grid">
                                {rec.grid.map((row, y) =>
                                  [0, 1, 2].map((x) => (
                                    <div className="badge-recipe__cell" key={`${y}-${x}`}>
                                      {row[x]?.icon ? (
                                        <img src={itemIcon(row[x].icon)} alt={row[x].zh} title={row[x].zh} />
                                      ) : null}
                                    </div>
                                  )),
                                )}
                              </div>
                            ) : null}
                            <div className="lingshu-chain-card__steps">
                              <div>
                                <em>{lang === 'zh' ? '① 灵书祭坛（3秒）：' : '1. Spirit Altar (3s): '}</em>
                                <span>
                                  {altarRec
                                    ? `${(lang === 'zh' ? altarRec.pedestalsZh : altarRec.pedestalsEn).join(' + ')} → ${lang === 'zh' ? altarRec.outputZh : altarRec.outputEn} ×${altarRec.outputCount}`
                                    : lang === 'zh'
                                      ? '空白灵书残卷 + 4 对应基座材料'
                                      : 'Blank Scroll + 4 pedestal items'}
                                </span>
                              </div>
                              <div>
                                <em>{lang === 'zh' ? '② 工作台合成：' : '2. Crafting Table: '}</em>
                                <span>
                                  {lang === 'zh'
                                    ? `8× ${altarRec?.outputZh || '对应残卷'} + 1× 原版书 → ${ls.zh}`
                                    : `8× ${altarRec?.outputEn || 'Scroll'} + 1× Book → ${ls.en}`}
                                </span>
                              </div>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </Reveal>
            )}

            {/* ==================== 8. 状态效果与饰品 ==================== */}
            {tab === 'effects' && (
              <Reveal>
                <h3 className="sys-subhead" style={{ marginTop: 0 }}>
                  {lang === 'zh' ? '专属状态效果' : 'Custom Status Effects'}
                </h3>
                <table className="table">
                  <thead>
                    <tr>
                      <th>{lang === 'zh' ? '效果' : 'Effect'}</th>
                      <th>{lang === 'zh' ? '类型' : 'Type'}</th>
                      <th>{lang === 'zh' ? '说明' : 'Description'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EFFECTS.map((e) => (
                      <tr key={e.en}>
                        <td>{lang === 'zh' ? e.zh : e.en}</td>
                        <td>
                          <span className="tier" style={{ '--f': e.type === 'good' ? '#58cb8f' : '#e04853' }}>
                            {e.type === 'good' ? (lang === 'zh' ? '增益' : 'Boon') : lang === 'zh' ? '减益' : 'Hex'}
                          </span>
                        </td>
                        <td>{pick(e.desc)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? `Curios 九大专属饰品槽位归类（共 ${CURIOS_SLOTS.length} 类）` : `All ${CURIOS_SLOTS.length} Curios Equipment Slots`}
                </h3>
                <div className="ritual-table-wrap" style={{ marginBottom: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>{lang === 'zh' ? '槽位名称' : 'Slot Name'}</th>
                        <th>{lang === 'zh' ? '槽位 ID' : 'Slot ID'}</th>
                        <th>{lang === 'zh' ? '可佩戴专属物品' : 'Compatible Items'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CURIOS_SLOTS.map((cs) => (
                        <tr key={cs.slot}>
                          <td>{lang === 'zh' ? cs.zh : cs.en}</td>
                          <td><code className="mono">{cs.slot}</code></td>
                          <td>{cs.itemsZh}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 className="sys-subhead">
                  {lang === 'zh' ? 'Curios 饰品与高阶圣物（点击查看配方或来源）' : 'Curios Trinkets & Relics'}
                </h3>
                <div className="sigil-grid">
                  {TRINKETS.map((tr) => (
                    <div className="sigil-card is-clickable" key={tr.en} onClick={() => openItem(tr)}>
                      <img src={itemIcon(tr.icon)} alt="" />
                      <div>
                        <b>{lang === 'zh' ? tr.zh : tr.en}</b>
                        <span>{pick(tr.effect)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {/* ==================== 8.5 57 项完整成就图鉴 ==================== */}
            {tab === 'advancements' && (
              <Reveal>
                <div className="sys-banner panel panel--glow">
                  <img src={itemIcon('apocalypse_process_bell.png')} alt="" width="56" height="56" />
                  <div>
                    <span className="tier" style={{ '--f': '#f0c259' }}>
                      ADVANCEMENTS · {worldExtraData.advancements.length} TOTAL
                    </span>
                    <h2 className="display" style={{ margin: '8px 0 8px', fontSize: 'clamp(24px, 3vw, 34px)' }}>
                      {lang === 'zh' ? '五十七项完整成就体系全图鉴' : 'Complete 57-Advancement Encyclopedia'}
                    </h2>
                    <p style={{ color: 'var(--ink-dim)', margin: 0, lineHeight: 1.75 }}>
                      {lang === 'zh'
                        ? '双端同步全部 57 项游戏内成就（支持中/英/日/俄四语），完整覆盖十二忆痕逆反、生灵·起源与十二灵书、五大维度、秩序崩塌与天启神龛、关键首领、五使徒、神印总章与破界挽歌终局闭环。'
                        : 'All 57 synchronized advancements across both Forge & NeoForge, covering both story routes, 12 Spirit Tomes, 5 dimensions, world events, bosses, and the endgame closure.'}
                    </p>
                  </div>
                </div>

                <div className="crystal-filters" style={{ marginTop: 22 }}>
                  <input
                    type="search"
                    className="crystal-search"
                    value={advQuery}
                    onChange={(e) => setAdvQuery(e.target.value)}
                    placeholder={lang === 'zh' ? '搜索成就名称或解锁条件（如：灵书、徽记、本末、神龛、白珑）…' : 'Search advancement title or condition…'}
                  />
                  <div className="filter-pills">
                    {[
                      { id: 'all', zh: `全部成就 (${worldExtraData.advancements.length})`, en: `All (${worldExtraData.advancements.length})` },
                      { id: 'story', zh: '主线与成长', en: 'Story & Growth' },
                      { id: 'insignia', zh: '十二徽记', en: '12 Insignias' },
                      { id: 'lingshu', zh: '生灵与十二灵书', en: '12 Spirit Tomes' },
                      { id: 'dimensions', zh: '五大维度', en: 'Dimensions' },
                      { id: 'bosses', zh: '首领与事件', en: 'Bosses & Events' },
                      { id: 'endgame', zh: '终局与神兵', en: 'Endgame' },
                    ].map((f) => (
                      <button
                        type="button"
                        key={f.id}
                        className={`filter-pill ${advCategory === f.id ? 'is-on' : ''}`}
                        onClick={() => setAdvCategory(f.id)}
                      >
                        {lang === 'zh' ? f.zh : f.en}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="adv-grid">
                  {filteredAdvancements.map((a) => {
                    const eggAv = EGG_TO_AVATAR[a.iconItem] ? avatarUrl(EGG_TO_AVATAR[a.iconItem]) : ''
                    const imgSrc = a.icon ? itemIcon(a.icon) : eggAv
                    const frameColor = a.frame === 'challenge' ? '#d676ff' : a.frame === 'goal' ? '#f0c259' : '#8cd8ff'
                    const frameZh = a.frame === 'challenge' ? '史诗挑战' : a.frame === 'goal' ? '进阶目标' : '主线任务'
                    return (
                      <div className="panel adv-card" key={a.id} style={{ '--st': frameColor }}>
                        <div className="adv-card__icon">
                          {imgSrc ? <img src={imgSrc} alt="" width="34" height="34" /> : <span>✦</span>}
                        </div>
                        <div className="adv-card__body">
                          <div className="adv-card__top">
                            <b>{lang === 'zh' ? a.titleZh : a.titleEn}</b>
                            <span className="tier" style={{ '--f': frameColor }}>{frameZh}</span>
                          </div>
                          <p>{lang === 'zh' ? a.descZh : a.descEn}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </Reveal>
            )}

            {/* ==================== 9-11. 物品 / 方块 / 配方总库 ==================== */}
            {(tab === 'items' || tab === 'blocks' || tab === 'recipes') && (
              <Reveal>
                <CatalogBrowser mode={tab} />
              </Reveal>
            )}
          </div>
        </div>
      </section>
      <ItemModal data={itemInfo} onClose={() => setItemInfo(null)} />
      <RitualModal ritual={ritualInfo} onClose={() => setRitualInfo(null)} />
      <CoreCrystalModal crystal={coreCrystalInfo} onClose={() => setCoreCrystalInfo(null)} />
    </>
  )
}
