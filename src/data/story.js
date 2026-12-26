export const PROLOGUE = {
  title: { zh: '星穹裂隙与新神话的序幕', en: 'The Astral Rift & A New Myth' },
  lines: [
    {
      zh: '当星穹裂隙揭开纪元的序幕，旧日的神谕便不再算数——执掌碎落权能、编织原创法术，与万灵共赴新神话的诞生。',
      en: 'When the astral rift parts the old heavens, ancient decrees lose their hold — wield fallen authorities, weave original spells, and author a myth of your own.',
    },
    {
      zh: '天空中央裂开一道缝。缝里没有黑暗，只有一线极细的、几乎称得上温柔的光。',
      en: 'A seam opened at the center of the sky. There was no darkness inside — only a thread of light, so thin it was almost gentle.',
    },
    {
      zh: '两条道路由此展开：戴上起源徽记承受并逆反十二重诅咒，或铸就「生灵·起源」与万灵共生。',
      en: 'Two roads open from that light: wear the Origin Insignia to endure and reverse twelve curses, or forge Origin of Living Beings to walk in symbiosis with all life.',
    },
  ],
}

// 十二忆痕之咒：严格对齐游戏内最新源码与《终焉之语》手册
export const CURSES = [
  {
    num: 'I',
    zh: '颓弱',
    en: 'Weakening',
    desc: { zh: '所有攻击伤害降低 30%。', en: 'All attack damage is reduced by 30%.' },
  },
  {
    num: 'II',
    zh: '中伤',
    en: 'Trauma',
    desc: { zh: '受到的伤害增加 40%。', en: 'Damage taken is increased by 40%.' },
  },
  {
    num: 'III',
    zh: '血渴',
    en: 'Bloodthirst',
    desc: { zh: '最大生命值降低 20%，治疗效果降低 50%。', en: 'Max health is reduced by 20%; healing is reduced by 50%.' },
  },
  {
    num: 'IV',
    zh: '引祸',
    en: 'Doom',
    desc: {
      zh: '中立生物主动攻击，和平生物生命值降低 30%；12 格内停留超过 3 分钟将持续掉血。',
      en: 'Neutral mobs attack on sight, passive mobs lose 30% health, and staying within 12 blocks for over 3 minutes drains your health.',
    },
  },
  {
    num: 'V',
    zh: '锈蚀',
    en: 'Rust',
    desc: {
      zh: '装备耐久上限降低 20%，耐久消耗增加 30%，装备带来的效益减少 20%。',
      en: 'Gear durability is reduced by 20%, wear is 30% faster, and equipment bonuses are reduced by 20%.',
    },
  },
  {
    num: 'VI',
    zh: '沉重',
    en: 'Heaviness',
    desc: {
      zh: '每缺少 1 格饥饿值，移动速度与攻击速度降低 5%；挖掘速度降低 20%。',
      en: 'For every missing hunger point, movement and attack speed drop by 5%; mining speed is reduced by 20%.',
    },
  },
  {
    num: 'VII',
    zh: '黯世',
    en: 'Darkness',
    desc: { zh: '亮度 ≥ 10 时，持续获得失明与黑暗效果。', en: 'At light level 10 or higher, you constantly suffer Blindness and Darkness.' },
  },
  {
    num: 'VIII',
    zh: '饥荒',
    en: 'Famine',
    desc: { zh: '饥饿值与饱和度减少 20%，消耗速度增加 20%，食物效果减少 40%。', en: 'Hunger and saturation are reduced by 20%, drain 20% faster, and food effects are 40% weaker.' },
  },
  {
    num: 'IX',
    zh: '缄默',
    en: 'Silence',
    desc: { zh: '无法附魔；戒环源力减少 30%；挖掘有 15% 概率不掉落。', en: 'You cannot enchant; ring source is reduced by 30%; mining has a 15% chance to drop nothing.' },
  },
  {
    num: 'X',
    zh: '孤行',
    en: 'Solitude',
    desc: { zh: '无法驯化生物，已有的己方生物会被清除，挖掘方块会生成方块僵尸。', en: 'You cannot tame creatures, your existing pets are removed, and mining blocks spawns Block Zombies.' },
  },
  {
    num: 'XI',
    zh: '残忆',
    en: 'Residue',
    desc: { zh: '每次死亡减少半颗心；20% 概率永久损失物品。', en: 'Each death costs half a heart; there is a 20% chance to permanently lose an item.' },
  },
  {
    num: 'XII',
    zh: '终焉',
    en: 'End',
    desc: { zh: '白天缩短 20%，夜晚延长 20%。', en: 'Daytime is 20% shorter and night is 20% longer.' },
  },
]

