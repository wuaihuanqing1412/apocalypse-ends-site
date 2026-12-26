// 数据完整性校验：node scripts/validate.mjs
// 检查图鉴字段、阵营引用、图标文件是否存在、中英文案是否齐全。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { BESTIARY } from '../src/data/bestiary.js'
import { FACTIONS } from '../src/data/factions.js'
import { SYSTEM_CARDS, RINGS, CHISELS, PLATES, ORBS, TRINKETS, LINGSHU } from '../src/data/systems.js'
import { REVERSALS, DIMENSIONS, ACTS, CURSES } from '../src/data/story.js'
import { GALLERY } from '../src/data/site.js'
import { MODELS } from '../src/data/models.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const errors = []
const warns = []

const factionIds = new Set(FACTIONS.map((f) => f.id))
const tiers = new Set(['final', 'boss', 'apostle', 'elite', 'mob'])
const ids = new Set()

const hasBoth = (v) =>
  v && typeof v === 'object' && typeof v.zh === 'string' && typeof v.en === 'string' && v.zh.length && v.en.length

for (const c of BESTIARY) {
  const tag = `bestiary:${c.id || '(no id)'}`
  if (!c.id) errors.push(`${tag} 缺少 id`)
  if (ids.has(c.id)) errors.push(`${tag} id 重复`)
  ids.add(c.id)
  if (!c.zh || !c.en) errors.push(`${tag} 缺少中/英文名`)
  if (!factionIds.has(c.faction)) errors.push(`${tag} 未知阵营 ${c.faction}`)
  if (!tiers.has(c.tier)) errors.push(`${tag} 未知等级 ${c.tier}`)
  if (c.hp != null && typeof c.hp !== 'number') errors.push(`${tag} hp 不是数字`)
  if (!c.lore || !hasBoth(c.lore)) errors.push(`${tag} lore 缺少双语`)
  if (!Array.isArray(c.abilities) || c.abilities.length === 0) errors.push(`${tag} 没有 abilities`)
  for (const a of c.abilities || []) {
    if (!hasBoth(a)) errors.push(`${tag} 有一条 ability 缺少双语`)
  }
  for (const p of c.phases || []) if (!hasBoth(p)) errors.push(`${tag} 有一条 phase 缺少双语`)
  for (const d of c.drops || []) if (!hasBoth(d)) errors.push(`${tag} 有一条 drop 缺少双语`)
  if (c.notes && !hasBoth(c.notes)) errors.push(`${tag} notes 缺少双语`)
  if (c.tex && !fs.existsSync(path.join(publicDir, 'img/entity', c.tex))) {
    warns.push(`${tag} 贴图不存在: img/entity/${c.tex}`)
  }
}

for (const [id, list] of [
  ['systemCards', SYSTEM_CARDS.map((s) => s.icon)],
  ['rings', RINGS.map((r) => r.icon)],
  ['chisels', CHISELS.map((c) => c.icon)],
  ['plates', PLATES.map((p) => p.icon)],
  ['orbs', ORBS.map((o) => o.icon)],
  ['trinkets', TRINKETS.map((t) => t.icon)],
  ['reversals', REVERSALS.map((r) => r.icon)],
  ['lingshu', LINGSHU.map((l) => l.icon)],
]) {
  for (const icon of list) {
    if (!fs.existsSync(path.join(root, 'src/assets/item', icon))) errors.push(`${id} 图标不存在: src/assets/item/${icon}`)
  }
}

for (const g of GALLERY) {
  if (!fs.existsSync(path.join(publicDir, g.src.replace(/^\.\//, '')))) errors.push(`画廊图片不存在: ${g.src}`)
}

for (const d of DIMENSIONS) for (const b of d.biomes || []) if (!b.seal) errors.push(`dimension ${d.id} 缺少神印名`)
for (const a of ACTS) if (!a.steps?.length) errors.push(`act ${a.num} 没有步骤`)
if (CURSES.length !== 12) errors.push(`诅咒数量应为 12，实际 ${CURSES.length}`)
if (REVERSALS.length !== 12) errors.push(`子徽记数量应为 12，实际 ${REVERSALS.length}`)
if (LINGSHU.length !== 12) errors.push(`十二灵书数量应为 12，实际 ${LINGSHU.length}`)

// 3D 模型：必须有对应图鉴条目、geo 文件与贴图
for (const [id, model] of Object.entries(MODELS)) {
  if (!ids.has(id)) errors.push(`models:${id} 在图鉴里不存在`)
  if (!fs.existsSync(path.join(publicDir, 'img/entity', model.tex))) {
    errors.push(`models:${id} 贴图不存在: img/entity/${model.tex}`)
  }
  if (model.kind === 'geo' && !fs.existsSync(path.join(publicDir, 'models/geo', model.geo))) {
    errors.push(`models:${id} geo 文件不存在: models/geo/${model.geo}`)
  }
}

const factionCounts = FACTIONS.map((f) => `${f.zh} ${BESTIARY.filter((c) => c.faction === f.id).length}`)
console.log(`图鉴条目: ${BESTIARY.length}`)
console.log(`3D 模型: ${Object.keys(MODELS).length}`)
console.log(`阵营分布: ${factionCounts.join(' / ')}`)
if (warns.length) {
  console.log('\n警告:')
  warns.forEach((w) => console.log(' -', w))
}
if (errors.length) {
  console.error('\n错误:')
  errors.forEach((e) => console.error(' -', e))
  process.exit(1)
}
console.log('\n校验通过。')
