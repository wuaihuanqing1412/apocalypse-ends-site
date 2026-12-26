// 深度玩法体系数据：AetherScript 魔法编程、七大法术派系、法杖轮盘与守梦者路线、装备核晶与触发、矿脉与神装

export const SPELL_SCHOOLS = [
  {
    id: 'verdant',
    zh: '碧翠系',
    en: 'Verdant',
    color: '#2ee878',
    sigil: { zh: '碧翠印记', en: 'Verdant Sigil' },
    fragment: { zh: '碧翠权能残片', en: 'Verdant Authority Fragment' },
    ling: { zh: '苍翠灵晶', en: 'Verdant Spirit Crystal' },
    style: { zh: '剧毒、蔓缚、破甲、生机回血与毒雾扩散', en: 'Venom, vine snares, armor shred, vitality, and miasma bursts' },
  },
  {
    id: 'lightning',
    zh: '紫霆系',
    en: 'Lightning',
    color: '#9a44ff',
    sigil: { zh: '紫霆印记', en: 'Lightning Sigil' },
    fragment: { zh: '紫霆权能残片', en: 'Lightning Authority Fragment' },
    ling: { zh: '寒冰灵晶', en: 'Frost Spirit Crystal' },
    style: { zh: '连锁电弧、暴击增幅、极速攻速移速与落雷瞬闪', en: 'Chain arcs, crit surges, haste/swiftness, smites, and lightning blinks' },
  },
  {
    id: 'blood',
    zh: '血色系',
    en: 'Blood',
    color: '#e04853',
    sigil: { zh: '血色印记', en: 'Blood Sigil' },
    fragment: { zh: '血色权能残片', en: 'Blood Authority Fragment' },
    ling: { zh: '烈焰灵晶', en: 'Blaze Spirit Crystal' },
    style: { zh: '吸血续航、流血斩杀、低血狂怒减伤与血契爆裂', en: 'Life leech, bleed, execute, low-HP defiance, and blood-pact explosions' },
  },
  {
    id: 'sun',
    zh: '升阳系',
    en: 'Sun',
    color: '#ffd452',
    sigil: { zh: '升阳印记', en: 'Sun Sigil' },
    fragment: { zh: '升阳权能残片', en: 'Sun Authority Fragment' },
    ling: { zh: '太阳灵晶', en: 'Solar Spirit Crystal' },
    style: { zh: '圣焰灼烧、对亡灵/终焉破魔、圣盾、日冕火环与免死重生', en: 'Solar scorch, bane vs undead/finality, holy wards, corona, and phoenix rebirth' },
  },
  {
    id: 'pale',
    zh: '苍白系',
    en: 'Pale',
    color: '#dce6fa',
    sigil: { zh: '苍白印记', en: 'Pale Sigil' },
    fragment: { zh: '苍白权能残片', en: 'Pale Authority Fragment' },
    ling: { zh: '天空灵晶', en: 'Sky Spirit Crystal' },
    style: { zh: '护甲穿透、凋零裂盾、弹射物虚化、35% 承伤壁垒与首击斩杀', en: 'Armor pierce, wither, projectile phasing, 35% hit-cap bastion, and opener cleave' },
  },
  {
    id: 'dream',
    zh: '梦幻系',
    en: 'Dream',
    color: '#d676ff',
    sigil: { zh: '梦幻印记', en: 'Dream Sigil' },
    fragment: { zh: '花之梦核（任意 4 枚）', en: 'Any 4 Flower Dream Cores' },
    ling: { zh: '魔法灵晶', en: 'Arcane Spirit Crystal' },
    style: { zh: '幻影闪避、触及增距、迷幻脱仇、全派系冷却缩减与双重咏唱', en: 'Phantom dodge, reach, mirage de-aggro, universal CDR, and double-cast echo' },
  },
  {
    id: 'living',
    zh: '生灵系',
    en: 'Living',
    color: '#3ce8d8',
    sigil: { zh: '生灵印记', en: 'Living Sigil' },
    fragment: { zh: '生灵精华', en: 'Living Essence' },
    ling: { zh: '苍翠灵晶', en: 'Verdant Spirit Crystal' },
    style: { zh: '霜风浊浪古木四象轮转、召唤物强化、承伤转源力与全核晶 +10% 增幅', en: 'Four-element rotation (wind/tide/wood/frost), minion buffs, mana conversion, and +10% global crystal boost' },
  },
]

export const DREAM_STAFF_STEPS = [
  {
    step: '01',
    zh: '基础三法晶起步',
    en: '3 Starter Dream Crystals',
    detail: {
      zh: '在法球合成台（60 tick）合成「幻梦斩」「梦羽飞刃」「残影突进」三枚守梦者基础法晶；用戒环施放它们击杀生物有 70% 概率掉落 2–4 个「幻梦尘」。',
      en: 'Ritual-craft Dream Slash, Dream Feather Blades, and Afterimage Dash (60 ticks); killing mobs with them has a 70% chance to drop 2–4 Dream Dust.',
    },
  },
  {
    step: '02',
    zh: '幻梦聚合盆 · 17 种花之梦核',
    en: 'Dream Basin · 17 Flower Cores',
    detail: {
      zh: '击败守梦者·瑟蕾娅后与和平守梦者对话获赠「幻梦聚合盆」。盆中放入指定花朵、四周放 4 份幻梦尘，满源力瓶右键 4 秒凝聚对应「花之梦核」（共 17 种，支持 JEI）。',
      en: 'After defeating Cereia, receive the Dream Basin from her peaceful form. Place a flower + 4 Dream Dust + full Source Bottle (4s) to condense 17 Flower Dream Cores.',
    },
  },
  {
    step: '03',
    zh: '延伸法晶与守梦者交易',
    en: 'Extended Crystals & Trades',
    detail: {
      zh: '用特定花之梦核可合成 5 枚延伸法晶（紫梦核心、回旋梦刃、梦渊牵引、梦镜反射、星落印记）；右键守梦者可用 3 枚任意花之梦核换「幻梦核心」并进一步换取 9 枚高阶守梦者法晶。',
      en: 'Craft 5 extended crystals from specific flower cores, or trade 3 flower cores with Cereia for Dream Cores and 9 high-tier Dreamkeeper spells.',
    },
  },
  {
    step: '04',
    zh: '法杖轮盘与瞬发施法',
    en: 'Staff Wheel & Instant Cast',
    detail: {
      zh: '手持法杖 Shift+右键打开圆形法术轮盘（自动筛选戒环内同派系法晶），普通右键无前摇瞬发！「幻梦法杖」源力 -15% 无印记消耗；「梦之权杖」与五系权能法杖源力 -50%、威力 +40%（每次消耗 1–3 枚法印）。',
      en: 'Shift+Right-Click with a staff to open the radial spell wheel; Right-Click for instant cast! Dream Staff: -15% mana (0 sigils). Dream Scepter & 5 School Staves: -50% mana, +40% power (1–3 sigils).',
    },
  },
  {
    step: '05',
    zh: '权能残片与印记合成仪式',
    en: 'Authority Fragments & Sigil Ritual',
    detail: {
      zh: '击杀各派系生物 50% 掉「权能残片」；紫灵金砧板用空白源力法晶 + 紫水晶敲出 2 枚「空白印记」；在印记合成台中心放空白印记、4 座基座放残片、2 座注能台各供 6 点对应灵晶，满源力瓶激活产出 2 枚派系法印！',
      en: 'Combine 1 Blank Sigil + 4 Authority Fragments (or 4 Flower Cores for Dream) + 2 Infusers (6 Spirit Crystal power each) + full Source Bottle on the Sigil Altar to mint 2 School Sigils.',
    },
  },
]

