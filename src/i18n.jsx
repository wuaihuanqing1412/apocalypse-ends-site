import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const DICT = {
  'nav.home': { zh: '首页', en: 'Home' },
  'nav.guide': { zh: '流程攻略', en: 'Walkthrough' },
  'nav.world': { zh: '世界', en: 'World' },
  'nav.bestiary': { zh: '生物图鉴', en: 'Bestiary' },
  'nav.systems': { zh: '体系与玩法', en: 'Systems' },
  'nav.workshop': { zh: '法术工坊', en: 'Workshop' },
  'footer.lab': { zh: '实验室', en: 'Lab' },
  'nav.about': { zh: '关于', en: 'About' },
  'nav.download': { zh: '下载', en: 'Download' },

  'common.more': { zh: '了解更多', en: 'Learn more' },
  'common.viewAll': { zh: '查看全部', en: 'View all' },
  'common.enter': { zh: '进入图鉴', en: 'Enter bestiary' },
  'common.back': { zh: '返回', en: 'Back' },
  'common.close': { zh: '关闭', en: 'Close' },
  'common.prev': { zh: '上一只', en: 'Previous' },
  'common.next': { zh: '下一只', en: 'Next' },
  'common.search': { zh: '搜索名称 / 英文名 / 实体 ID', en: 'Search name / latin / entity id' },
  'common.all': { zh: '全部', en: 'All' },
  'common.chapter': { zh: '章节', en: 'Chapter' },
  'common.record': { zh: '档案', en: 'Record' },
  'common.source': { zh: '资料来源：模组源码与官方介绍', en: 'Sources: mod source & official description' },
  'common.top': { zh: '回到顶部', en: 'Back to top' },

  'tier.final': { zh: '终焉级', en: 'Final' },
  'tier.boss': { zh: '首领', en: 'Boss' },
  'tier.apostle': { zh: '使徒', en: 'Apostle' },
  'tier.elite': { zh: '精英', en: 'Elite' },
  'tier.mob': { zh: '普通', en: 'Common' },

  'detail.hp': { zh: '生命值', en: 'Health' },
  'detail.armor': { zh: '护甲', en: 'Armor' },
  'detail.tier': { zh: '威胁等级', en: 'Threat' },
  'detail.faction': { zh: '阵营', en: 'Faction' },
  'detail.abilities': { zh: '战斗能力', en: 'Abilities' },
  'detail.phases': { zh: '阶段', en: 'Phases' },
  'detail.drops': { zh: '掉落', en: 'Drops' },
  'detail.lore': { zh: '档案记录', en: 'Archive' },
  'detail.notes': { zh: '备注', en: 'Notes' },
  'detail.id': { zh: '实体 ID', en: 'Entity ID' },

  'bestiary.title': { zh: '生物图鉴', en: 'Bestiary' },
  'bestiary.eyebrow': { zh: '编年史 · 第三卷', en: 'Chronicle · Volume III' },
  'bestiary.lead': {
    zh: '从终焉教徒到本末起源，从守梦者瑟蕾娅到月冕守龙白珑，这里收录了散落在五大维度中的生物档案。按阵营筛选，或直接搜索名字。带 3D 标记的条目可以拖动旋转、滚轮缩放查看模型。数值取自最新模组源码，剧情取自游戏内《终焉之语》手册。',
    en: 'From Finality Cultists to BenMo Origin, and from Dream Keeper Cereia to Lunar Dragon Bailong — every creature recorded across the five dimensions. Entries marked 3D can be rotated and zoomed.',
  },
  'bestiary.3d': { zh: '含 3D 模型', en: '3D models' },
  'bestiary.count': { zh: '收录', en: 'Records' },
  'bestiary.empty': { zh: '没有匹配的生物，试试其他关键词。', en: 'No creature matches. Try another keyword.' },
  'bestiary.tier': { zh: '威胁等级', en: 'Threat' },

  'systems.title': { zh: '体系与玩法百科', en: 'Systems & Gameplay' },
  'systems.eyebrow': { zh: '编年史 · 第四卷', en: 'Chronicle · Volume IV' },
  'systems.lead': {
    zh: '完整涵盖《神话编织者》及内嵌法术核心的每一套深度玩法：AetherScript v4.0 魔法编程工作室、130 枚常规/守梦者/首领法晶与法杖轮盘、全模组 12 套仪式与祭坛配方、7 大属系 70 种装备核晶与法术打孔镶嵌、五档本末浸染矿脉与上界神装、戒环、十二徽记与十二灵书。',
    en: 'The complete encyclopedia of Mythwoven and Mythwoven Magic: AetherScript v4.0 spell programming studio, all 130 standard/dream/boss spell crystals, all 12 mod ritual systems & altar recipes, 70 Core Crystals & socketing, 5 infused ore tiers, rings, 12 badges, and 12 Spirit Tomes.',
  },

  'world.title': { zh: '世界', en: 'The World' },
  'world.eyebrow': { zh: '编年史 · 第二卷', en: 'Chronicle · Volume II' },
  'world.lead': {
    zh: '双主线自由开局：既可佩戴起源徽记承受并逆反十二忆痕之咒，亦可锻造「生灵·起源」集齐十二灵书与万灵共生。两条道路最终都将汇入混沌残界与飞升幻界，在终焉侵蚀与秩序崩塌之中直面本末起源。',
    en: 'Choose your opening path: endure and reverse the Twelve Traces of Memory, or forge Origin of Living Beings and gather all twelve Spirit Tomes. Both paths converge into the Chaos Remnant and Ascension Illusory Realms amid Finality Erosion and Order Collapse.',
  },

  'curse.title': { zh: '十二忆痕之咒', en: 'The Twelve Traces of Memory' },
  'curse.lead': {
    zh: '佩戴「烬灭神光·起源徽记」的那一刻，十二道永久诅咒同时落下。收集十二枚子徽记嵌入徽记，即可逆反诅咒 —— 但踏入残界，一切会被重新压制。',
    en: 'The moment you equip the Emberlight · Origin Insignia, twelve permanent curses fall at once. Socket the twelve sub-insignias to reverse them — but the Remnant Realm will suppress everything again.',
  },
  'curse.tab.curse': { zh: '诅咒', en: 'Curse' },
  'curse.tab.reverse': { zh: '逆反', en: 'Reversal' },
  'curse.reversedNote': {
    zh: '逆反后：诅咒被抵消，并获得对应增益。十二枚子徽记全部装备才生效。',
    en: 'Reversed: each curse is negated and replaced by a boon. All twelve sub-insignias must be equipped.',
  },
  'curse.note': {
    zh: '诅咒无法取下徽记来规避；子徽记全部装备前死亡会导致进度清零。',
    en: 'The insignia cannot be removed to avoid the curse; dying before all twelve are socketed resets progress.',
  },

  'erosion.title': { zh: '终焉侵蚀', en: 'The Finality Erosion' },
  'erosion.lead': {
    zh: '击败破碎意志、取得「破灭神光」的瞬间，全服世界事件启动：金黄天空覆盖世界，侵蚀指数随时间攀升，历经前兆、侵蚀、尾语三个阶段。',
    en: 'The instant you claim the Annihilation Light from the Shattered Will, a server-wide event begins: a golden sky swallows the world and the erosion index climbs through Omen, Erosion, and Epilogue.',
  },
  'erosion.p1.name': { zh: '前兆', en: 'Omen' },
  'erosion.p1.desc': { zh: '天空泛起微黄，异端值开始累积。世界还没有意识到发生了什么。', en: 'The sky turns faintly yellow and heresy begins to accumulate. The world does not yet know what is coming.' },
  'erosion.p2.name': { zh: '侵蚀', en: 'Erosion' },
  'erosion.p2.desc': { zh: '金黄覆盖整个世界，侵蚀指数自 1 攀升。持续时间越长，指数越高，最高五级。', en: 'Gold covers everything as the index climbs from 1. The longer it lasts, the higher it rises, up to level five.' },
  'erosion.p3.name': { zh: '尾语', en: 'Epilogue' },
  'erosion.p3.desc': { zh: '天空渐退，指数归零，事件结束。但天空中央的裂缝，已经留在了那里。', en: 'The sky fades and the index returns to zero. But the crack at the center of the sky remains.' },
  'erosion.index': { zh: '侵蚀指数', en: 'Erosion index' },
  'erosion.command': { zh: '管理员可通过 /apocalypsem enddecay 触发、停止或查询侵蚀状态。', en: 'Operators can trigger, stop, or query the erosion with /apocalypsem enddecay.' },

  'dims.title': { zh: '五大自定义维度', en: 'Five Custom Dimensions' },
  'dims.lead': {
    zh: '主世界、下界与末地之外，模组开辟了五片风格迥异的领域：花海境、归尘境、云端上界、被压制的混沌残界，以及终局的飞升幻界。',
    en: 'Beyond the Overworld, Nether, and End, the mod opens five distinct realms: Sea of Flowers, Return to Dust, the Celestial Upper Realm, the Chaos Remnant Realm, and the final Ascension Illusory Realm.',
  },

  'acts.title': { zh: '主线 · 五幕', en: 'Main Story · Five Acts' },
  'acts.lead': {
    zh: '主线是一条闭合的环。每一幕都以上一幕的代价开始。',
    en: 'The main story is a closed loop. Every act begins with the price of the last.',
  },

  'home.eyebrow': { zh: '神话编织者 · 原《天启终焉》官方设定站', en: 'Mythwoven · Formerly Apocalypse Ends Official Lore' },
  'home.quote': {
    zh: '当星穹裂隙揭开纪元的序幕，旧日的神谕便不再算数——\n执掌碎落权能、编织原创法术，与万灵共赴新神话的诞生。',
    en: 'When the astral rift parts the old heavens, ancient decrees lose their hold —\nwield fallen authorities, weave original spells, and author a myth of your own.',
  },
  'home.meta.downloads': { zh: '下载', en: 'Downloads' },
  'home.meta.mobs': { zh: '生物', en: 'Creatures' },
  'home.meta.bosses': { zh: '首领', en: 'Bosses' },
  'home.meta.dims': { zh: '维度', en: 'Dimensions' },
  'home.prologue.title': { zh: '一份关于终结的编年史', en: 'A chronicle about endings' },
  'home.prologue.p1': {
    zh: '《神话编织者 · Mythwoven》（原名《天启终焉》）是一个以「末日 / 共生 / 终焉 / 轮回」为主题的大型 Minecraft 模组：数十位首领、上百种生物、五大自定义维度、57 项完整成就体系，以及「终焉侵蚀」与「秩序崩塌」两大世界事件。',
    en: 'Mythwoven (formerly Apocalypse Ends) is a large Minecraft mod about doomsday, symbiosis, finality, and recurrence: dozens of bosses, over a hundred creatures, five custom dimensions, 57 advancements, and two world events: Finality Erosion and Order Collapse.',
  },
  'home.prologue.p2': {
    zh: '开局不再只有一条苦难之路——你可以选择佩戴「烬灭神光·起源徽记」逆反十二重忆痕之咒，也可以锻造「生灵·起源」收集十二灵书、与花海境的守梦者瑟蕾娅缔结共生之契，最终两条道路都将汇入混沌残界与飞升幻界，亲手终结本末起源。',
    en: 'You are no longer bound to a single road of suffering: endure and reverse the Twelve Traces of Memory, or forge Origin of Living Beings to collect the twelve Spirit Tomes and walk the Sea of Flowers. Both paths converge into the Chaos Remnant and Ascension Illusory Realms to end BenMo Origin.',
  },
  'home.prologue.p3': {
    zh: '这里收录了最新双端版本的世界观、双主线、五大维度、结构与生物档案。所有数值取自模组源码，所有设定取自游戏内《终焉之语》全内容手册。',
    en: 'This site collects the latest dual-loader world lore, dual main story routes, five dimensions, structures, and creature archives — curated directly from the mod source and in-game manual.',
  },
  'home.prologue.sign': { zh: '—— huanqing1412 · 神话编织者（天启终焉）编年史', en: '— huanqing1412, Chronicles of Mythwoven' },
  'home.stats.creatures': { zh: '生物与首领档案', en: 'Creature records' },
  'home.stats.factions': { zh: '阵营与神格', en: 'Factions' },
  'home.stats.acts': { zh: '自定义维度', en: 'Custom dimensions' },
  'home.stats.versions': { zh: '完整成就体系', en: 'Advancements' },
  'home.actsLead': { zh: '双主线任选其一，最终汇入残界与飞升幻界，在终局彻底平息侵蚀与秩序崩塌。', en: 'Choose either opening path, converge into the Remnant and Ascension Realms, and permanently quiet both Erosion and Order Collapse.' },
  'home.factionsLead': {
    zh: '每一支势力都有自己的颜色与信物。它们不是背景板 —— 神格、神印、神血与召唤物，都是主线的一部分。',
    en: 'Every power has its own color and token. They are not scenery — divine thrones, seals, blood, and summoning items are all part of the main story.',
  },
  'home.systemsLead': {
    zh: '九大核心玩法体系互相联动：从 AetherScript 自由魔法编程、70 种装备核晶与法术打孔镶嵌，到 130 枚法晶、六系法杖轮盘、本末矿脉与双主线终局圣物。',
    en: 'Nine interconnected systems power your run: AetherScript spell programming, 70 Core Crystals & equipment spell socketing, 130 spell crystals, radial staves, infused ores, and dual-route relics.',
  },
  'home.featuredTitle': { zh: '值得记住的名字', en: 'Names worth remembering' },
  'home.featuredLead': { zh: '主线中最具分量的几位存在 —— 点击查看完整档案。', en: 'The heaviest presences in the story — open a record for the full file.' },
  'home.galleryTitle': { zh: '游戏内影像', en: 'In-game footage' },
  'home.galleryLead': { zh: '来自实际游戏的截图：使徒家族、残界传送门、十二忆痕之咒与新的世界。', en: 'Screenshots from the actual game: the apostle family, the Remnant Realm portal, the Twelve Traces, and the new world.' },
  'home.ctaTitle': { zh: '裂缝已经打开', en: 'The crack is open' },
  'home.ctaBody': {
    zh: '《神话编织者 · Mythwoven》（天启终焉）现已实现 Minecraft 1.20.1 Forge 与 1.21.1 NeoForge 双端同步，完整支持客户端与独立服务端。',
    en: 'Mythwoven (Apocalypse Ends) now maintains full parity across Minecraft 1.20.1 Forge and 1.21.1 NeoForge, supporting both client and dedicated servers.',
  },
  'home.ctaNote': { zh: '需要 TerraBlender · Curios · GeckoLib 等前置', en: 'Requires TerraBlender · Curios · GeckoLib' },

  'systems.tab.programming': { zh: '魔法编程', en: 'Spell Programming' },
  'systems.tab.spells': { zh: '法晶与法杖', en: 'Crystals & Staves' },
  'systems.tab.rituals': { zh: '全部仪式', en: 'All Rituals' },
  'systems.tab.crystals': { zh: '核晶与镶嵌', en: 'Core Crystals & Sockets' },
  'systems.tab.gear': { zh: '矿脉与神装', en: 'Ores & Endgame Gear' },
  'systems.tab.rings': { zh: '戒环与修补', en: 'Rings & Repair' },
  'systems.tab.insignia': { zh: '十二徽记', en: '12 Insignias' },
  'systems.tab.lingshu': { zh: '十二灵书', en: '12 Spirit Tomes' },
  'systems.tab.effects': { zh: '状态与饰品', en: 'Effects & Trinkets' },
  'systems.tab.advancements': { zh: '57 项成就', en: '57 Advancements' },
  'systems.tab.items': { zh: '物品库', en: 'Items' },
  'systems.tab.blocks': { zh: '方块', en: 'Blocks' },
  'systems.tab.recipes': { zh: '配方', en: 'Recipes' },

  'about.title': { zh: '关于', en: 'About' },
  'about.eyebrow': { zh: '编年史 · 附录', en: 'Chronicle · Appendix' },
  'about.lead': {
    zh: '《神话编织者 · Mythwoven》（原名《天启终焉》）由 huanqing1412 独立开发，从代码、美术到设定均由一人完成，现已双端同步并支持独立多人服务端。',
    en: 'Mythwoven (formerly Apocalypse Ends) is developed solo by huanqing1412 — code, art, and lore by one person, now with full Forge 1.20.1 & NeoForge 1.21.1 parity and dedicated server support.',
  },

  'footer.tagline': { zh: '当末日降临，祂便会裂开一道缝隙，从中涌出一丝微光，将散落的「源力」引回正道。', en: 'When the end descends, it cracks open — and a sliver of light draws the scattered Source back to its path.' },
  'footer.explore': { zh: '探索', en: 'Explore' },
  'footer.resources': { zh: '资源', en: 'Resources' },
  'footer.author': { zh: '作者', en: 'Author' },
  'footer.modrinth': { zh: 'Modrinth 页面', en: 'Modrinth page' },
  'footer.afdian': { zh: '爱发电支持', en: 'Support on Afdian' },
  'footer.sourceNote': { zh: '本网站为模组官方设定展示站，内容整理自模组源码、游戏内手册与官方介绍。', en: 'Official lore site. Content curated from the mod source, the in-game scripture, and the official description.' },
  'footer.rights': { zh: '保留所有权利', en: 'All rights reserved' },
  'footer.built': { zh: '设定站', en: 'Lore site' },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const hashQuery = window.location.hash.split('?')[1] || ''
      const urlLang = new URLSearchParams(hashQuery).get('lang')
      if (urlLang === 'zh' || urlLang === 'en') return urlLang
      const saved = localStorage.getItem('ae-lang')
      if (saved === 'zh' || saved === 'en') return saved
    } catch {
      /* ignore */
    }
    return 'zh'
  })

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem('ae-lang', next)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title =
      lang === 'zh'
        ? '神话编织者 · Mythwoven（天启终焉）— 官方设定站'
        : 'Mythwoven (Apocalypse Ends) — Official Lore & Bestiary'
  }, [lang])

  const t = useCallback(
    (key) => {
      const entry = DICT[key]
      if (!entry) return key
      return entry[lang] ?? entry.zh
    },
    [lang],
  )

  const pick = useCallback(
    (value) => {
      if (value == null) return ''
      if (typeof value === 'string') return value
      return value[lang] ?? value.zh ?? ''
    },
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t, pick }), [lang, setLang, t, pick])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}

export default LanguageContext