// 十二子徽记逆反：与 I~XII 诅咒一一对应，完全对齐游戏内最新名称与效果
export const REVERSALS = [
  {
    num: 'I',
    itemId: 'fenyong_badge',
    zh: '奋勇徽记',
    en: 'Valor Insignia',
    icon: 'fenyonghuiji.png',
    effect: {
      zh: '逆反「颓弱」：攻击无视无敌帧并改为改血伤害，额外造成目标 5% 最大生命值改血。',
      en: 'Reverses Weakening: attacks bypass invulnerability frames and deal +5% target max HP direct health loss.',
    },
  },
  {
    num: 'II',
    itemId: 'gangyi_badge',
    zh: '刚毅徽记',
    en: 'Fortitude Insignia',
    icon: 'gangyihuiji.png',
    effect: {
      zh: '逆反「中伤」：单次承受伤害不超过最大生命值 10%，启用首领级伤害上限保护。',
      en: 'Reverses Trauma: caps single-hit damage taken at 10% of your max HP.',
    },
  },
  {
    num: 'III',
    itemId: 'shengming_badge',
    zh: '生命徽记',
    en: 'Life Insignia',
    icon: 'shengminghuiji.png',
    effect: {
      zh: '逆反「血渴」：最大生命值 +50%，每级经验额外 +5% 最大生命，治疗效果恢复正常。',
      en: 'Reverses Bloodthirst: +50% max HP, +5% max HP per XP level, and restores normal healing.',
    },
  },
  {
    num: 'IV',
    itemId: 'zhige_badge',
    zh: '止戈徽记',
    en: 'Pacification Insignia',
    icon: 'zhigehuiji.png',
    effect: {
      zh: '逆反「引祸」：周围敌对生物转为中立，和平生物持续回血，村民交易降价 70%。',
      en: 'Reverses Doom: nearby hostiles turn neutral, passive mobs regenerate, and villager trades cost 70% less.',
    },
  },
  {
    num: 'V',
    itemId: 'cuilian_badge',
    zh: '淬炼徽记',
    en: 'Tempering Insignia',
    icon: 'cuilianhuiji.png',
    effect: {
      zh: '逆反「锈蚀」：武器属性 +50%、保持满耐久且无法破坏。',
      en: 'Reverses Rust: +50% weapon stats, full durability, and unbreakable gear.',
    },
  },
  {
    num: 'VI',
    itemId: 'yuluo_badge',
    zh: '羽落徽记',
    en: 'Featherfall Insignia',
    icon: 'yuluohuiji.png',
    effect: {
      zh: '逆反「沉重」：移速与攻速 +20%，饥饿时获得 +40% 抗性与 +30% 全局伤害。',
      en: 'Reverses Heaviness: +20% move & attack speed; while hungry, grants +40% resistance and +30% global damage.',
    },
  },
  {
    num: 'VII',
    itemId: 'yanyang_badge',
    zh: '艳阳徽记',
    en: 'Blazing Sun Insignia',
    icon: 'yanyanghuiji.png',
    effect: {
      zh: '逆反「黯世」：永久夜视、脚下自动生光，并使 20 格内生物发光现形。',
      en: 'Reverses Darkness: permanent Night Vision, light beneath your feet, and highlights entities within 20 blocks.',
    },
  },
  {
    num: 'VIII',
    itemId: 'canshi_badge',
    zh: '蚕食徽记',
    en: 'Devouring Insignia',
    icon: 'canshihuiji.png',
    effect: {
      zh: '逆反「饥荒」：饥饿与饱和度不再消耗，食物效果恢复，40% 概率免疫弹射物并回复 5% 生命。',
      en: 'Reverses Famine: hunger & saturation never drain, food restores normally, and 40% chance to negate projectiles and heal 5% HP.',
    },
  },
  {
    num: 'IX',
    itemId: 'mingxiang_badge',
    zh: '铭响徽记',
    en: 'Resonance Insignia',
    icon: 'mingxianghuiji.png',
    effect: {
      zh: '逆反「缄默」：源力消耗 -50%，挖掘 +50% 且 50% 概率三倍掉落，附魔经验消耗 -80%。',
      en: 'Reverses Silence: -50% Source cost, +50% mining speed with 50% triple drops, and -80% enchanting XP cost.',
    },
  },
  {
    num: 'X',
    itemId: 'qunshou_badge',
    zh: '群狩徽记',
    en: 'Packhunt Insignia',
    icon: 'qunshouhuiji.png',
    effect: {
      zh: '逆反「孤行」：中立生物与你并肩作战，已驯化伙伴不再被清除且可正常驯化。',
      en: 'Reverses Solitude: neutral mobs fight alongside you, tamed companions are preserved, and taming works normally.',
    },
  },
  {
    num: 'XI',
    itemId: 'bumie_badge',
    zh: '不灭徽记',
    en: 'Immortal Insignia',
    icon: 'bumiehuiji.png',
    effect: {
      zh: '逆反「残忆」：死亡不掉落物品，并附带有限次数的致命伤复活庇护。',
      en: 'Reverses Residue: keeps inventory on death and grants limited fatal-damage revivals.',
    },
  },
  {
    num: 'XII',
    itemId: 'qiyuan_badge',
    zh: '起源徽记',
    en: 'Origin Insignia',
    icon: 'qiyuanhuiji.png',
    effect: {
      zh: '逆反「终焉」：白天延长 20%、夜晚缩短 20%，并提供白天 3 秒 / 夜晚 1 秒受击无敌帧。',
      en: 'Reverses End: +20% day length, -20% night length, and 3s day / 1s night invulnerability frames.',
    },
  },
]