export const SOCKET_RULES = {
  tiers: [
    { tier: 'I', label: { zh: 'I 阶 · 微光', en: 'Tier I · Glimmer' }, scale: '1.0×', color: '#e6e8f2' },
    { tier: 'II', label: { zh: 'II 阶 · 凝华', en: 'Tier II · Condensed' }, scale: '1.5×', color: '#6fd8ff' },
    { tier: 'III', label: { zh: 'III 阶 · 无瑕', en: 'Tier III · Flawless' }, scale: '2.2×', color: '#f0c259' },
  ],
  maxSockets: [
    { label: { zh: '木 / 石 / 皮革等基础装备', en: 'Basic Wood / Stone / Leather' }, slots: '1' },
    { label: { zh: '铁 / 金 / 弓 / 弩 / 盾牌 / 罕见品质', en: 'Iron / Gold / Bow / Crossbow / Shield / Uncommon' }, slots: '2' },
    { label: { zh: '钻石 / 下界合金 / 朝圣 / 使徒 / 鞘翅 / 三叉戟 / 全部法杖 / 稀有及以上', en: 'Diamond / Netherite / Pilgrim / Apostle / Elytra / Trident / All Staves / Rare+' }, slots: '3' },
  ],
  triggers: [
    {
      part: { zh: '武器（剑 / 斧 / 三叉戟 / 法杖）', en: 'Weapons (Sword / Axe / Trident / Staff)' },
      desc: { zh: '支持武器核晶、通用核晶、核心核晶（单件限 1）以及原创法术印记；镶嵌法术在右键、挥击或命中生物时自动施放！', en: 'Accepts Weapon, Universal, 1 Core crystal, or custom Spell Sigils — triggers automatically on right-click, swing, or melee hit.' },
    },
    {
      part: { zh: '挖掘工具（镐 / 锹 / 锄 / 剪刀）', en: 'Tools (Pickaxe / Shovel / Hoe / Shears)' },
      desc: { zh: '支持通用核晶与原创法术印记；镶嵌法术在破坏方块瞬间于方块中心自动触发（可用于连锁爆破、照明或采集术式）！', en: 'Accepts Universal crystals & Spell Sigils — triggers at the broken block’s center the moment you mine.' },
    },
    {
      part: { zh: '远程武器（弓 / 弩）', en: 'Ranged (Bow / Crossbow)' },
      desc: { zh: '射箭瞬间自动触发镶嵌法术；若原创法术为「寄存箭矢」媒介类型，会直接附着在飞出的箭矢上随落点爆发！', en: 'Fires socketed spells on shot; arrow-catalyst spells bind directly onto the projectile until impact.' },
    },
    {
      part: { zh: '护甲（头 / 胸 / 腿 / 脚）与盾牌', en: 'Armor & Shields' },
      desc: { zh: '支持防具核晶、通用核晶、核心核晶与原创法术印记；全身 6 槽（4 护甲 + 主副手）自动汇总计算 3 枚 / 6 枚同属系共鸣，且护甲法术在受击时自动反击！', en: 'Tallies all 6 slots for 3-piece & 6-piece school resonance; socketed armor spells auto-counter when you take damage.' },
    },
  ],
}

export const AETHERSCRIPT_TABS = [
  {
    idx: '01',
    name: { zh: '蓝图节点图（可视化连线）', en: 'Visual Blueprint Graph' },
    tag: 'BLUEPRINT ↔ CODE',
    color: '#8cd8ff',
    desc: {
      zh: '类虚幻蓝图交互：自由拖拽节点、按类型着色的执行流（白）与数据引脚（Int / Float / Bool / Vec3）贝塞尔连线，内置「一键魔法弹 / 准星爆破 / 自定义粒子」零连线新手节点，并与右侧代码实时双向同步。',
      en: 'Unreal-style node graph with typed execution & data wires (Int/Float/Bool/Vec3), beginner one-click nodes, and live two-way sync with AetherScript source.',
    },
  },
  {
    idx: '02',
    name: { zh: 'AetherScript v4.0 多范式脚本', en: 'AetherScript v4.0 Scripting' },
    tag: 'IMPERATIVE + FUNCTIONAL',
    color: '#f0c259',
    desc: {
      zh: '除完整命令式语法、协程 fork 与自定义函数外，v4.0 引入纯函数 pure fn、一等术式闭包 action { ... }、顺序 >> / 纤程并行 ||| 组合子与 list_map / list_filter / ring_points 高阶管线，并支持与标准 .java 法术源码一键互转。',
      en: 'Combines imperative control flow & fork coroutines with pure fn, first-class action { ... } spells, >> (seq) and ||| (parallel fiber) combinators, plus one-click .java export/import.',
    },
  },
  {
    idx: '03',
    name: { zh: '纹理绘制（无底框动态 PNG）', en: 'Pixel Icon Studio' },
    tag: '16×16 / 32×32 PNG',
    color: '#d676ff',
    desc: {
      zh: '内置 16×16 与 32×32 像素画板（画笔、橡皮、油漆桶、吸色、24 步撤销、5 套预设符文），纯 Java 编码写入法术 NBT 并通过 DynamicTexture 在物品栏与手中无底框直接渲染。',
      en: 'Built-in 16×16 & 32×32 pixel editor with undo history and presets; compiles straight to PNG inside NBT and renders frameless in inventory & hand.',
    },
  },
  {
    idx: '04',
    name: { zh: '粒子、着色器、自由 3D 网格与魔法阵', en: 'VFX, Shaders, Meshes & Circles' },
    tag: 'GLSL + OBJ / BBMODEL',
    color: '#58cb8f',
    desc: {
      zh: '内置 5 套主体级着色器（星辉极光、虚空裂隙、圣阳日冕、符文矩阵、天穹辉光）与自定义 colorExpr/alphaExpr 公式；支持参数方程曲面、.obj 与 Blockbench (.bbmodel) 零重启热导入，以及多层反向旋转手绘魔法阵。',
      en: '5 built-in shaders + formula editor, hot-import of parametric surfaces, .obj & Blockbench models, draw_ribbon light trails, and multi-layer rotating magic circles.',
    },
  },
  {
    idx: '05',
    name: { zh: '前摇、按键引导与跨模组能量', en: 'Windup, Keybinds & Cross-Mod Mana' },
    tag: 'HOLD CAST + 7 RESOURCES',
    color: '#ffb03a',
    desc: {
      zh: '支持自定义唤魔者举臂前摇、任意键盘按键按下/长按引导（脚本实时监听 is_key_down / key_pressed / is_sneaking）；自动扫描本模组源力、铁魔法魔力、诡厄巫法灵魂、新生魔艺、植物魔法、经验、血祭与饱食度作为施法消耗。',
      en: 'Evoker-style windup poses, bind-any-key press/hold triggers with live script polling, and auto-detected mana across Mythwoven, Iron’s Spells, Goety, Ars Nouveau, Botania, XP, HP, and Hunger.',
    },
  },
  {
    idx: '06',
    name: { zh: 'AI 助手与 3D 断点调试器', en: 'AI Assistant & 3D Debugger' },
    tag: 'LIVE INSPECTOR',
    color: '#e0748c',
    desc: {
      zh: '内置 AI 助手自动读取服务端全部已加载模组的物品、方块、生物、音效与伤害类型本地化名称，支持多轮对话精修法术；配合内置 3D 断点调试器（测试假人、单步/单刻、变量监视）所见即所得。',
      en: 'Integrated AI assistant reads live localized mod registries for multi-turn spell iteration, paired with an in-world 3D step/tick debugger and test dummy.',
    },
  },
]

