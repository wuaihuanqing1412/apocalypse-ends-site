import raw from './catalog.json'
import zh from './mod-lang-zh.json'
import en from './mod-lang-en.json'
import icons from './asset-manifest.json'
import { asset } from '../lib/assets.js'
import { itemIcon } from '../lib/itemIcons.js'

const bare = (id) => String(id || '').replace(/^#/, '').replace(/^[a-z0-9_]+:/, '')
const pretty = (id) => bare(id).replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

// 常用原版材料的中文名（模组语言文件不含原版键）
const VANILLA_ZH = {
  stick: '木棍',
  book: '书',
  paper: '纸',
  string: '线',
  feather: '羽毛',
  flint: '燧石',
  coal: '煤炭',
  charcoal: '木炭',
  gunpowder: '火药',
  redstone: '红石',
  glowstone: '荧石',
  glass: '玻璃',
  leather: '皮革',
  bone: '骨头',
  bone_meal: '骨粉',
  iron_ingot: '铁锭',
  gold_ingot: '金锭',
  copper_ingot: '铜锭',
  netherite_ingot: '下界合金锭',
  netherite_scrap: '下界合金碎片',
  diamond: '钻石',
  emerald: '绿宝石',
  amethyst_shard: '紫水晶碎片',
  echo_shard: '回响碎片',
  nether_star: '下界之星',
  blaze_rod: '烈焰棒',
  blaze_powder: '烈焰粉',
  ghast_tear: '恶魂之泪',
  ender_pearl: '末影珍珠',
  ender_eye: '末影之眼',
  experience_bottle: '附魔之瓶',
  totem_of_undying: '不死图腾',
  golden_apple: '金苹果',
  enchanted_golden_apple: '附魔金苹果',
  golden_carrot: '金胡萝卜',
  apple: '苹果',
  wheat: '小麦',
  wheat_seeds: '小麦种子',
  oak_planks: '橡木木板',
  oak_log: '橡木原木',
  cobblestone: '圆石',
  stone: '石头',
  iron_block: '铁块',
  gold_block: '金块',
  diamond_block: '钻石块',
  netherite_block: '下界合金块',
  iron_sword: '铁剑',
  diamond_sword: '钻石剑',
  diamond_pickaxe: '钻石镐',
  shield: '盾牌',
  trident: '三叉戟',
  lightning_rod: '避雷针',
  dispenser: '发射器',
  hopper: '漏斗',
  bell: '钟',
  skeleton_skull: '骷髅头颅',
  wither_skeleton_skull: '凋灵骷髅头颅',
  zombie_head: '僵尸头颅',
  sculk_catalyst: '幽匿催发体',
  amethyst_block: '紫水晶块',
  moss_block: '苔藓块',
  moss_carpet: '覆地苔藓',
  blue_ice: '蓝冰',
  packed_ice: '浮冰',
  snow_block: '雪块',
  vine: '藤蔓',
  grass: '草',
  magma_block: '岩浆块',
  water_bucket: '水桶',
  milk_bucket: '奶桶',
  lava_bucket: '熔岩桶',
  potion: '水瓶',
  flowers: '任意花朵',
  leaves: '任意树叶',
  planks: '任意木板',
  logs: '任意原木',
  oak_sapling: '橡树树苗',
  spruce_sapling: '云杉树苗',
  birch_sapling: '白桦树苗',
  jungle_sapling: '丛林树苗',
  acacia_sapling: '金合欢树苗',
  dark_oak_sapling: '深色橡树树苗',
  mangrove_propagule: '红树胎生苗',
  cherry_sapling: '樱花树苗',
  red_mushroom: '蘑菇',
  quartz: '下界石英',
  quartz_block: '石英块',
  obsidian: '黑曜石',
  crying_obsidian: '哭泣的黑曜石',
  soul_sand: '灵魂沙',
  soul_soil: '灵魂土',
  soul_lantern: '灵魂灯笼',
  fire_charge: '火焰弹',
  dragon_breath: '龙息',
  dragon_egg: '龙蛋',
  phantom_membrane: '幻翼膜',
  prismarine_shard: '海晶碎片',
  prismarine_crystals: '海晶砂粒',
  sea_lantern: '海晶灯',
  pointed_dripstone: '滴水石锥',
  lapis_lazuli: '青金石',
  redstone_block: '红石块',
  copper_block: '铜块',
  glowstone_dust: '萤石粉',
  chain: '锁链',
  piston: '活塞',
  spider_eye: '蜘蛛眼',
  fermented_spider_eye: '发酵蛛眼',
  slime_ball: '黏液球',
  sugar: '糖',
  nether_wart: '下界疣',
  glass_bottle: '玻璃瓶',
  enchanting_table: '附魔台',
  anvil: '铁砧',
  dandelion: '蒲公英',
  poppy: '虞美人',
  blue_orchid: '兰花',
  allium: '绒球葱',
  azure_bluet: '蓝花美耳草',
  red_tulip: '红色郁金香',
  orange_tulip: '橙色郁金香',
  white_tulip: '白色郁金香',
  pink_tulip: '粉红色郁金香',
  oxeye_daisy: '滨菊',
  cornflower: '矢车菊',
  lily_of_the_valley: '铃兰',
  wither_rose: '凋灵玫瑰',
  torchflower: '火把花',
  sunflower: '向日葵',
  peony: '牡丹',
  lilac: '丁香',
}

function nameOf(type, id, fallback) {
  const key = `${type}.apocalypse_ends.${id}`
  return zh[key] || fallback || VANILLA_ZH[id] || pretty(id)
}
function enOf(type, id, fallback) {
  const key = `${type}.apocalypse_ends.${id}`
  return en[key] || fallback || pretty(id)
}

const manifestIcon = (type, id) => (icons[type] && icons[type][id] ? asset(icons[type][id]) : '')

function iconFromSrc(src) {
  if (!src || typeof src !== 'string') return ''
  const marker = '/textures/'
  const i = src.indexOf(marker)
  if (i === -1) return ''
  return asset(`img/mod/${src.slice(i + marker.length)}`)
}

const mapItems = (list, type) =>
  (list || []).map((it) => {
    const id = bare(it.id)
    return {
      id,
      type,
      zh: nameOf(type, id, it.name),
      en: enOf(type, id, it.en),
      icon: iconFromSrc(it.src) || manifestIcon(type, id) || manifestIcon('sprite', id),
      raw: it,
    }
  })

// 物品表里混入了弓/弩的拉弓、装填等模型状态，不是独立物品
const VARIANT = /(_pulling_\d+|_pull_\d+|_charged|_fired|_firework|_standby)$/i
const dedupe = (list) => {
  const seen = new Set()
  return list.filter((x) => {
    if (VARIANT.test(x.id) || seen.has(x.id)) return false
    seen.add(x.id)
    return true
  })
}

export const CATALOG_ITEMS = dedupe(mapItems(raw.items, 'item'))
export const CATALOG_BLOCKS = dedupe(mapItems(raw.blocks, 'block'))
export const CATALOG_ENTITIES = dedupe(mapItems(raw.entities, 'entity'))

const itemById = Object.fromEntries(CATALOG_ITEMS.map((x) => [x.id, x]))
const blockById = Object.fromEntries(CATALOG_BLOCKS.map((x) => [x.id, x]))
const entityById = Object.fromEntries(CATALOG_ENTITIES.map((x) => [x.id, x]))

const vanillaIcon = (id) => manifestIcon('vanilla', id)

export function resolveEntry(id) {
  const key = bare(id)
  const hit = itemById[key] || blockById[key] || entityById[key]
  if (hit) return hit
  return {
    id: key,
    type: 'unknown',
    zh:
      zh[`item.apocalypse_ends.${key}`] ||
      zh[`block.apocalypse_ends.${key}`] ||
      zh[`entity.apocalypse_ends.${key}`] ||
      VANILLA_ZH[key] ||
      pretty(key),
    en:
      en[`item.apocalypse_ends.${key}`] ||
      en[`block.apocalypse_ends.${key}`] ||
      en[`entity.apocalypse_ends.${key}`] ||
      pretty(key),
    icon:
      manifestIcon('item', key) ||
      manifestIcon('block', key) ||
      manifestIcon('sprite', key) ||
      vanillaIcon(key),
    raw: null,
  }
}

const TYPE_LABEL = {
  'minecraft:crafting_shaped': { zh: '有序合成', en: 'Shaped crafting' },
  'minecraft:crafting_shapeless': { zh: '无序合成', en: 'Shapeless crafting' },
  'minecraft:smelting': { zh: '熔炉', en: 'Furnace' },
  'minecraft:blasting': { zh: '高炉', en: 'Blast furnace' },
  'minecraft:smithing_transform': { zh: '锻造台', en: 'Smithing table' },
  'apocalypse_ends:jing_duan': { zh: '精锻台', en: 'Fine forge' },
  'apocalypse_ends:purple_ling_jin_anvil': { zh: '紫灵金砧', en: 'Spiritgold anvil' },
  'apocalypse_ends:orb_crafting': { zh: '法球合成台', en: 'Spell orb table' },
  'apocalypse_ends:lingshu_altar': { zh: '灵书祭坛', en: 'Spirit Tome altar' },
  'apocalypse_ends:sigil_altar': { zh: '印记合成台', en: 'Sigil altar' },
  'apocalypse_ends:dream_basin': { zh: '幻梦聚合盆', en: 'Dream basin' },
  'apocalypse_ends:dream_trade': { zh: '守梦者交易', en: 'Cereia trade' },
}

export const CATALOG_RECIPES = (raw.recipes || []).map((r) => {
  const result = resolveEntry(r.result)
  return {
    id: r.id,
    result,
    count: r.count || 1,
    type: r.type,
    typeLabel: TYPE_LABEL[r.type] || { zh: '合成', en: 'Crafting' },
    ingredients: (r.ingredients || []).map((id) => resolveEntry(id)),
    grid: r.grid ? r.grid.map((row) => row.map((id) => (id ? resolveEntry(id) : null))) : null,
    note: r.note || '',
  }
})

export const CATALOG_STATS = {
  items: CATALOG_ITEMS.length,
  blocks: CATALOG_BLOCKS.length,
  entities: CATALOG_ENTITIES.length,
  recipes: CATALOG_RECIPES.length,
  models: (raw.models || []).length,
  animations: (raw.animations || []).length,
}

export function recipesFor(id) {
  const key = bare(id)
  return {
    produced: CATALOG_RECIPES.filter((r) => r.result.id === key),
    used: CATALOG_RECIPES.filter((r) => r.ingredients.some((x) => x.id === key)),
  }
}

export function entityLink(id) {
  return entityById[bare(id)] ? bare(id) : null
}