export const EROSION = {
  phases: [
    {
      key: 'precursor',
      zh: '前兆',
      en: 'Omen',
      tag: { zh: 'PRECURSOR', en: 'PRECURSOR' },
      desc: { zh: '击败破碎意志拿到「破灭神光」后启动：天空泛起微黄，异端值开始累积，前兆持续总时长的 1/8。', en: 'Activates upon claiming Annihilation Light from Shattered Will: the sky turns faintly yellow for 1/8 of the total duration.' },
      sky: 'rgba(242,193,78,0.22)',
      index: '0',
    },
    {
      key: 'decay',
      zh: '侵蚀',
      en: 'Erosion',
      tag: { zh: 'DECAY', en: 'DECAY' },
      desc: { zh: '金黄覆盖世界，侵蚀指数从 1 攀升到 5，怪物按终焉天数获得变异强化。', en: 'Gold covers the world as the index climbs from 1 to 5 and monsters mutate with the apocalypse counter.' },
      sky: 'rgba(242,193,78,0.95)',
      index: '1 → 5',
    },
    {
      key: 'epilogue',
      zh: '尾语与收束',
      en: 'Epilogue & Closure',
      tag: { zh: 'EPILOGUE', en: 'EPILOGUE' },
      desc: { zh: '单轮尾语结束后天空渐退；而在最终击败「本末起源」后，终焉侵蚀将与秩序崩塌一并永久关闭。', en: 'The sky fades after each epilogue; defeating BenMo Origin permanently disables both Finality Erosion and Order Collapse.' },
      sky: 'rgba(242,193,78,0.08)',
      index: '0',
    },
  ],
  command: {
    zh: '触发：/apocalypsem enddecay <true|false> · 持续时长：trigger <100-100000 ticks> · 状态：status',
    en: 'Trigger: /apocalypsem enddecay <true|false> · duration: trigger <100-100000 ticks> · state: status',
  },
}