export const AETHERSCRIPT_ADVANCED = [
  {
    title: { zh: '自定义音效工坊与零重启 OGG', en: 'Custom Sound Studio & Hot OGG' },
    badge: 'OPENAL · 3-TRACK SYNTH',
    desc: {
      zh: '内置 3 轨波形合成器（正弦/三角/锯齿/方波/白噪声/钟鸣泛音 + 扫频/包络/LFO/混响，自带 7 组预设），同时支持 ≤128 KiB 外部 .ogg 内嵌 NBT 联机增量同步，或放入 config/mythwoven_sounds/ 免重启直引长段 BGM 与空间循环音效。',
      en: '3-track synthesizer with 7 presets plus zero-restart .ogg loading (embedded in NBT for ≤128 KiB SFX or streamed from config/mythwoven_sounds/ for full BGM & 3D loops).',
    },
  },
  {
    title: { zh: '可编程方块机器 & 64 骨骼 AI 构造物', en: 'Programmable Machines & 64-Bone Constructs' },
    badge: 'BLOCK_FORM · CREATURE_FORM',
    desc: {
      zh: 'block_form 支持 9 格持久容器（兼容漏斗/比较器）、原子配方、能量/流体跨方块传输、独立光强红石与 @channel 多通道事件；creature_form 支持 64 骨骼逐件绑定自由网格、3D A* 寻路、6 种阵营索敌与 before_hit 护盾改伤。',
      en: 'Build real hopper-compatible machines with energy/fluid APIs via block_form, or 64-bone AI constructs with 3D A* pathfinding and before_hit shields via creature_form.',
    },
  },
  {
    title: { zh: '零重启维度工坊 & 建筑结构 v2', en: 'Zero-Restart Dimensions & Structures v2' },
    badge: 'WORLDGEN · MULTI-BIOME',
    desc: {
      zh: '无需重启即可注入持久/临时/玩家独立副本维度，自由编写地形高度公式（如 fbm）、洞穴/矿脉/树木、4 群系真实过渡、自定义重力与 dim_init/dim_tick 后台协程；建筑结构 v2 支持 .nbt 导入与保留容器数据的实时遗迹放置。',
      en: 'Hot-inject custom dimensions with math heightmaps, up to 4 biomes, custom gravity, background dim_tick coroutines, and NBT-preserving structure placement.',
    },
  },
  {
    title: { zh: '祭坛双必选铸造 & 全模组强穿联动', en: 'Altar Forging & BMUtil Penetration' },
    badge: 'SURVIVAL BALANCED',
    desc: {
      zh: '在「魔法撰写台」周围摆放「法术撰写祭坛」，系统依据法术复杂度自动评估「祭坛材料（最多 12 件）+ 经验等级」双必选代价；自动扫描全模组 DamageType，并开放联动本体 BMUtil.forceHurt 的强穿伤害与生命操控原语。',
      en: 'Automatically prices every spell in altar materials (up to 12) + XP levels for survival balance, while supporting cross-mod DamageTypes and BMUtil armor/i-frame penetration.',
    },
  },
]

export const AETHERSCRIPT_SAMPLE = `// AetherScript v4.0 · 函数式星环连段示例
pure fn star_ring(center: Vec3, r: Float, n: Int) -> List<Vec3> {
  return ring_points(center, r, n);
}

spell "星穹双曜连斩" () {
  if on_event("cast") {
    let origin = cast_origin();
    let pts = star_ring(origin, 4.5, 6);

    // 一等术式闭包：顺序 >> 与 受控纤程并行 |||
    let ring_fx = action {
      draw_circle(origin, 4.5, "astral_aurora", 36);
      play_sound("arcane_chime", origin, 1.0, 1.15);
    };
    let volley = par_all(map_spell(pts, fn(p: Vec3) -> Spell {
      return action {
        spawn_bolt(p, look_dir(), 1.6, 12.0, #A882FF);
      };
    }));
    let finish = action {
      delay(8);
      if has_enemy(16.0) {
        let tgt = nearest_enemy_pos(16.0);
        draw_ribbon([origin, tgt], 0.35, #F0C259, 18);
        damage_typed_area(tgt, 3.5, 18.0, "minecraft:magic");
      }
    };

    cast_spell(ring_fx >> volley >> finish);
  }
}`

