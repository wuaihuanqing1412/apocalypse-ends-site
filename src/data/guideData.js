// 完整主线 / 支线流程线与开荒指南 —— 整理自《终焉之语》17 章节与模组源码

export const OPENING_ROUTES = [
  {
    id: 'curse',
    badge: { zh: '路线 A · 苦难与逆反', en: 'Route A · Curse & Reversal' },
    title: { zh: '十二忆痕逆反（起源徽记线）', en: 'Twelve Traces Reversal (Origin Insignia)' },
    icon: 'huiji/ember_extinguishing_divine_light_sigil_of_origin.png',
    color: '#f0c259',
    summary: {
      zh: '直接佩戴开局发放的「烬灭神光·起源徽记」，主动承受十二重永久诅咒，通过战斗、生存、探索与极限试炼合成 12 枚子徽记逐条逆反，化诅咒为顶级终局增益。',
      en: 'Equip the Origin Insignia to endure twelve permanent curses, then craft and socket all 12 sub-insignias through combat and survival trials to convert every curse into an endgame boon.',
    },
    highlights: [
      { zh: '适合偏好高强度生存试炼、正面战斗与极限属性成长的玩家', en: 'Best for players who enjoy high-stakes survival trials and raw combat power' },
      { zh: '技能书上限从 100 提升至 300；逆反后武器满耐久无法破坏、无视无敌帧、10% 承伤上限等强力词条齐聚', en: 'Raises Skill Book cap from 100 to 300; reversed badges grant unbreakable weapons, i-frame piercing, and a 10% damage cap' },
      { zh: '注意：起源徽记戴上后无法摘下，子徽记放入后永久绑定；部分计数仅在佩戴期间生效', en: 'Note: Once equipped, the insignia cannot be removed and socketed badges bind permanently' },
    ],
    cta: { to: '/systems?tab=insignia', label: { zh: '查看全部 12 枚徽记与配方', en: 'View all 12 badges & recipes' } },
  },
  {
    id: 'lingshu',
    badge: { zh: '路线 B · 万灵与共生', en: 'Route B · Symbiosis & Tomes' },
    title: { zh: '生灵·起源（十二灵书共生线）', en: 'Origin of Living Beings (12 Spirit Tomes)' },
    icon: 'lingshu/shenglingqiyuan.png',
    color: '#58cb8f',
    summary: {
      zh: '先不佩戴起源徽记，将其留在背包并用 8 种原版树苗围合成「生灵·起源」（不消耗中心徽记）。佩戴后解锁花海境、归尘境与灵书祭坛，集齐 12 本灵书即可同样通行混沌残界与飞升幻界。',
      en: 'Keep the Origin Insignia unequipped and surround it with 8 sapling types to craft Origin of Living Beings (keeps the insignia). Unlock Sea of Flowers, Return to Dust, and all 12 Spirit Tomes as an alternate endgame route.',
    },
    highlights: [
      { zh: '免受十二重诅咒折磨，通过花海境、归尘境探索与六色灵球/灵书祭坛稳步变强', en: 'Skip the twelve curses; progress through Sea of Flowers, Return to Dust, Spirit Orbs, and the Tome Altar' },
      { zh: '十二灵书每本兼具常驻被动 + 强力主动技（扎根 90% 减伤、薄雾脱仇、60 秒创造飞行、致命复活等）', en: 'Each Spirit Tome grants both a passive and active skill (90% DR root, 60s creative flight, fatal revive, etc.)' },
      { zh: '完成花海境「守梦者·瑟蕾娅」四段委托可得神级护符「誓约！救赎箴言」（+100% 血、-50% 伤、2 次复活）', en: 'Complete Cereia’s 4 quests in Sea of Flowers for the Oath Redeeming Proverb (+100% HP, -50% damage, 2 revives)' },
    ],
    cta: { to: '/systems?tab=lingshu', label: { zh: '查看全部 12 本灵书技能', en: 'View all 12 Spirit Tomes' } },
  },
]