// 世界事件 II：空间稳定度、星律齿轮与秩序崩塌
export const ORDER_COLLAPSE = {
  lead: {
    zh: '与终焉侵蚀同频收束：取得「破灭神光」后右下角「星律齿轮」显现，各地低稳定裂隙区开始累积本末渗透；击败「本末起源」后秩序崩塌永久关闭，齿轮同步隐去。',
    en: 'Synchronized with Finality Erosion: the Astral Gear appears once you obtain Annihilation Light and permanently vanishes once BenMo Origin falls.',
  },
  states: [
    {
      key: 'sanctuary',
      zh: '神龛庇护圈',
      en: 'Shrine Sanctuary',
      badge: '100% · 72 BLOCKS',
      color: '#f2c14e',
      spin: { zh: '鎏金色 · 顺时针流转', en: 'Gilded gold · clockwise' },
      desc: {
        zh: '激活的「天启神龛」72 格内（以及世界出生点 128 格、床重生点 64 格内）空间恒定 100% 稳定，快速消退渗透并加速驱逐天启巨蟒（约 7.5 秒）。',
        en: 'Within 72 blocks of an activated Apocalypse Shrine (plus spawn 128 / bed 64), stability is locked at 100%, purging infiltration and banishing the Leviathan in ~7.5s.',
      },
    },
    {
      key: 'stable',
      zh: '稳定区块',
      en: 'Stable Zone',
      badge: '≥ 70% STABILITY',
      color: '#5ec8ff',
      spin: { zh: '星辰蓝 · 顺时针缓转', en: 'Starlight blue · slow clockwise' },
      desc: {
        zh: '野外约 65% 的安全地带，齿轮顺时针缓转并主动消退已累积的渗透值；秩序崩塌期间撤回稳定区停留约 12 秒即可令裂隙闭合。',
        en: 'Roughly 65% of the wild stays safe: clockwise rotation actively clears infiltration, and holding here for ~12s ends Order Collapse.',
      },
    },
    {
      key: 'silent',
      zh: '静默区块',
      en: 'Silent Zone',
      badge: '45% – 69% STABILITY',
      color: '#9c9aa8',
      spin: { zh: '静灰银 · 完全静止', en: 'Muted silver · stationary' },
      desc: {
        zh: '过渡缓冲带：星律齿轮完全静止，渗透值既不增长也不急剧消退，适合观察地形与休整。',
        en: 'Transitional buffer where the Astral Gear halts completely — infiltration neither rises nor rapidly decays.',
      },
    },
    {
      key: 'unstable',
      zh: '四级不稳定裂隙',
      en: '4-Tier Unstable Rift',
      badge: '< 45% · MAX 1%/S',
      color: '#ff7b3a',
      spin: { zh: '淡黄 → 橙 → 炽橙 → 深红 · 逆时针分级加速', en: 'Pale gold → crimson · graded counter-clockwise' },
      desc: {
        zh: '按轻度 / 中度 / 重度 / 极度不稳定四档逐级加快逆转与渗透增长（最高速率严格不超过每秒 1%）；渗透蓄满 100% 即刻引发秩序崩塌。',
        en: 'Graded across Mild, Moderate, Severe, and Extreme instability (strictly capped at 1%/s). Reaching 100% triggers Order Collapse.',
      },
    },
    {
      key: 'collapse',
      zh: '秩序崩塌 · 天启巨蟒',
      en: 'Collapse · Leviathan',
      badge: '100% INFILTRATION',
      color: '#e04853',
      spin: { zh: '焦金赤黄 · 逆时针疾转', en: 'Scorched gold-red · rapid counter-clockwise' },
      desc: {
        zh: '世界覆上暗黄雾霾，逾两百格玄鳞重甲的「天启巨蟒」破雾降临（附立体鳞片、全身躯段碰撞伤害与破土法阵预警，常规手段不可击杀）。可撤回稳定区驱逐，或在天启神龛 14 格内击杀生物献祭立即平息。',
        en: 'An amber veil blankets the world as the 200+ block scaled Apocalypse Leviathan descends with full-body collision damage and burrow warnings. Retreat to a stable zone or sacrifice a mob within 14 blocks of an Apocalypse Shrine to banish it immediately.',
      },
    },
  ],
}

