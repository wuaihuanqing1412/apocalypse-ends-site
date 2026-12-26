import benmo from '../assets/item/weapon/ben_mo_chang_gong.png'
import pilgrimAxe from '../assets/item/weapon/pilgrim_axe.png'
import mojin from '../assets/item/weapon/mo_jin_chang_gong.png'
import soulCrossbow from '../assets/item/weapon/soul_reaper_crossbow.png'
import boneErode from '../assets/item/weapon/bone_erode_bow.png'
import sunBow from '../assets/item/weapon/the_sun_bow.png'
import lightningBow from '../assets/item/weapon/lighting_bow.png'
import bloodBow from '../assets/item/weapon/blood_gow.png'
import greenBow from '../assets/item/weapon/green_bow.png'
import vanillaBow from '../assets/item/weapon/bow.png'

// 生物主手武器：名称与描述按模组内实际装备（setItemSlot MAINHAND）整理
export const WEAPONS = {
  apostle: {
    icon: benmo,
    itemId: 'ben_mo_chang_gong',
    zh: '本末长弓',
    en: 'Benmo Longbow',
    descZh: '以本末之源与终末之木凝成的长弓。命中后强制扣血，并追加目标最大生命 5% 的伤害。',
    descEn: 'A longbow fused from the Source and the End. Hits force bleeding and deal 5% of the target’s max health.',
  },
  apostle_terminator: {
    icon: benmo,
    itemId: 'ben_mo_chang_gong',
    zh: '本末长弓',
    en: 'Benmo Longbow',
    descZh: '与使徒同源的长弓，终结形态拉满时箭矢会直接抹除一段血线。',
    descEn: 'The same longbow as the Apostle, drawn to its limit to erase a slice of health outright.',
  },
  sun_apostle: {
    icon: sunBow,
    itemId: 'sun_bow',
    zh: '圣阳长弓',
    en: 'Sun Bow',
    descZh: '以圣阳之光为弦。蓄力时引燃目标，落点留下持续燃烧的光斑。',
    descEn: 'Strung with sunlight; charged shots ignite the target and leave burning light at the impact.',
  },
  lightning_apostle: {
    icon: lightningBow,
    itemId: 'lightning_bow',
    zh: '雷之弓',
    en: 'Lightning Bow',
    descZh: '紫霆凝成的弓。命中时引下闪电，二阶段会连锁到附近的敌人。',
    descEn: 'A bow of violet lightning. Hits call down bolts that chain between nearby foes.',
  },
  blood_apostle: {
    icon: bloodBow,
    itemId: 'blood_bow',
    zh: '嗜血弓',
    en: 'Blood Bow',
    descZh: '箭簇由血铁铸成，命中后吸取生命并附加流血。',
    descEn: 'Its arrowheads are cast from blood-iron; hits leech life and inflict bleeding.',
  },
  verdant_apostle: {
    icon: greenBow,
    itemId: 'green_bow',
    zh: '碧翠长弓',
    en: 'Verdant Bow',
    descZh: '弓身缠绕碧翠藤蔓，命中后附加中毒与减速。',
    descEn: 'Wrapped in verdant vines; hits poison and slow the target.',
  },
  phantom_apostle: {
    icon: vanillaBow,
    zh: '弓（原版）',
    en: 'Bow (Vanilla)',
    descZh: '幻影使徒使用的是原版弓，不附带任何模组武器效果，威胁主要来自幻影与箭雨。',
    descEn: 'The Phantom Apostle wields a vanilla bow with no modded weapon effects; the threat comes from its phantoms and arrow rain.',
  },
  phantom_clone: {
    icon: vanillaBow,
    zh: '弓（原版）',
    en: 'Bow (Vanilla)',
    descZh: '分身复制本体手中的原版弓，箭矢伤害随本体当前状态变化。',
    descEn: 'The clone copies the vanilla bow held by its owner; arrow damage follows the owner’s current state.',
  },
  pilgrim: {
    icon: pilgrimAxe,
    itemId: 'pilgrim_axe',
    zh: '朝圣之斧',
    en: "Pilgrim's Axe",
    descZh: '朝圣者随身携带的斧，攻击力 15，攻速 -2.9，挖掘等级 4。',
    descEn: "The axe every pilgrim carries: 15 damage, -2.9 attack speed, tier 4 mining.",
  },
  end_skeleton: {
    icon: mojin,
    itemId: 'mo_jin_chang_gong',
    zh: '末尽长弓',
    en: 'Mojin Longbow',
    descZh: '末地骷髅的主手长弓，箭矢带有末地腐蚀。',
    descEn: 'The longbow of the End Skeleton, its arrows laced with End corrosion.',
  },
  soul_reaper: {
    icon: soulCrossbow,
    itemId: 'soul_reaper_crossbow',
    zh: '掠魂弩',
    en: 'Soul Reaper Crossbow',
    descZh: '弩身刻着掠魂的铭文，命中造成 20 点伤害并掠夺灵魂。',
    descEn: 'A crossbow inscribed with soul-reaving runes; hits deal 20 damage and steal souls.',
  },
  silent_ritemaster_nether_envoy: {
    icon: boneErode,
    itemId: 'bone_erode_bow',
    zh: '锈蚀弓',
    en: 'Bone Erode Bow',
    descZh: '以腐蚀之骨制成的弓，命中附加凋零 II，持续 30 秒。',
    descEn: 'A bow of corroded bone; hits inflict Wither II for 30 seconds.',
  },
}