export const INFUSED_ORES = [
  {
    zh: '本末浸染铜',
    en: 'BenMo-Infused Copper',
    depth: { zh: '主世界 Y=0~96（石镐）', en: 'Overworld Y=0~96 (Stone Pick)' },
    sword: { zh: '7 攻（发光 + 25% 星辉追伤）', en: '7 ATK (Glow + 25% astral bonus)' },
    armor: { zh: '全套 13 护甲', en: '13 Total Armor' },
    bonus: { zh: '套装：急迫 I + 速度 I（开荒跑图挖矿神器）', en: 'Set: Haste I + Speed I (early exploration & mining)' },
    color: '#e69460',
  },
  {
    zh: '本末浸染铁',
    en: 'BenMo-Infused Iron',
    depth: { zh: '主世界 Y=-24~64（石镐）', en: 'Overworld Y=-24~64 (Stone Pick)' },
    sword: { zh: '8 攻（20% 护盾吸收）', en: '8 ATK (20% absorption proc)' },
    armor: { zh: '全套 17 护甲', en: '17 Total Armor' },
    bonus: { zh: '套装：最大生命 +2 + 减伤 8%', en: 'Set: +2 Max HP + 8% Damage Reduction' },
    color: '#cfd6e6',
  },
  {
    zh: '本末浸染金',
    en: 'BenMo-Infused Gold',
    depth: { zh: '主世界 Y=-48~32（铁镐）', en: 'Overworld Y=-48~32 (Iron Pick)' },
    sword: { zh: '6 攻 / 1.85 高攻速（增速 + 汲取经验，耐久 380）', en: '6 ATK / 1.85 fast speed (XP siphon, 380 dur)' },
    armor: { zh: '全套 13 护甲', en: '13 Total Armor' },
    bonus: { zh: '套装：猪灵中立 + 速度 I + 幸运 I + 缓慢回血', en: 'Set: Piglin neutral + Speed I + Luck I + slow regen' },
    color: '#f0c259',
  },
  {
    zh: '本末浸染钻石',
    en: 'BenMo-Infused Diamond',
    depth: { zh: '主世界 Y=-64~16（铁镐）', en: 'Overworld Y=-64~16 (Iron Pick)' },
    sword: { zh: '9 攻（命中虚弱 3 秒）', en: '9 ATK (3s Weakness on hit)' },
    armor: { zh: '全套 22 护甲', en: '22 Total Armor' },
    bonus: { zh: '套装：最大生命 +4 + 攻击 +10% + 减伤 10%', en: 'Set: +4 Max HP + 10% ATK + 10% DR' },
    color: '#6fd8ff',
  },
  {
    zh: '本末浸染下界合金',
    en: 'BenMo-Infused Netherite',
    depth: { zh: '下界 Y=8~32（钻镐）', en: 'Nether Y=8~32 (Diamond Pick)' },
    sword: { zh: '10 攻（灼烧 + 本末凋零）', en: '10 ATK (Burn + BenMo Wither)' },
    armor: { zh: '全套 22 护甲 / 14 韧性（防火）', en: '22 Armor / 14 Toughness (Fireproof)' },
    bonus: { zh: '套装：最大生命 +6 + 抗火 + 攻击 +12% + 减伤 12%', en: 'Set: +6 Max HP + Fire Res + 12% ATK + 12% DR' },
    color: '#b07cff',
  },
]

export const UPPER_BOSS_SETS = [
  { boss: { zh: '月冕守龙·白珑', en: 'Lunar Dragon · Bailong' }, id: 'lunar_dragon', gear: { zh: '月冕龙装', en: 'Lunar Dragon Armor' }, effect: { zh: '月蚀护盾与强力续航', en: 'Lunar eclipse shield & high sustain' } },
  { boss: { zh: '典藏巨蟹·小克', en: 'Clawd' }, id: 'clawd', gear: { zh: '典藏套 & 书蟹巨钳', en: 'Archive Set & Pincers' }, effect: { zh: '重甲高韧与巨钳重击，攻守兼备', en: 'Heavy carapace toughness + crushing pincer blows' } },
  { boss: { zh: '世界之鲸', en: 'World Whale' }, id: 'world_whale', gear: { zh: '星潮圣装', en: 'Astral Tide Armor' }, effect: { zh: '深海星潮庇佑与全向水域适应', en: 'Star-sea blessing & supreme aquatic adaptability' } },
  { boss: { zh: '双曜星猫', en: 'Twin Nova Cat' }, id: 'gemini_cat', gear: { zh: '双曜星仪刃 & 双曜星装', en: 'Twin Nova Blade & Armor' }, effect: { zh: '夜视、加速、减伤、受击反震引力波', en: 'Night Vision, Speed, DR, and retaliatory gravity wave' } },
  { boss: { zh: '五印灵狐', en: 'Keeper of Five Seals' }, id: 'glm_fox', gear: { zh: '五印天书法杖 & 五印法装', en: 'Five-Seal Staff & Robes' }, effect: { zh: '周期吸收护盾、减伤、反制削弱敌人', en: 'Periodic Absorption shield, DR, and enemy debuff counter' } },
  { boss: { zh: '烬翼魔兽', en: 'Cinderwing Demon' }, id: 'grok_demon', gear: { zh: '烬翼裂冕巨剑 & 烬翼魔装', en: 'Cinderwing Greatsword & Armor' }, effect: { zh: '抗火、力量 II、半血狂怒增伤与吸血', en: 'Fire Res, Strength II, sub-50% berserk boost & leech' } },
  { boss: { zh: '樱铃灵狐', en: 'Sakura Chime Fox' }, id: 'muse_fox', gear: { zh: '樱铃竖琴 & 樱铃礼装', en: 'Sakura Harp & Vestments' }, effect: { zh: '生命恢复 II、缓降、受击金铃反击回血', en: 'Regen II, Slow Falling, and retaliatory healing chimes' } },
  { boss: { zh: '枫火灵狐', en: 'Maplefire Fox' }, id: 'vibe_fox', gear: { zh: '丹枫狐火扇 & 丹枫狐装', en: 'Maplefire Fan & Armor' }, effect: { zh: '抗火、速度 II、跳跃与 30% 狐火幻影闪避', en: 'Fire Res, Speed II, Jump, and 30% mirage dodge' } },
]

