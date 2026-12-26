import { asset } from './assets.js'

// 物品图标通过 Vite 导入（带 hash），避免 public 目录在 dev server 中漏文件
const modules = import.meta.glob('../assets/item/**/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
})

const iconMap = {}
for (const [filePath, url] of Object.entries(modules)) {
  const key = filePath.replace('../assets/item/', '')
  iconMap[key] = url
}

/** @param {string} key 例如 'ring/wood_ring.png' 或 '/img/mod/item/...' */
export function itemIcon(key) {
  if (!key) return ''
  if (/^(https?:|data:)/.test(key)) return key
  if (key.startsWith('/img/')) return asset(key.slice(1))
  if (key.startsWith('img/')) return asset(key)
  return iconMap[key] || ''
}

export const ITEM_ICON_COUNT = Object.keys(iconMap).length