export const PROGRESSION_STAGES = [
  {
    num: '00',
    tag: { zh: '开荒起步', en: 'Opening' },
    title: { zh: '双线择路 · 本末浸染矿脉与早期工坊', en: 'Choose Your Path · Infused Ores & Early Stations' },
    color: '#6bcf7e',
    goals: [
      { zh: '首次进服自动获得《终焉之语》与「烬灭神光·起源徽记」，自由决定走路线 A（直接佩戴）或路线 B（8 种树苗合成「生灵·起源」）。', en: 'Receive the manual and Origin Insignia on first join; choose Route A (equip) or Route B (craft Origin of Living Beings with 8 saplings).' },
      { zh: '挖掘主世界与下界的五档「本末浸染矿脉」（铜/铁/金/钻/下界合金），数值比原版同档高 +2 并带套装特效，支持原版装备 + 2 浸染锭无损镀层升级。', en: 'Mine the 5 BenMo-infused ore tiers (Copper to Netherite) for +2 stats and set bonuses, or coat existing vanilla gear losslessly.' },
      { zh: '前期即可制作木/石戒环、打孔机、紫灵金砧板、法球合成台、核晶镶嵌台与魔法撰写台，尽早体验施法、装备打孔镶嵌与 AetherScript 魔法编程。', en: 'Craft early rings, Drilling Machine, Spiritgold Anvil, Orb Table, Core Crystal Table, and Magic Scribing Table right from iron/diamond tier.' },
    ],
    checkpoints: [
      { zh: '副手拿空玻璃瓶击杀生物攒满「源力瓶」（原版 +1 / 模组 +2，满 4 点）', en: 'Hold glass bottles in offhand while killing mobs to fill Source Bottles' },
      { zh: '紫灵金砧板：2 铁 + 1 金 + 1 紫水晶 + 岩浆桶 → 空白源力结晶', en: 'Spiritgold Anvil: 2 Iron + 1 Gold + 1 Amethyst + Lava → Blank Source Crystal' },
      { zh: '探索主世界「朝圣净土」群系：朝圣大教堂、朝圣庭院、朝圣哨塔（解救铁笼内朝圣雪傀儡）与古林腐芽遗迹', en: 'Explore Pilgrimage Pure Land (Cathedral, Courtyard, Watchtower) and Rotting Wilds ruins' },
    ],
    bossIds: ['pilgrim_necromancer', 'pilgrim_lord', 'gumuyuanming', 'frost_moss_guardian'],
    tip: {
      zh: '朝圣死灵法师（150 HP）现已重做为 1.4 倍体型并 100% 掉落 1500 耐久「朝圣死灵法杖」；前期清理朝圣净土遗迹收益极高。',
      en: 'Pilgrim Necromancer (150 HP) drops the 1500-durability Pilgrim Necromancer Staff at 100% rate — a great early pickup.',
    },
  },
  {
    num: '01',
    tag: { zh: '双线养成', en: 'Dual Growth' },
    title: { zh: '逆反十二诅咒 / 十二灵书与花海归尘', en: 'Twelve Curses / Twelve Spirit Tomes & Blossom Realms' },
    color: '#9b7bff',
    goals: [
      { zh: '路线 A：完成击杀 150 生物、承伤 100 次、种树 100 棵、高空落差、吃满 28 种食物、击杀监守者与末影龙等试炼，嵌满 12 枚子徽记。', en: 'Route A: Complete the 12 survival & combat milestones and socket all 12 sub-insignias into the Origin Insignia.' },
      { zh: '路线 B：合成「花海核心」（9 种不同花 3×3），在床旁 4 格内佩戴生灵·起源右键进入花海境；同时制作「归尘核晶」进入归尘境探索归尘酒馆。', en: 'Route B: Craft Sea of Flowers Core (9 different flowers), enter near a bed while wearing Origin of Living Beings, and enter Return to Dust via its core.' },
      { zh: '在花海境王城完成「守梦者·瑟蕾娅」四段委托获取「誓约！救赎箴言」，可进一步选择「打碎梦境」迎战战斗形态并获赠「幻梦聚合盆」开启 17 种花之梦核与守梦者法术线。', en: 'Complete Cereia’s 4 quests for Oath Redeeming Proverb, then optionally shatter the dream to fight her combat form and unlock the Dream Basin.' },
    ],
    checkpoints: [
      { zh: '收集六色灵球（紫末地 / 红下界 / 蓝水面 / 白 Y>150 / 黄岩浆上 / 绿平原森林）供能灵书祭坛', en: 'Collect all 6 Spirit Orbs across biomes/dimensions to power the Tome Altar' },
      { zh: '虚空古卷需找 5 级图书管理员村民以 32 绿宝石购买', en: 'Void Ancient Tome is purchased from Master Librarians for 32 emeralds' },
      { zh: '打孔机开孔后，武器/工具/护甲可自由混嵌 70 种装备核晶与原创法术印记（单件最多 3 孔，无损拆卸）', en: 'Socket up to 3 Core Crystals or custom Spell Sigils per weapon/tool/armor piece with lossless extraction' },
    ],
    bossIds: ['dream_keeper', 'turbid_water_spirit', 'wind_spirit_eye', 'shouying'],
    tip: {
      zh: '无论走路线 A 还是路线 B，只要完成其一即可满足「混沌残界门禁」与后续「飞升卷轴」资格，无需两条全肝！',
      en: 'Completing EITHER Route A or Route B satisfies both the Chaos Remnant portal gate and the Ascension Scroll requirement.',
    },
  },
  {
    num: '02',
    tag: { zh: '世界转折', en: 'World Shift' },
    title: { zh: '破碎意志 · 终焉侵蚀与秩序崩塌', en: 'Broken Will · Finality Erosion & Order Collapse' },
    color: '#f0c259',
    goals: [
      { zh: '击败原版凋灵获取「神性残片」（60%）或「追溯金石」（10%），用下界之星 + 神性残片合成追溯金石并右键召唤「破碎意志」（360 HP 三阶段）。', en: 'Defeat the Wither for Divine Fragments (60%) or Retrospect Goldstone (10%), then summon Broken Will (360 HP, 3 phases).' },
      { zh: '击杀破碎意志获得「破灭神光」，立刻开启全服「终焉侵蚀」（前兆→侵蚀→尾语，默认约 5 分钟）并点亮右下角「星律齿轮」启动「秩序崩塌」事件！', en: 'Claim Annihilation Light from Broken Will to trigger Finality Erosion and awaken the Astral Gear & Order Collapse system.' },
      { zh: '提前合成「终焉祭坛基座 + 天启神龛」并右键激活，在家园展开 72 格绝对安全庇护圈；野外若触发秩序崩塌，可通过撤回稳定区或神龛 14 格内击杀任意生物立即献祭驱逐「天启巨蟒」。', en: 'Build an Apocalypse Shrine on an Altar Base for a 72-block safe zone; banish Apocalypse Leviathan by retreating to stable ground or sacrificing a mob within 14 blocks of a shrine.' },
    ],
    checkpoints: [
      { zh: '出生点 128 格、床 64 格、激活天启神龛 72 格恒定 100% 稳定', en: 'Spawn (128b), Bed (64b), and Active Shrine (72b) are always 100% stable' },
      { zh: '星律齿轮六档：星辰蓝稳定 / 静灰银静默 / 鎏金庇护 / 淡黄→深红四档不稳定（≤1%/s）/ 赤黄崩塌', en: 'Astral Gear grades chunks into Stable, Silent, Sanctuary, 4 Unstable tiers (≤1%/s), and Collapse' },
      { zh: '天启巨蟒（2000 HP，全身躯段碰撞伤害）不可常规击杀，重击仅能短暂震退', en: 'Apocalypse Leviathan (2000 HP, full-body collision) cannot be killed conventionally — use sanctuary or shrine sacrifice' },
    ],
    bossIds: ['broken_will', 'apocalypse_leviathan'],
    tip: {
      zh: '献祭驱逐天启巨蟒会赐予长达 10 分钟的「秩序庇佑」，期间完全免疫空间渗透，非常适合野外探索前顺手带上便携天启神龛！',
      en: 'Shrine sacrifice grants 10 minutes of Order Blessing (full infiltration immunity) — carry a spare Shrine when exploring.',
    },
  },
  {
    num: '03',
    tag: { zh: '二次逆反', en: 'Second Reversal' },
    title: { zh: '混沌残界 · 五神印与神印总章', en: 'Chaos Remnant · Five Seals & Grand Codex' },
    color: '#d874a8',
    goals: [
      { zh: '搭建 5 宽 × 6 高残界门（残界飞升石 + 底行正中「残界飞升核心」），用 1 枚「残界刻印」右键核心召唤「天路守门员」（700 HP），击杀即开启混沌残界传送门。', en: 'Build the 5×6 Remnant Portal with a Core at bottom-center, use 1 Remnant Seal to summon Holy Warden (700 HP), and defeat it to open the gate.' },
      { zh: '注意：首次进入残界时徽记与灵书会被维度压制失效、诅咒再临且禁止施法！请备好常规神装与本末浸染武装。', en: 'Warning: Without the Grand Codex blessing, badges, Spirit Tomes, and casting are suppressed inside the Chaos Remnant!' },
      { zh: '探索残界五群系（碧翠/紫霆/血色/圣阳/苍白）：从四座藏神塔宝箱获取各色「锁」，每 3 把同色锁右键对应锁方块换取四枚元素神印；并在祭坛召唤击败「天策上械」（800 HP）夺取「苍白神印」。', en: 'Loot colored Locks from the 4 God-Burial Towers (3 locks → 1 elemental seal each) and defeat Celestial Strategist Automaton (800 HP) for the Pale Seal.' },
      { zh: '五枚神印无序合成「神印总章」并右键使用，永久获得「神印赐福」完成二次逆反——残界不再压制徽记、灵书与施法！', en: 'Craft the Grand Codex of Seals from all 5 seals and use it to permanently lift Chaos Remnant suppression.' },
    ],
    checkpoints: [
      { zh: '残界门仅消耗 1 个残界刻印；若被守门员击败或框架损坏，刻印会自动归还', en: 'Portal consumes only 1 Remnant Seal and refunds it if you fall or break the frame' },
      { zh: '同时可顺路收集残界五系生物掉落的「权能残片」，用于合成五系法印与法杖', en: 'Farm Authority Fragments from Remnant mobs to craft School Sigils and Staves' },
    ],
    bossIds: ['holy_warden', 'celestial_strategist_automaton', 'preserver_wither', 'fallen_knight'],
    tip: {
      zh: '四座藏神塔宝箱均已确保生成对应颜色的锁；击败陨堕骑士（630 HP）还能提前拿到「苍白神格」。',
      en: 'All four God-Burial Tower chests guarantee their matching color Locks; defeating Fallen Knight (630 HP) also yields the Pale Throne.',
    },
  },
  {
    num: '04',
    tag: { zh: '群神与上界', en: 'Apostles & Upper Realm' },
    title: { zh: '念柱五使徒 · 破界挽歌与上界八大首领', en: 'Pillars, Five Apostles · Worldbreaking Elegy & Upper Realm' },
    color: '#ffb03a',
    goals: [
      { zh: '在碧翠/紫霆/血色/圣阳四种「念柱」完成 4 轮连战（3/6/12/24 共 45 只信徒）取得四枚元素神格，合成信物在祭坛挑战四元素使徒，集齐四把元素弓 + 四瓶神使精血。', en: 'Clear the 4 elemental Thought Pillars (45 believers each) for Thrones, defeat all four elemental Apostles for their Bows and Divine Blood.' },
      { zh: '击败「幻影使徒」（360 HP）、「普通使徒」（333 HP）或残界/幻界二段确认召唤的「使徒终结」（720 HP），取得「本末长弓」与「破碎飞升卷轴」。', en: 'Defeat Phantom Apostle, Apostle, or Apostle Terminator (720 HP) for the Origin Longbow and Shattered Ascension Scroll.' },
      { zh: '铸造核心神器：本末长弓 + 四瓶神血 →「破界挽歌」（Ctrl 切换远/近双模式）；3 下界之星 + 破灭神光 + 破碎飞升卷轴 + 四把元素弓 →「飞升卷轴」。', en: 'Forge Worldbreaking Elegy (Origin Longbow + 4 Divine Bloods) and the Ascension Scroll (3 Nether Stars + Annihilation Light + Shattered Scroll + 4 Elemental Bows).' },
      { zh: '同步探索「上界（shang_jie）」14 片云端生态群系：喂食 14 种星境灵兽拿祝福，挑战三大古域主宰（月冕守龙·白珑 1000 HP、世界之鲸 2000 HP、典藏巨蟹·小克 2000 HP）与高空 Y=201 五座殿堂的星穹五首领（2200 HP）打造顶级上界神装！', en: 'Explore the 14 biomes of the Upper Realm: befriend 14 Astral Fauna and conquer 8 sky bosses (Bailong, World Whale, Clawd, and 5 Lunaria Sovereigns) for endgame sets.' },
    ],
    checkpoints: [
      { zh: '太阳神使徒（360 真血 + 100 独立护盾）：护盾归零 5 秒后回盾无敌，务必速破护盾压真血', en: 'Sun Apostle (360 HP + 100 Shield): break its regenerating shield quickly before damaging true HP' },
      { zh: '上界法则：破界挽歌在上界维度被天穹法则禁锢，挑战上界八大首领需依靠上界神装、核晶与法术', en: 'Upper Realm Law: Worldbreaking Elegy is sealed in the Upper Realm — rely on Upper Realm armor, Core Crystals, and spells' },
    ],
    bossIds: ['sun_apostle', 'lightning_apostle', 'blood_apostle', 'verdant_apostle', 'phantom_apostle', 'apostle_terminator', 'lunar_dragon', 'world_whale', 'gemini_cat'],
    tip: {
      zh: '每击败一位使徒与关键 Boss，还会掉落对应的「首领法晶」（共 85 枚），可直接装入戒环配合法杖轮盘将 Boss 绝技据为己用！',
      en: 'Defeating bosses unlocks their signature Boss Spell Crystals (85 total) so you can cast boss abilities yourself via rings and staves!',
    },
  },
  {
    num: '05',
    tag: { zh: '终局闭环', en: 'Grand Finale' },
    title: { zh: '飞升幻界 · 本末起源四阶段神战', en: 'Ascension Realm · BenMo Origin 4-Phase Finale' },
    color: '#e0748c',
    goals: [
      { zh: '同时满足飞升三条件：① 已使用神印总章获得赐福；② 背包或护甲携有「破界挽歌」；③ 完成十二徽记全逆反 或 十二灵书满槽。', en: 'Meet all 3 Ascension requirements: Grand Codex blessing + Worldbreaking Elegy + either all 12 Badges or all 12 Spirit Tomes.' },
      { zh: '右键「飞升卷轴」，全服满足条件的玩家同步传入「飞升幻界」，中心平台自动苏醒最终 Boss「本末起源」（1000 HP · 四阶段史诗重做）。', en: 'Use the Ascension Scroll to teleport all qualified players to the Ascension Illusory Realm where BenMo Origin (1000 HP, 4 phases) awaits.' },
      { zh: '攻克四阶段神战：① 圣晶封印（用破界挽歌击碎 12 枚绕轨圣晶破除无敌）→ ② 1000~700 HP 35+ 种着色器法术天罚 → ③ 700~300 HP 凌空/落地连段 → ④ 300~0 HP 维界崩坏（物理化抽取浮空平台砸击 + 61 种终极技）。', en: 'Conquer all 4 phases: 12 orbiting Sacred Crystals → 35+ shader spells → aerial/ground combos → Dimensional Collapse (hurling floating islands + 61 ultimates).' },
      { zh: '击杀本末起源获得终局圣物「本末神环」，触发维度崩塌演出并传回主世界——终焉侵蚀与秩序崩塌永久关闭，星律齿轮隐去，徽记/生灵·起源退回背包归于沉寂，达成完整闭环！', en: 'Defeat BenMo Origin to claim the BenMo Halo, permanently closing both Finality Erosion and Order Collapse and retiring your insignia in peace.' },
    ],
    checkpoints: [
      { zh: '破界挽歌命中本末起源时稳定触发固定 20 点强改血，无视常规巨额减伤', en: 'Worldbreaking Elegy deals reliable fixed 20 true damage per hit against BenMo Origin' },
      { zh: '全流程同步覆盖 57 项中/英/日/俄四语成就，涵盖双主线、五维度、秩序崩塌与全部核心首领', en: '57 localized advancements track every milestone across both routes, all 5 dimensions, and every boss' },
    ],
    bossIds: ['ben_mo_origin', 'promotion_azure_dragon'],
    tip: {
      zh: '终局后仍可继续挑战上界星穹五首领、典藏巨蟹·小克，或用 AetherScript 魔法工作室自创维度、法术、机器与生物构造物！',
      en: 'Post-game continues with Upper Realm super-bosses and limitless creation inside AetherScript Studio!',
    },
  },
]