export const ALL_RITUALS = [
  {
    idx: '01',
    color: '#9b7bff',
    name: { zh: '法球合成台仪式（121 枚法晶）', en: 'Spell Orb Synthesis Table (121 Crystals)' },
    tag: 'ORB TABLE · 2–5s',
    structure: { zh: '单方块「法球合成台」（自带中心 1 格 + 外圈 8 格）', en: 'Single-block Orb Crafting Table (1 center + 8 outer slots)' },
    inputs: { zh: '中心固定放 1 枚「空白源力法晶」，外圈按配方摆放材料（常规 28 枚 + 守梦者 8 枚 + 首领专属 85 枚）', en: 'Center: 1 Blank Source Crystal; Outer ring: recipe items (28 standard + 8 Dreamkeeper + 85 Boss crystals)' },
    trigger: { zh: '手持「满源力瓶」右键启动，等待 2–5 秒（守梦者/使徒固定 60 tick = 3 秒）空手取出', en: 'Right-click with a Full Source Bottle; collect after 2–5s (60 ticks = 3s for Dream/Boss)' },
    tip: { zh: '常规 28 枚支持在「法晶与法杖」页点击展开八槽图解，守梦者与首领 93 枚配方亦已全部收录。', en: 'Click any of the 28 standard crystals for its 8-slot diagram; all 93 Dream/Boss recipes are listed in the Crystals tab.' },
  },
  {
    idx: '02',
    color: '#d676ff',
    name: { zh: '幻梦聚合盆仪式（17 种花之梦核）', en: 'Dream Convergence Basin (17 Flower Cores)' },
    tag: 'DREAM BASIN · 4s',
    structure: { zh: '击败守梦者·瑟蕾娅后与和平守梦者对话获赠「幻梦聚合盆」', en: 'Received from peaceful Cereia after defeating Dream Keeper' },
    inputs: { zh: '盆中投入 1 朵指定原版花朵 + 4 份「幻梦尘」（击杀生物时用守梦者基础 3 法晶 70% 掉落 2–4 份）', en: '1 specific vanilla flower + 4 Dream Dust (70% drop 2–4 when killing mobs with starter Dream crystals)' },
    trigger: { zh: '手持「满源力瓶」右键聚合盆，引导 80 tick（4 秒）后在盆顶凝结对应花之梦核', en: 'Right-click with a Full Source Bottle; condenses the Flower Dream Core after 80 ticks (4s)' },
    tip: { zh: '下方已完整列出全部 17 种花朵与对应花之梦核的对照表（游戏内同步支持 JEI）。', en: 'See the full 17-flower table below (also integrated with JEI in-game).' },
  },
  {
    idx: '03',
    color: '#e59eff',
    name: { zh: '守梦者交易仪式（幻梦核心 + 9 高阶法晶）', en: 'Cereia Trade Ritual (Dream Core + 9 Crystals)' },
    tag: 'CEREIA TRADE · 10 OFFERS',
    structure: { zh: '花海境 / 已归顺的和平守梦者·瑟蕾娅（需已完成击败并领取聚合盆）', en: 'Peaceful Dream Keeper Cereia (unlocked after victory + receiving the basin)' },
    inputs: { zh: '首条交易：任意 3 枚花之梦核 → 1 枚「幻梦核心」；其余 9 条：指定花朵 ×N + 1 幻梦核心 + 1 对应花之梦核', en: 'Offer 0: Any 3 Flower Cores → 1 Dream Core; Offers 1–9: N Flowers + 1 Dream Core + 1 matching Flower Core' },
    trigger: { zh: '右键和平守梦者打开专属滚轮交易界面，点击条目立即成交', en: 'Right-click peaceful Cereia to open the trade GUI and click an offer to exchange' },
    tip: { zh: '全部 9 枚交易限定法晶（如梦域领域、星尘陨落、梦环爆裂）均含专属法术特效。', en: 'Unlocks 9 exclusive high-tier Dream spells including Dream Domain and Stardust Fall.' },
  },
  {
    idx: '04',
    color: '#ffd452',
    name: { zh: '印记合成台仪式（7 大派系法印）', en: 'Sigil Altar Ritual (7 School Sigils)' },
    tag: 'SIGIL ALTAR · 3s',
    structure: { zh: '1 座「印记合成台」+ 半径 8 格（高 ±2 格）内 4 座「印记合成基座」+ 2 座「印记注能台」', en: '1 Sigil Altar + 4 Sigil Pedestals + 2 Sigil Infusers within 8×2 blocks' },
    inputs: { zh: '中心放 1 枚「空白印记」（紫灵金砧板敲制）；4 基座放对应权能残片（梦幻系为任意 4 枚花之梦核）；2 注能台各放 1 枚对应灵晶且各需 ≥6 点能量', en: 'Center: 1 Blank Sigil; 4 Pedestals: 4 Authority Fragments (or 4 Flower Cores for Dream); 2 Infusers: matching Spirit Crystal (6 energy each)' },
    trigger: { zh: '手持「满源力瓶」右键中心合成台，消耗 1 瓶源力（返还玻璃瓶）并经历 60 tick（3 秒）双魔法阵与光柱仪式', en: 'Right-click altar with Full Source Bottle; 60-tick (3s) dual-circle & beam ritual' },
    tip: { zh: '每次仪式稳定产出 2 枚对应派系法印，供权能法杖释放 +40% 威力 / -50% 源力的强效瞬发法术。', en: 'Outputs 2 School Sigils per ritual, fueling +40% power / -50% mana staff casts.' },
  },
  {
    idx: '05',
    color: '#3ce8d8',
    name: { zh: '灵书祭坛仪式（12 本灵书残卷）', en: 'Spirit Tome Altar Ritual (12 Spirit Scrolls)' },
    tag: 'LINGSHU ALTAR · 3s',
    structure: { zh: '1 座「灵书祭坛」+ 半径 5 格内恰好 6 座「灵晶基柱」（齐备 6 色灵晶）+ 4 座「灵书基座」', en: '1 Spirit Tome Altar + exactly 6 Spirit Pillars (all 6 Spirit Crystals) + 4 Pedestals within radius 5' },
    inputs: { zh: '中心放 1 张「空白灵书残卷」；4 基座各放 1 种目标灵书对应材料（顺序无关）；6 基柱齐备 6 色灵晶且至少 4 枚含 ≥1 点灵晶值', en: 'Center: 1 Blank Spirit Scroll; 4 Pedestals: 4 recipe items (any order); 6 Pillars: all 6 colors with ≥4 having energy' },
    trigger: { zh: '手持「满源力瓶」右键祭坛启动 60 tick（3 秒）仪式，随机消耗 4 枚灵晶各 1 点能量', en: 'Right-click altar with Full Source Bottle; 60-tick (3s) ritual consuming 4 crystal energy' },
    tip: { zh: '繁花 / 归尘残卷每次产出 8 张，其余 10 种产出 4 张；在工作台用「8 张同类残卷围着 1 本原版书」即可合成为完整灵书！', en: 'Yields 8 scrolls for Blossom/Dust and 4 for the other 10; surround 1 vanilla Book with 8 matching scrolls to craft the complete Spirit Tome!' },
  },
  {
    idx: '06',
    color: '#6fd8ff',
    name: { zh: '核心水晶合成仪（双模式：升阶 & 定向合成）', en: 'Core Crystal Synthesizer (Dual Mode)' },
    tag: 'SYNTHESIZER · 2 MODES',
    structure: { zh: '单方块「核心水晶合成仪」（打开专属 3 槽工作界面）', en: 'Single-block Core Crystal Synthesizer (3-slot GUI)' },
    inputs: { zh: '模式一（升阶）：3 枚完全相同的 I 阶核晶 → 1 枚 II 阶（1.5×），3 枚 II 阶 → 1 枚 III 阶无瑕（2.2×）；模式二（定向合成）：1 空白核晶 + 1 对应派系印记 + 1 对应权能残片（梦幻系为花之梦核）', en: 'Mode 1 (Upgrade): 3 identical Tier I → Tier II (1.5×), 3× II → Tier III (2.2×). Mode 2 (Targeted): Blank Core Crystal + School Sigil + Authority Fragment' },
    trigger: { zh: '放入材料后右侧预览立即亮起，点击产物槽即可完成合成（模式二可定向筛选 7 大属系共 70 种 I 阶核晶）', en: 'Output appears immediately; craft or target any of the 70 Tier I Core Crystals across all 7 schools' },
    tip: { zh: '建议先用定向模式凑齐 3 枚 / 6 枚同属系共鸣，再将核心位核晶三合一升至 III 阶！', en: 'Aim for 3/6-piece school resonance first, then fuse key crystals up to Tier III.' },
  },
  {
    idx: '07',
    color: '#58cb8f',
    name: { zh: '核晶镶嵌台 & 打孔机（装备开孔与无损拆卸）', en: 'Core Crystal Table & Drilling Machine' },
    tag: 'SOCKETING · LOSSLESS',
    structure: { zh: '「打孔机」与「核心水晶镶嵌台」双工作台配合', en: 'Drilling Machine + Core Crystal Socketing Table' },
    inputs: { zh: '装备按材质/品质拥有 1–3 个孔位；可自由混嵌 70 种装备核晶或 AetherScript 原创法术印记（单件装备限 1 枚核心核晶）', en: '1–3 sockets per gear tier; mix 70 Core Crystals or custom Spell Sigils (max 1 Core crystal per piece)' },
    trigger: { zh: '打孔机：主手凿子 + 副手装备右键开孔；镶嵌台：放装备与核晶/法术印记一键镶嵌或随时无损拆出', en: 'Driller: chisel in mainhand + gear in offhand; Socketing Table inserts or extracts crystals losslessly' },
    tip: { zh: '武器/工具/弓弩/护甲镶嵌原创法术印记后，挥击、挖矿、射箭与受击都会自动触发对应术式！', en: 'Socketed custom spells auto-trigger on melee hit, block break, bow shot, and taking damage!' },
  },
  {
    idx: '08',
    color: '#b07cff',
    name: { zh: '紫灵金砧板 & 本末嵌砧（锻打与戒环掠夺）', en: 'Purple Spiritgold Anvil & Origin Inlay Anvil' },
    tag: 'ANVILS · RING INLAY',
    structure: { zh: '「紫灵金砧板」（前置核心锻打）与「本末嵌砧」（9 槽戒环融合）', en: 'Purple Spiritgold Anvil (blank forging) & Origin Inlay Anvil (9-slot ring fusion)' },
    inputs: { zh: '紫灵金砧板：空手/锤击锻造空白源力结晶、空白印记等前置载体；本末嵌砧：1 枚戒环 + 最多 8 件带属性装备/饰品', en: 'Spiritgold Anvil forges Blank Source Crystals & Blank Sigils; Origin Inlay Anvil binds up to 8 stat-bearing items into a ring' },
    trigger: { zh: '按配方摆入对应槽位并点击锻造/嵌合；本末嵌砧同一件装备最多掠夺 3 次，第 4 次会被彻底销毁', en: 'Place items and forge; Origin Inlay Anvil allows 3 extractions per item — the 4th destroys it' },
    tip: { zh: '戒环打孔若使用凿子失败会被永久锁定（木/石戒环初始满孔），高阶戒环建议用高成功率凿子。', en: 'Failed ring drilling permanently locks the ring — save high-rate chisels for endgame rings.' },
  },
  {
    idx: '09',
    color: '#e69460',
    name: { zh: '精锻台 & 装钉台（七档修补板锻造修复）', en: 'Fine Forge & Repair Table (7 Plates)' },
    tag: 'REPAIR · UP TO 100%',
    structure: { zh: '「精锻台」（铸造修补板）+「装钉台」（将修补板装钉到受损装备）', en: 'Fine Forge (smelts repair plates) + Repair Table (rivets plates onto damaged gear)' },
    inputs: { zh: '精锻台：岩浆桶 + 锻造模板 + 金属/高阶材料 → 7 档修补板（木 10% 至 下界合金 100%）；装钉台：受损装备 + 对应修补板', en: 'Fine Forge: Lava Bucket + template + material → 7 plate tiers (10%–100%); Repair Table applies plate to gear' },
    trigger: { zh: '放齐材料后直接取出修补板并在装钉台完成无附魔损耗修复', en: 'Smelt the plate, then rivet it in the Repair Table without losing enchantments' },
    tip: { zh: '比原版铁砧更省经验且不会触发「过于昂贵」，非常适合维护满附魔上界与使徒神装。', en: 'Avoids vanilla anvil “Too Expensive!” limits — ideal for maintaining heavily enchanted boss gear.' },
  },
  {
    idx: '10',
    color: '#e04853',
    name: { zh: '朝圣 / Boss 祭坛召唤仪式（10 种首领信物）', en: 'Pilgrim / Boss Altar Summoning (10 Tokens)' },
    tag: 'BOSS ALTAR · 3s / 5s CD',
    structure: { zh: '各地结构自然生成或手动搭建的「朝圣祭坛」（Boss 召唤台）', en: 'Pilgrim / Boss Altar found in structures or placed manually' },
    inputs: { zh: '手持 10 种首领召唤信物之一右键祭坛（详见下方全部 10 种信物与召唤首领对照表）', en: 'Right-click altar with any of the 10 Boss summoning tokens (full table below)' },
    trigger: { zh: '3 秒（60 tick）冲天光柱召唤仪式，完成后有 5 秒冷却；在残界/飞升幻界使用「永终信物」需二段确认召唤终局「使徒终结」', en: '3s (60-tick) beam ritual with 5s cooldown; Finale Token requires double-confirm in Remnant/Ascension Realms' },
    tip: { zh: '请提前清理祭坛周围场地并备好高阶药水与法印，召唤期间切勿远离。', en: 'Clear an arena around the altar before starting the 3-second summon.' },
  },
  {
    idx: '11',
    color: '#2ee878',
    name: { zh: '四系念柱 · 4 轮连战封神仪式', en: 'Four Thought Pillars · 4-Wave Arena Ritual' },
    tag: '4 WAVES · 45 ENEMIES',
    structure: { zh: '位于朝圣净土/四系神殿的碧翠、雷霆、血色、升阳四座「念柱」', en: 'Verdant, Lightning, Blood, and Sun Thought Pillars' },
    inputs: { zh: '空手或按提示激活对应派系念柱，开启 20 格强制结界（企图逃出结界会被立即拉回）', en: 'Activate a Thought Pillar to lock a 20-block arena barrier (pulls escaping players back in)' },
    trigger: { zh: '连续击退 4 轮信徒围攻（第 1–4 轮分别刷新 3 / 6 / 12 / 24 只，共 45 名敌人）', en: 'Survive 4 escalating waves of 3 / 6 / 12 / 24 cultists (45 total)' },
    tip: { zh: '全清后必掉对应派系「元素神格」，用于合成终局「破界挽歌弓」或解锁高阶权能！', en: 'Clearing all 4 waves awards the school’s Divine Throne for endgame crafting.' },
  },
  {
    idx: '12',
    color: '#f0c259',
    name: { zh: '天启神龛庇护/献祭 & 魔法撰写台祭坛铸造', en: 'Apocalypse Shrine & Magic Scribing Altar' },
    tag: 'SANCTUARY · SPELL FORGE',
    structure: { zh: '① 双层「天启神龛」（下层终焉祭坛基座 + 正上方天启神龛） ② 魔法撰写台 + 半径 5 格内法术撰写祭坛', en: '1) 2-block Apocalypse Shrine (Base + Shrine on top)  2) Magic Scribing Table + Offering Pedestals within radius 5' },
    inputs: { zh: '天启神龛：72 格常驻安全区，14 格内投入祭品献祭立即驱逐天启巨蟒并赐予 10 分钟「秩序庇佑」；魔法撰写台：按原创法术复杂度自动生成最多 12 件祭坛材料 + 经验等级双必选代价', en: 'Shrine: 72-block safe zone; sacrifice within 14 blocks banishes Apocalypse Serpent + 10m Order Ward. Scribing Table: up to 12 auto-priced materials + XP' },
    trigger: { zh: '天启神龛献祭即时生效；魔法撰写台摆齐祭坛材料后在工作室内点击「铸造法术」观看升华仪式', en: 'Shrine sacrifice triggers immediately; click Forge in AetherScript Studio once pedestals are stocked' },
    tip: { zh: '击杀「本末起源」后，终焉侵蚀与秩序崩塌（含齿轮 UI）都会随主线收束彻底平息！', en: 'Defeating BenMo Origin permanently ends both Finality Erosion and Order Collapse.' },
  },
]