export const DIMENSIONS = [
  {
    id: 'hai_hua_jing',
    zh: '花海境',
    en: 'Sea of Flowers',
    tag: { zh: '生灵共生维度', en: 'Realm of Symbiosis' },
    color: '#e68fb8',
    desc: {
      zh: '佩戴「生灵·起源」后，在主世界床旁 4 格内右键「花海核心」进入的梦境花海。王城中心栖居着守梦者·瑟蕾娅，完成她的四段委托可获「誓约！救赎箴言」，并可步入战斗花海境挑战其终极形态获取碎梦核心。',
      en: 'Entered by right-clicking a Flower Sea Core within 4 blocks of a bed while wearing Origin of Living Beings. Dream Keeper Cereia resides in the central citadel with four quests and a climactic battle realm.',
    },
    chips: [
      { zh: '王城与花海', en: 'Citadel & blossoms' },
      { zh: '瑟蕾娅四段委托', en: 'Cereia 4-stage quest' },
      { zh: '战斗花海境', en: 'Battle variant' },
      { zh: '守梦者施法体系', en: 'Dreamkeeper magic' },
    ],
    swatches: ['#3d1e33', '#9e4770', '#e68fb8', '#f7d6e6', '#2a3d2e'],
    facts: [
      { k: { zh: '进入条件', en: 'Requirement' }, v: { zh: '佩戴生灵·起源 + 床旁 4 格内右键花海核心', en: 'Origin of Living Beings + Flower Sea Core within 4 blocks of bed' } },
      { k: { zh: '隐藏决战域', en: 'Hidden Arena' }, v: { zh: '花海决战域 (apocalypse_ends:battle_huahai) · 瑟蕾娅终极战', en: 'Blossom Arena (battle_huahai) · Cereia Boss Fight' } },
      { k: { zh: '核心首领', en: 'Key Boss' }, v: { zh: '守梦者·瑟蕾娅', en: 'Dream Keeper Cereia' } },
      { k: { zh: '关键奖励', en: 'Rewards' }, v: { zh: '誓约！救赎箴言 / 碎梦核心 / 幻梦聚合盆', en: 'Oath Redeeming Proverb / Shattered Dream Core / Dream Basin' } },
    ],
  },
  {
    id: 'gui_chen_jing',
    zh: '归尘境',
    en: 'Return to Dust',
    tag: { zh: '灰烬旧土维度', en: 'Ashen Remnant Realm' },
    color: '#9c8f84',
    desc: {
      zh: '佩戴「生灵·起源」右键「归尘核晶」方块踏入的灰烬旧世界，核晶自动记录往返坐标。这里分布着灰烬荒原、归尘酒馆与归尘系生物，酒馆宝箱中藏有完成瑟蕾娅最终委托与归尘灵书的关键道具。',
      en: 'An ashen dimension reached via the Return-to-Dust Core Crystal while wearing Origin of Living Beings. Contains ashlands, the Return-to-Dust Tavern, and key ingredients for Cereia’s fourth quest and the Return-to-Dust Spirit Tome.',
    },
    chips: [
      { zh: '归尘核晶往返', en: 'Core crystal return' },
      { zh: '归尘酒馆', en: 'Ashen tavern' },
      { zh: '归尘灵书', en: 'Return-to-Dust Tome' },
    ],
    swatches: ['#1c1a19', '#4a4541', '#7d736a', '#b5aa9f', '#d9cbbd'],
    facts: [
      { k: { zh: '进入方式', en: 'Entry' }, v: { zh: '佩戴生灵·起源右键归尘核晶', en: 'Right-click Return-to-Dust Core Crystal' } },
      { k: { zh: '代表结构', en: 'Landmark' }, v: { zh: '归尘酒馆（产出菜谱）', en: 'Ashen Tavern (Recipe chest)' } },
    ],
  },
  {
    id: 'shang_jie',
    zh: '上界',
    en: 'Celestial Upper Realm',
    tag: { zh: '天穹十四群系维度', en: '14-Biome Celestial Realm' },
    color: '#88c9f0',
    desc: {
      zh: '云端之上的广袤天穹维度，包含 14 片原创生态群系与 14 种和平/中立原生态生灵（云鹿、天鹤、晶羊、星光蛾等），并盘踞着月冕守龙·白珑、世界之鲸等八大天穹首领与对应神装。',
      en: 'A vast skyward realm featuring 14 original biomes, 14 peaceful/neutral native fauna species, and 8 celestial bosses including Lunar Crown Dragon Bailong and the World Whale.',
    },
    chips: [
      { zh: '14 原创群系', en: '14 biomes' },
      { zh: '14 原生态生灵', en: '14 native fauna' },
      { zh: '8 大天穹首领', en: '8 celestial bosses' },
      { zh: '星海银河天幕', en: 'Galaxy skybox' },
    ],
    swatches: ['#101c33', '#2d4b73', '#6da8d6', '#c9e4f5', '#f5e1a4'],
    facts: [
      { k: { zh: '进入方式', en: 'Entry' }, v: { zh: '飞升光柱传送 / 右键「返回卷轴」往返', en: 'Ascension Light Pillar / Right-click Return Scroll' } },
      { k: { zh: '代表首领', en: 'Iconic Bosses' }, v: { zh: '月冕守龙·白珑 / 世界之鲸 / 五大星穹竞技场', en: 'Lunar Dragon Bailong / World Whale / 5 Arenas' } },
      { k: { zh: '生态规模', en: 'Ecology' }, v: { zh: '13 群系 · 14 生灵 · 8 大圣殿与专属神装', en: '13 Biomes · 14 Fauna · 8 Boss Sanctums & Gear' } },
    ],
  },
  {
    id: 'hun_luan_can_jie',
    zh: '混沌残界',
    en: 'Chaos Remnant Realm',
    tag: { zh: '被压制的领域', en: 'The Suppressed Realm' },
    color: '#b04a6a',
    desc: {
      zh: '集齐十二子徽记或十二灵书后开启的维度（主世界 1:4 坐标映射）。踏入后在合成「神印总章」前，徽记与灵书的加成会被压制；四座藏神塔宝箱内藏有四把对应之锁，指引你集齐五神印、召唤五使徒。',
      en: 'Opened once all 12 Sub-Insignias or all 12 Spirit Tomes are complete (1:4 Overworld mapping). Passive powers are suppressed until you craft the Grand Codex of Divine Seals; the four God-Burial Towers hold the four locks leading to the Five Apostles.',
    },
    chips: [
      { zh: '5 大群系', en: '5 biomes' },
      { zh: '4 藏神塔 · 4 把锁', en: '4 towers & 4 locks' },
      { zh: '5 神印 · 5 使徒', en: '5 seals & 5 apostles' },
      { zh: '1:4 坐标', en: '1:4 coordinates' },
    ],
    biomes: [
      { zh: '碧翠群系', en: 'Verdant', color: '#58cb8f', seal: { zh: '碧翠神印', en: 'Verdant Seal' }, id: 'bicui_shenyin' },
      { zh: '紫霆群系', en: 'Violet Thunder', color: '#9482ff', seal: { zh: '紫霆神印', en: 'Violet Thunder Seal' }, id: 'ziting_shenyin' },
      { zh: '血色群系', en: 'Blood', color: '#e04853', seal: { zh: '血色神印', en: 'Blood Seal' }, id: 'xue_shenyin' },
      { zh: '圣阳群系', en: 'Holy Sun', color: '#ffb03a', seal: { zh: '太阳神印', en: 'Sun Seal' }, id: 'taiyang_shenyin' },
      { zh: '苍白群系', en: 'Pale', color: '#cfd6e6', seal: { zh: '苍白神印', en: 'Pale Seal' }, id: 'cangbai_shenyin' },
    ],
    facts: [
      { k: { zh: '进入方式', en: 'Entry' }, v: { zh: '5×6 残界飞升石框 + 底中残界飞升核心，持「残界刻印」右键点燃', en: '5×6 Remnant Stone frame + Core at bottom center, ignite with Remnant Imprint' } },
      { k: { zh: '通行前置', en: 'Requirement' }, v: { zh: '集齐 12 子徽记或 12 灵书；入内后合「神印总章」解除压制', en: '12 Sub-Insignias or 12 Spirit Tomes; craft Grand Codex inside to lift suppression' } },
    ],
  },
  {
    id: 'fei_sheng_huan_jie',
    zh: '飞升幻界',
    en: 'Ascension Illusory Realm',
    tag: { zh: '终局维度', en: 'The Final Realm' },
    color: '#7a5ad8',
    desc: {
      zh: '末地虚空型的紫黑浮岛世界，右键「飞升卷轴」踏入。在浮岛最深处直面四阶段「本末起源」—— 击败它并拾取「本末神环」后，你将返回主世界，终焉侵蚀与秩序崩塌永久收束，起源徽记与生灵·起源归于沉寂。',
      en: 'A violet-black End-void archipelago entered via the Ascension Scroll. Defeat the four-phase BenMo Origin and claim the Origin God’s Amulet to return to the Overworld and permanently end both Finality Erosion and Order Collapse.',
    },
    chips: [
      { zh: '虚空浮岛', en: 'Void islands' },
      { zh: '四阶段终局神战', en: '4-phase final boss' },
      { zh: '双事件永久收束', en: 'Permanent closure' },
      { zh: '本末神环', en: "Origin God's Amulet" },
    ],
    swatches: ['#0b0820', '#1a1035', '#2f1a52', '#5a3a8a', '#07060d'],
    facts: [
      { k: { zh: '噪声设置', en: 'Noise settings' }, v: 'fei_sheng_void' },
      { k: { zh: '地形', en: 'Terrain' }, v: { zh: '末地石浮岛', en: 'End-stone islands' } },
      { k: { zh: '进入方式', en: 'Entry' }, v: { zh: '飞升卷轴', en: 'Ascension Scroll' } },
      { k: { zh: '终局奖励', en: 'Finale' }, v: { zh: '本末神环 + 永久平息终焉与秩序崩塌', en: "Origin God's Amulet + permanent peace" } },
    ],
  },
]

