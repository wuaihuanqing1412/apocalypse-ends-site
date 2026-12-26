// 阵营（势力）定义 —— 颜色与图鉴筛选共用
export const FACTIONS = [
  {
    id: 'origin',
    zh: '本源',
    en: 'Origin',
    color: '#f0c66a',
    glyph: '源',
    desc: {
      zh: '本末起源、起源·本末终始，以及它们麾下的使徒。一切的起点与终点都收束于这一脉。',
      en: 'The Origin of the End, the Origin · Beginning and End, and the apostles beneath them. Every beginning and ending converges here.',
    },
  },
  {
    id: 'finality',
    zh: '终焉',
    en: 'Finality',
    color: '#a37bff',
    glyph: '终',
    desc: {
      zh: '终焉教徒、女巫、傀儡与掠魂者。它们不侍奉某位神，只侍奉「终结」这件事本身。',
      en: 'Cultists, witches, puppets, and soul reapers. They serve no god — only the act of ending.',
    },
  },
  {
    id: 'apostle',
    zh: '使徒',
    en: 'Apostle',
    color: '#e0748c',
    glyph: '使',
    desc: {
      zh: '本末的信徒，亦是法术大师。五系使徒各自执掌一种神格，尊号在每一次召唤时随机降临。',
      en: 'Followers of the Origin and masters of spellcraft. Five apostles each hold a divine throne, and a random epithet descends with every summon.',
    },
  },
  {
    id: 'sun',
    zh: '圣阳',
    en: 'Holy Sun',
    color: '#ffb03a',
    glyph: '阳',
    desc: {
      zh: '升阳之焰、升阳之柱与太阳神使徒。焚尽一切的正面强攻，火柱与龙卷是它们的语言。',
      en: 'Rising sun flames, pillars, and the Sun Apostle. Overwhelming frontal assault — fire pillars and tornadoes are how they speak.',
    },
  },
  {
    id: 'blood',
    zh: '血色',
    en: 'Blood',
    color: '#e04853',
    glyph: '血',
    desc: {
      zh: '血尸、血之焰、血柱与血之使徒。以生命为燃料，越战越强，也越接近崩溃。',
      en: 'Blood zombies, blazes, monoliths, and the Blood Apostle. They burn life as fuel — stronger with every wound, closer to collapse.',
    },
  },
  {
    id: 'verdant',
    zh: '碧翠',
    en: 'Verdant',
    color: '#58cb8f',
    glyph: '翠',
    desc: {
      zh: '苍翠绿柱与碧翠使徒。毒、藤蔓与生长；温柔的形态之下是缓慢而确定的侵蚀。',
      en: 'Verdant monoliths and the Verdant Apostle. Poison, vines, and growth — a slow, certain erosion beneath a gentle shape.',
    },
  },
  {
    id: 'lightning',
    zh: '紫霆',
    en: 'Violet Thunder',
    color: '#9482ff',
    glyph: '霆',
    desc: {
      zh: '霆之柱与霆之使徒。直线与八方的雷击，瞬息之间的处刑。',
      en: 'Thunder pillars and the Lightning Apostle. Linear and eight-direction strikes — execution in an instant.',
    },
  },
  {
    id: 'pilgrim',
    zh: '朝圣',
    en: 'Pilgrimage',
    color: '#7cc9dd',
    glyph: '朝',
    desc: {
      zh: '朝圣门徒、死灵法师、狂徒与朝圣教主。他们朝拜的是「终焉之后仍然存在」这件事。',
      en: 'Pilgrims, necromancers, fanatics, and the Pilgrim Lord. What they worship is the fact that something still exists after the end.',
    },
  },
  {
    id: 'end',
    zh: '末尽',
    en: 'The Last End',
    color: '#7466d8',
    glyph: '末',
    desc: {
      zh: '末尽骷髅、爬行者、蜘蛛、末途之影与天启潜影贝。末地的残响，被终焉改写成新的生态。',
      en: 'End skeletons, crawlers, spiders, shadows, and apocalypse shulkers. The End\'s echoes, rewritten by finality into a new ecology.',
    },
  },
  {
    id: 'pale',
    zh: '苍白',
    en: 'Pale',
    color: '#cfd6e6',
    glyph: '苍',
    desc: {
      zh: '苍白厄运、苍白史莱姆与苍白伏击者。残界第五群系的守墓人，几乎没有温度。',
      en: 'Pale Doom, pale slimes, and pale ambushers. The gravediggers of the Remnant Realm\'s fifth biome, with almost no warmth left.',
    },
  },
  {
    id: 'sky',
    zh: '天界',
    en: 'Sky Realm',
    color: '#e6d6a8',
    glyph: '天',
    desc: {
      zh: '天灵、天巡兵、圣渊机炮、晋升苍龙、月冕守龙与星穹七大首领。上界与飞升幻界的秩序守望者。',
      en: 'Sky spirits, sky patrols, sacred abyss cannons, the Ascended Azure Dragon, and the Upper Realm sovereigns.',
    },
  },
  {
    id: 'wilds',
    zh: '林野腐芽',
    en: 'Rotting Wilds',
    color: '#6bcf7e',
    glyph: '林',
    desc: {
      zh: '古木怨鸣、寒原冰苔守卫、浊秽水灵、风灵之眼与盘踞在腐芽菌丝林间的二十余种异变生灵。',
      en: 'Gumu Yuanming, Frost-Moss Guardian, Turbid Water Spirit, Wind Spirit Eye, and over twenty mutated creatures of the rotting spore wilds.',
    },
  },
  {
    id: 'fauna',
    zh: '星境灵兽',
    en: 'Astral Fauna',
    color: '#8cd8ff',
    glyph: '灵',
    desc: {
      zh: '栖息于上界与花海星潮之间的十四种和平与中立灵兽，投喂喜爱之物可获赐星境祝福。',
      en: 'Fourteen peaceful and neutral celestial creatures of the Upper Realm that grant blessings when fed their favorite treats.',
    },
  },
  {
    id: 'other',
    zh: '其他',
    en: 'Others',
    color: '#9c938a',
    glyph: '余',
    desc: {
      zh: '荒漠斥候、火之操纵者、凋零石碑、追踪者与典藏巨蟹·小克……不属于任何单一势力的独立存在。',
      en: 'Desert scouts, fire manipulators, wither obelisks, trackers, and Clawd... independent entities belonging to no single power.',
    },
  },
]

export const factionMap = Object.fromEntries(FACTIONS.map((f) => [f.id, f]))