export const BOSS_ALTAR_TOKENS = [
  { tokenZh: '守恒信物', tokenEn: 'Preserver Token', bossId: 'the_preserver', bossZh: '守恒者', bossEn: 'The Preserver', noteZh: '生灵/混沌高阶首领', noteEn: 'High-tier Living/Chaos Boss' },
  { tokenZh: '朝圣信物', tokenEn: 'Pilgrim Token', bossId: 'pilgrim_lord', bossZh: '朝圣教主', bossEn: 'Pilgrim Lord', noteZh: '朝圣净土苍白系首领', noteEn: 'Pale-school Pilgrim Boss' },
  { tokenZh: '本末信物', tokenEn: 'BenMo Token', bossId: 'ben_mo_apostle', bossZh: '本末使徒', bossEn: 'BenMo Apostle', noteZh: '残界/主线核心使徒', noteEn: 'Core Main-Story Apostle' },
  { tokenZh: '天策信物', tokenEn: 'Tiance Token', bossId: 'tiance_automaton', bossZh: '天策上械', bossEn: 'Tiance Automaton', noteZh: '苍白系机关首领', noteEn: 'Pale Automaton Boss' },
  { tokenZh: '天路信物', tokenEn: 'Heaven Gate Token', bossId: 'heavens_gatekeeper', bossZh: '天路守门员', bossEn: "Heaven's Gatekeeper", noteZh: '生灵系圣金音爆首领', noteEn: 'Living Sonic-Gold Boss' },
  { tokenZh: '苍翠神印', tokenEn: 'Verdant Seal', bossId: 'green_apostle', bossZh: '碧翠使徒', bossEn: 'Verdant Apostle', noteZh: '碧翠四使徒之一', noteEn: 'One of the Four Apostles' },
  { tokenZh: '雷霆符文', tokenEn: 'Thunder Rune', bossId: 'lighting_apostle', bossZh: '霆之使徒', bossEn: 'Lightning Apostle', noteZh: '紫霆四使徒之一', noteEn: 'One of the Four Apostles' },
  { tokenZh: '血咒徽印', tokenEn: 'Bloodcurse Sigil', bossId: 'blood_apostle', bossZh: '血之使徒', bossEn: 'Blood Apostle', noteZh: '血色四使徒之一', noteEn: 'One of the Four Apostles' },
  { tokenZh: '阳冠徽章', tokenEn: 'Suncrest Emblem', bossId: 'sun_apostle', bossZh: '太阳神使徒', bossEn: 'Sun Apostle', noteZh: '升阳四使徒之一', noteEn: 'One of the Four Apostles' },
  { tokenZh: '永终信物（勇者）', tokenEn: 'Finale Token', bossId: 'apostle_end', bossZh: '使徒终结', bossEn: 'Apostle Finale', noteZh: '残界/飞升幻界二段确认召唤', noteEn: 'Double-confirm in Remnant/Ascension' },
]