export const ACTS = [
  {
    num: 'I',
    zh: '双主线抉择：逆反或共生',
    en: 'Dual-Path Choice: Curse or Symbiosis',
    act: { zh: '第一幕 · 序', en: 'Act I · Prologue' },
    desc: {
      zh: '你可以自由选择开局路线：佩戴「烬灭神光·起源徽记」直面十二重忆痕之咒，或用八种树苗围合铸就「生灵·起源」走上万灵共生之路；同时通过五档本末浸染矿脉、戒环法球与修补体系平稳渡过前期。',
      en: 'Choose your opening path freely: wear the Origin Insignia to endure the Twelve Traces, or craft Origin of Living Beings with eight saplings for the symbiosis path, supported by five tiers of BenMo-imbued ores and growth systems.',
    },
    steps: [
      { zh: '路线 A：佩戴起源徽记（十二诅咒）', en: 'Route A: Origin Insignia (12 Curses)' },
      { zh: '路线 B：合成生灵·起源（十二灵书）', en: 'Route B: Origin of Living Beings (12 Tomes)' },
      { zh: '本末浸染矿脉 / 戒环 / 法球 / 修补体系开启', en: 'BenMo ores / rings / orbs / repair unlock' },
    ],
    major: true,
  },
  {
    num: 'II',
    zh: '破碎意志 · 双世界事件苏醒',
    en: 'Shattered Will & Twin World Events',
    act: { zh: '第二幕 · 裂隙', en: 'Act II · The Rift' },
    desc: {
      zh: '击杀凋灵合成追溯金石并召唤「破碎意志」。击败它取得「破灭神光」的瞬间，不仅「终焉侵蚀」开启，右下角「星律齿轮」也会随之显现——各地低稳定裂隙开始渗透，随时可能触发「秩序崩塌」与天启巨蟒降临。',
      en: 'Craft the Tracing Goldstone to summon and defeat the Shattered Will. Claiming Annihilation Light awakens both Finality Erosion and the Astral Gear, enabling spatial rifts and Order Collapse across the world.',
    },
    steps: [
      { zh: '凋灵 → 下界之星 + 神性残片 → 追溯金石', en: 'Wither → Tracing Goldstone' },
      { zh: '击败破碎意志 → 破灭神光', en: 'Defeat Shattered Will → Annihilation Light' },
      { zh: '终焉侵蚀 + 星律齿轮 & 秩序崩塌同步开启', en: 'Finality Erosion + Order Collapse activate' },
      { zh: '建造天启神龛稳固空间 / 献祭驱逐巨蟒', en: 'Build Apocalypse Shrine for sanctuary & banishment' },
    ],
    major: false,
  },
  {
    num: 'III',
    zh: '十二圆满 · 踏入混沌残界',
    en: 'Twelve Complete · Chaos Remnant',
    act: { zh: '第三幕 · 残界', en: 'Act III · Remnant Realm' },
    desc: {
      zh: '两条前置主线任选其一达成圆满：将十二枚子徽记嵌入起源徽记完成第一次逆反，或集齐十二本灵书嵌入「生灵·起源」（途中可探索花海境与归尘境）。随后激活残界传送门，迈入混沌残界。',
      en: 'Complete either opening route — socket all 12 Sub-Insignias for the First Reversal, or gather all 12 Spirit Tomes (exploring the Sea of Flowers and Return to Dust) — to unlock the Chaos Remnant Portal.',
    },
    steps: [
      { zh: '路线 A：集齐 12 子徽记完成第一次逆反', en: 'Route A: 12 Sub-Insignias → First Reversal' },
      { zh: '路线 B：集齐 12 灵书 + 探索花海境 / 归尘境', en: 'Route B: 12 Spirit Tomes + Sea of Flowers / Return to Dust' },
      { zh: '开启并踏入混沌残界传送门', en: 'Activate and enter Chaos Remnant Portal' },
    ],
    major: true,
  },
  {
    num: 'IV',
    zh: '神印总章 · 四塔之锁 · 五使徒',
    en: 'Grand Codex, Four Locks & Five Apostles',
    act: { zh: '第四幕 · 圣战', en: 'Act IV · Apostle War' },
    desc: {
      zh: '在混沌残界五大群系收集五神印合成「神印总章」，永久解除残界压制；探索四座藏神塔宝箱取得四把对应之锁，于祭坛逐一召唤并击败碧翠、霆、血、太阳神与终结五位使徒，夺取四方神血与本末长弓。',
      en: 'Combine the five biome seals into the Grand Codex of Divine Seals to permanently lift suppression, loot the four locks from the four God-Burial Towers, and defeat all five Apostles for their divine blood and Origin Bow.',
    },
    steps: [
      { zh: '5 群系 → 5 神印 → 神印总章（解除压制）', en: '5 seals → Grand Codex (lift suppression)' },
      { zh: '四座藏神塔宝箱 → 四把锁', en: '4 God-Burial Towers → 4 Locks' },
      { zh: '击败五使徒 → 4 神血 + 本末长弓', en: 'Defeat 5 Apostles → 4 Bloods + Origin Bow' },
    ],
    major: true,
  },
  {
    num: 'V',
    zh: '破界挽歌 · 本末起源 · 终局收束',
    en: 'Worldbreaking Elegy & Final Closure',
    act: { zh: '第五幕 · 终章', en: 'Act V · Finale' },
    desc: {
      zh: '锻造「神陨之契·破界挽歌」与「飞升卷轴」，踏入飞升幻界直面四阶段「本末起源」。击败它并取得「本末神环」后，你将归返主世界——终焉侵蚀与秩序崩塌同步永久平息，星律齿轮隐去，57 项成就闭环圆满。',
      en: 'Forge the World-Shattering Elegy and Ascension Scroll, enter the Ascension Illusory Realm, and defeat the four-phase BenMo Origin. Claiming the Origin God’s Amulet permanently ends both Erosion and Order Collapse.',
    },
    steps: [
      { zh: '锻造神陨之契·破界挽歌 & 飞升卷轴', en: 'Forge World-Shattering Elegy & Ascension Scroll' },
      { zh: '踏入飞升幻界直面四阶段本末起源', en: 'Face four-phase BenMo Origin' },
      { zh: '取得本末神环 → 终焉侵蚀与秩序崩塌永久收束', en: "Claim Amulet → Erosion & Order Collapse permanently end" },
    ],
    major: true,
  },
]
