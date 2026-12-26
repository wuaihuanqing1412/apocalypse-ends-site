export const LINKS = {
  modrinth: 'https://modrinth.com/mod/apocalypse_end',
  afdian: 'https://afdian.com/a/wuaihuanqing',
  issues: 'https://modrinth.com/mod/apocalypse_end',
}

export const MOD_INFO = {
  name: { zh: '神话编织者', en: 'Mythwoven' },
  legacyName: { zh: '天启终焉', en: 'Apocalypse Ends' },
  slug: 'apocalypse_end',
  author: { zh: 'huanqing1412', en: 'huanqing1412' },
  version: '1.0.0',
  downloads: 10146,
  followers: 9,
  loaders: ['Forge 1.20.1', 'NeoForge 1.21.1'],
  license: { zh: '保留所有权利', en: 'All Rights Reserved' },
  deps: ['TerraBlender', 'Curios API', 'GeckoLib'],
  softDeps: ['JEI', 'Patchouli', 'Neat', 'AppleSkin'],
}

export const NAV = [
  { to: '/', key: 'nav.home' },
  { to: '/guide', key: 'nav.guide' },
  { to: '/world', key: 'nav.world' },
  { to: '/bestiary', key: 'nav.bestiary' },
  { to: '/systems', key: 'nav.systems' },
  { to: '/workshop', key: 'nav.workshop' },
  { to: '/about', key: 'nav.about' },
]

export const HERO_META = [
  { label: { zh: '下载', en: 'Downloads' }, value: '10K+' },
  { label: { zh: '生物', en: 'Creatures' }, value: '128' },
  { label: { zh: '法晶', en: 'Spell Crystals' }, value: '130' },
  { label: { zh: '核晶', en: 'Core Crystals' }, value: '70' },
  { label: { zh: '维度', en: 'Dimensions' }, value: '5' },
  { label: { zh: '成就', en: 'Advancements' }, value: '57' },
]

export const GALLERY = [
  {
    src: './gallery/g4.jpg',
    caption: { zh: '使徒家族 · 六道首领血条同时亮起', en: 'The apostle family — six boss bars at once' },
  },
  {
    src: './gallery/g6.jpg',
    caption: { zh: '十二忆痕之咒 · 徽记面板', en: 'The Twelve Traces — insignia panel' },
  },
  {
    src: './gallery/g5.jpg',
    caption: { zh: '混沌残界传送门激活', en: 'The Chaos Remnant Realm portal activates' },
  },
  {
    src: './gallery/g3.jpg',
    caption: { zh: '本末的信徒 · 使徒', en: 'Follower of the Origin and the Outcome — the apostle' },
  },
]

export const CHANGELOG = [
  {
    version: 'v1.0.0',
    date: '2026-12-24',
    title: {
      zh: '双主线全闭环 · 秩序崩塌深化 · 朝圣哨塔 · 57 项完整成就体系',
      en: 'Full Dual-Route Loop · Order Collapse Deepening · Pilgrim Watchtower · 57 Advancements',
    },
    items: [
      {
        zh: '【成就体系补全】新增 28 项成就（总计 57 项），完整覆盖生灵·起源与十二灵书、五大维度、秩序崩塌与天启神龛、朝圣死灵法师/教主/兽蝇/瑟蕾娅/白珑、五使徒全击杀、神印总章与破界挽歌，并同步中/英/日/俄四国语言。',
        en: '[Advancements] Added 28 new advancements (57 total) covering Origin of Living Beings & all 12 Spirit Tomes, 5 dimensions, Order Collapse & Shrine banishment, key bosses, Five Apostles, Grand Codex, and World-Shattering Elegy across 4 languages.',
      },
      {
        zh: '【秩序崩塌与天启巨蟒】星律齿轮细分为静默、稳定与四级不稳定（增速封顶 1%/秒）；天启巨蟒新增立体背脊鳞片与全身躯段碰撞伤害；统一在取得破灭神光后开启、击败本末起源后永久收束隐藏。',
        en: '[Order Collapse & Leviathan] Astral Gear now grades chunks into Silent, Stable, and 4 Unstable tiers (capped at 1%/s); Leviathan gains dorsal scales and full-body collision damage; event activates after Annihilation Light and permanently concludes upon defeating BenMo Origin.',
      },
      {
        zh: '【世界生态与新结构】新增「朝圣哨塔」（铁笼关押 2 只朝圣雪傀儡、周围刷朝圣者与掠魂者）；合并朝圣系结构集根治教堂与庭院重叠；终焉守卫限定朝圣净土水下刷新，进修女巫/末尽爬行者加入朝圣净土，末路影虫加入末地外岛。',
        en: '[Worldgen & Ecology] Added Pilgrim Watchtower (caging 2 Pilgrim Snow Golems with Pilgrim/Soul Reaver patrols); unified pilgrimage structure sets to prevent overlaps; Apocalypse Guardian spawns underwater in Pilgrimage Pure Land; Ender Worm added to End outer islands.',
      },
      {
        zh: '【Boss 与装备升级】朝圣死灵法师重做（1.4 倍体型、3 项新技能、100% 掉落 1500 耐久朝圣死灵法杖）；灾酿统帅·厄萨斯调整为精英并重绘 128×128 贴图；修复兽蝇与使徒终结血条/BGM、终焉守卫与朝圣门徒模型、终焉教徒交易与手臂、锈蚀弓拉弓贴图及《终焉之语》手册缩放。',
        en: '[Bosses & Gear] Reworked Pilgrim Necromancer (1.4x scale, 3 new skills, drops 1500-durability Necromancer Staff); reclassified Witch King as Elite with new 128x128 texture; fixed Beastfly/Terminator BossBars & BGM, Guardian/Pilgrim models, Disciple trades, Rusted Bow pulling frames, and manual UI scaling.',
      },
      {
        zh: '【双端完全同步】Forge 1.20.1 与 NeoForge 1.21.1 全流程、配方、结构、刷怪池与独立服务端（Dedicated Server）安全全面对齐。',
        en: '[Dual-Loader Parity] Full parity across Forge 1.20.1 and NeoForge 1.21.1 including recipes, worldgen, spawns, and Dedicated Server safety.',
      },
    ],
  },
]

export const ABOUT = {
  specs: [
    { k: { zh: '模组名称', en: 'Mod Name' }, v: { zh: '神话编织者 · Mythwoven（原名：天启终焉）', en: 'Mythwoven (formerly Apocalypse Ends)' } },
    { k: { zh: '模组 ID', en: 'Mod ID' }, v: 'apocalypse_ends（内嵌 mythwoven_magic · AetherScript v4.0）' },
    { k: { zh: '支持版本', en: 'Versions' }, v: '1.20.1 Forge · 1.21.1 NeoForge (Client & Dedicated Server)' },
    { k: { zh: '作者', en: 'Author' }, v: { zh: 'huanqing1412', en: 'huanqing1412' } },
    { k: { zh: '前置模组', en: 'Dependencies' }, v: 'TerraBlender · Curios · GeckoLib' },
    { k: { zh: '软依赖', en: 'Soft dependencies' }, v: 'JEI · Patchouli · Neat · AppleSkin' },
    { k: { zh: '许可', en: 'License' }, v: { zh: '保留所有权利', en: 'All Rights Reserved' } },
    { k: { zh: '下载量', en: 'Downloads' }, v: '10,146+' },
  ],
  thanks: {
    zh: '感谢每一位踏上飞升之路的冒险者。',
    en: 'To every adventurer who walked the road of ascension.',
  },
}