export const STAVES_AND_WEAPONS = [
  { id: 'dream_staff', zh: '幻梦法杖', en: 'Dream Staff', icon: '/img/mod/item/dream_staff.png', catZh: '梦幻法杖', bonusZh: '轮盘瞬发 · 源力 -15% · 无需法印', noteZh: '守梦者施法入门法杖，筛选戒环内梦幻系法晶' },
  { id: 'dream_scepter', zh: '梦之权杖', en: 'Dream Scepter', icon: '/img/mod/item/dream_scepter.png', catZh: '梦幻权杖', bonusZh: '轮盘瞬发 · 源力 -50% · 威力 +40%（耗 1–3 梦幻印记）', noteZh: '高阶梦幻系毕业法杖，大幅强化守梦者与幻影法晶' },
  { id: 'verdant_staff', zh: '碧翠法杖', en: 'Verdant Staff', icon: '/img/mod/item/verdant_staff.png', catZh: '五系权能杖', bonusZh: '源力 -50% · 威力 +40%（耗 1–3 碧翠印记）', noteZh: '专精碧翠系法晶与毒雾/回复术式' },
  { id: 'lightning_staff', zh: '紫霆法杖', en: 'Lightning Staff', icon: '/img/mod/item/lightning_staff.png', catZh: '五系权能杖', bonusZh: '源力 -50% · 威力 +40%（耗 1–3 紫霆印记）', noteZh: '专精紫霆系雷球、电磁脉冲与时停术式' },
  { id: 'blood_staff', zh: '血之法杖', en: 'Blood Staff', icon: '/img/mod/item/blood_staff.png', catZh: '五系权能杖', bonusZh: '源力 -50% · 威力 +40%（耗 1–3 血色印记）', noteZh: '专精血色系吸血光束、血云与环阵术式' },
  { id: 'sun_staff', zh: '升阳法杖', en: 'Sun Staff', icon: '/img/mod/item/sun_staff.png', catZh: '五系权能杖', bonusZh: '源力 -50% · 威力 +40%（耗 1–3 升阳印记）', noteZh: '专精升阳系圣火球、火雨、龙卷与煌天牢笼' },
  { id: 'pale_staff', zh: '苍白法杖', en: 'Pale Staff', icon: '/img/mod/item/pale_staff.png', catZh: '五系权能杖', bonusZh: '源力 -50% · 威力 +40%（耗 1–3 苍白印记）', noteZh: '专精苍白三首领与本末使徒专属高阶法晶' },
  { id: 'living_scepter', zh: '生灵权杖', en: 'Living Scepter', icon: '/img/mod/item/living_scepter_3d.png', catZh: '生灵权杖', bonusZh: '源力 -50% · 威力 +40%（耗 1–3 生灵印记）', noteZh: '专精生灵六大 Boss 全部 36 枚专属法晶' },
  { id: 'pilgrim_necromancer_staff', zh: '朝圣死灵法杖', en: 'Pilgrim Necromancer Staff', icon: 'pilgrim_necromancer_staff.png', catZh: '首领掉落杖', bonusZh: '耐久 1500 · 右键追踪弹 / 潜行右键三连扇形弹', noteZh: '重做后的朝圣死灵法师 100% 掉落，无需源力' },
  { id: 'glm_five_seal_staff', zh: '五印天书权杖', en: 'Five-Seal Staff', icon: '/img/mod/item/glm_five_seal_staff.png', catZh: '上界神装杖', bonusZh: '五印灵狐专属神兵 · 搭配五印法装', noteZh: '上界五印书院击败五印灵狐打造' },
  { id: 'green_bow', zh: '碧翠长弓', en: 'Verdant Bow', icon: '/img/mod/item/greebow/green_bow.png', catZh: '系别神弓', bonusZh: '高伤碧翠毒箭', noteZh: '四使徒路线碧翠系远程武器' },
  { id: 'lightning_bow', zh: '雷之弓', en: 'Lightning Bow', icon: '/img/mod/item/lightbow/lighting_bow.png', catZh: '系别神弓', bonusZh: '高速紫霆雷箭', noteZh: '四使徒路线紫霆系远程武器' },
  { id: 'blood_bow', zh: '嗜血弓', en: 'Blood Bow', icon: '/img/mod/item/bloodbow/blood_gow.png', catZh: '系别神弓', bonusZh: '吸血与高爆血箭', noteZh: '四使徒路线血色系远程武器' },
  { id: 'sun_bow', zh: '圣阳长弓', en: 'Sun Bow', icon: '/img/mod/item/the_sun/the_sun_bow.png', catZh: '系别神弓', bonusZh: '圣焰灼烧箭矢', noteZh: '四使徒路线升阳系远程武器' },
  { id: 'bone_erode_bow', zh: '锈蚀弓', en: 'Rusted Bow', icon: '/img/mod/item/bone_erode_bow.png', catZh: '特色远程', bonusZh: '已修复 3 帧完整拉弓动画 · 附带腐朽侵蚀', noteZh: '前中期可获得的腐蚀系长弓' },
  { id: 'soul_reaper_crossbow', zh: '掠魂弩', en: 'Soul Reaper Crossbow', icon: '/img/mod/item/soul_reaper_crossbow.png', catZh: '特色远程', bonusZh: '高速连装穿透魂矢', noteZh: '掠魂者/朝圣系特色强力弩' },
  { id: 'purple_ling_jin_hammer', zh: '紫灵金锤', en: 'Purple Spiritgold Hammer', icon: '/img/mod/item/purple_ling_jin_hammer.png', catZh: '核心工匠锤', bonusZh: '驱动紫灵金砧、本末嵌砧与装钉台修复', noteZh: '几乎贯穿全流程锻造与镶嵌的必备神匠工具' },
]