export const WORKSTATION_TIERS = [
  {
    tier: { zh: '木 / 铜 / 铁期', en: 'Wood / Copper / Iron' },
    color: '#6bcf7e',
    items: [
      { zh: '木戒环 / 木凿 / 石戒环', en: 'Wood Ring / Chisel / Stone Ring' },
      { zh: '打孔机 / 装钉台 / 紫灵金砧板 / 法球合成台', en: 'Drilling Machine / Repair Table / Spiritgold Anvil / Orb Table' },
      { zh: '核晶镶嵌台 / 核晶合成仪 / 魔法撰写台', en: 'Core Crystal Table / Synthesizer / Magic Scribing Table' },
      { zh: '本末浸染铜 & 铁全套装备', en: 'BenMo-Infused Copper & Iron Gear' },
    ],
  },
  {
    tier: { zh: '钻石 / 下界期', en: 'Diamond / Nether' },
    color: '#8cd8ff',
    items: [
      { zh: '精锻台 / 本末嵌砧 / 朝圣祭坛', en: 'Fine Forge / Origin Inlay Anvil / Pilgrimage Altar' },
      { zh: '终焉祭坛基座 / 天启神龛 / 灵书祭坛', en: 'Altar Base / Apocalypse Shrine / Tome Altar' },
      { zh: '印记合成台 / 印记合成基座 / 印记注能台', en: 'Sigil Altar / Pedestals / Infusers' },
      { zh: '本末浸染金 / 钻 / 下界合金全套装备', en: 'Infused Gold / Diamond / Netherite Gear' },
    ],
  },
  {
    tier: { zh: '残界 / 上界 / 终局', en: 'Remnant / Upper / Finale' },
    color: '#f0c259',
    items: [
      { zh: '残界飞升门 / 神印总章 / 幻梦聚合盆', en: 'Remnant Portal / Grand Codex / Dream Basin' },
      { zh: '六系权能法杖 / 梦之权杖 / 朝圣者圣剑', en: '6 School Staves / Dream Scepter / Pilgrim Holy Sword' },
      { zh: '破界挽歌 / 飞升卷轴 / 上界八大神装', en: 'Worldbreaking Elegy / Ascension Scroll / 8 Upper Realm Sets' },
      { zh: '本末神环 / 以太法典（原创法术轮盘）', en: 'BenMo Halo / Aether Codex' },
    ],
  },
]