export const MOD_COMMANDS = [
  {
    cmd: '/apocalypsem enddecay <trigger|stop|status|setindex>',
    perm: { zh: '管理员 (OP 2)', en: 'Operator (OP 2)' },
    cat: { zh: '终焉侵蚀事件', en: 'Finality Erosion' },
    desc: {
      zh: '手动启动、停止、查询或直接设定终焉侵蚀指数（1–5 级）与持续时长（100–100000 ticks）。',
      en: 'Trigger, stop, inspect, or override Finality Erosion index (1–5) and duration.',
    },
  },
  {
    cmd: '/ordercollapse <start|stop|status|set 0-100|grace>',
    perm: { zh: '管理员 (OP 2)', en: 'Operator (OP 2)' },
    cat: { zh: '秩序崩塌事件', en: 'Order Collapse' },
    desc: {
      zh: '手动触发或平息秩序崩塌与天启巨蟒，查询当前区块稳定度/渗透值、直接设值或给予宽限保护。',
      en: 'Start/stop Order Collapse & Leviathan, inspect chunk stability, set infiltration %, or grant grace.',
    },
  },
  {
    cmd: '/aether <studio|codex|preset|cancel|subscriptions>',
    perm: { zh: '全体玩家', en: 'All Players' },
    cat: { zh: 'AetherScript 魔法编程', en: 'AetherScript Magic' },
    desc: {
      zh: '打开魔法编程工作室（studio）、以太法典（codex）、加载内置预设法术（starlight/dream/void/bolts/nova/dash）、中止失控协程（cancel）或清理事件订阅（subscriptions clear）。',
      en: 'Open Studio or Codex, spawn preset spells, cancel active spell coroutines, or clear event subscriptions.',
    },
  },
  {
    cmd: '/apocalypse <glow|pointlight|swordmode|reload|status>',
    perm: { zh: '玩家 / 管理员', en: 'Player / OP' },
    cat: { zh: '瑟蕾娅表现与客户端配置', en: 'Cereia Visuals & Config' },
    desc: {
      zh: '调整守梦者·瑟蕾娅的荧光强度（glow）、动态点光源（pointlight）、剑态切换（swordmode）并热重载配置（reload）。',
      en: 'Tune Dream Keeper Cereia glow, pointlight, swordmode, or hot-reload client config.',
    },
  },
  {
    cmd: '/apocalypsem originpower · /photon <burst|beam|spiral>',
    perm: { zh: '管理员 (OP 2)', en: 'Operator (OP 2)' },
    cat: { zh: '调试与光子特效测试', en: 'Debug & Photon VFX' },
    desc: {
      zh: '查看或调试起源权能状态（originpower）；在玩家位置测试光子爆发（burst）、光束（beam）与螺旋（spiral）粒子特效。',
      en: 'Inspect Origin Power state or spawn test Photon particle bursts, beams, and spirals.',
    },
  },
]
