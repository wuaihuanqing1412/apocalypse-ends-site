import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CatalogModal from './CatalogModal.jsx'
import { useLang } from '../i18n.jsx'
import { CATALOG_ITEMS, CATALOG_BLOCKS, CATALOG_RECIPES } from '../data/catalog.js'
import { BESTIARY } from '../data/bestiary.js'
import { avatarUrl } from '../lib/avatars.js'

const RECIPE_FILTERS = [
  { id: 'all', zh: '全部配方', en: 'All' },
  { id: 'crafting', zh: '工作台（有序/无序）', en: 'Crafting', types: ['minecraft:crafting_shaped', 'minecraft:crafting_shapeless'] },
  { id: 'lingshu', zh: '灵书祭坛', en: 'Spirit Altar', types: ['apocalypse_ends:lingshu_altar'] },
  { id: 'sigil', zh: '印记合成台', en: 'Sigil Altar', types: ['apocalypse_ends:sigil_altar'] },
  { id: 'orb', zh: '法球合成台', en: 'Orb Table', types: ['apocalypse_ends:orb_crafting'] },
  { id: 'dream', zh: '幻梦盆 / 交易', en: 'Dream Basin & Trade', types: ['apocalypse_ends:dream_basin', 'apocalypse_ends:dream_trade'] },
  { id: 'forge', zh: '精锻 / 紫灵金砧 / 锻造', en: 'Forge / Anvil / Smithing', types: ['apocalypse_ends:jing_duan', 'apocalypse_ends:purple_ling_jin_anvil', 'minecraft:smithing_transform'] },
  { id: 'smelt', zh: '熔炉 / 高炉', en: 'Smelting', types: ['minecraft:smelting', 'minecraft:blasting'] },
]

/**
 * 模组资料浏览：物品 / 方块 / 配方（支持按配方类型筛选与 3×3 详情弹窗）
 */
export default function CatalogBrowser({ mode = 'items', query: outerQuery }) {
  const { lang } = useLang()
  const zh = lang === 'zh'
  const [query, setQuery] = useState('')
  const [recipeFilter, setRecipeFilter] = useState('all')
  const [active, setActive] = useState(null)
  const q = (outerQuery ?? query).trim().toLowerCase()

  const list = mode === 'blocks' ? CATALOG_BLOCKS : CATALOG_ITEMS
  const filtered = useMemo(() => {
    if (!q) return list
    return list.filter((x) => `${x.zh} ${x.en} ${x.id}`.toLowerCase().includes(q))
  }, [list, q])

  const recipes = useMemo(() => {
    const f = RECIPE_FILTERS.find((x) => x.id === recipeFilter)
    return CATALOG_RECIPES.filter((r) => {
      if (f?.types && !f.types.includes(r.type)) return false
      if (!q) return true
      return `${r.result.zh} ${r.result.en} ${r.id} ${r.note || ''} ${r.ingredients.map((i) => `${i.zh} ${i.en}`).join(' ')}`
        .toLowerCase()
        .includes(q)
    })
  }, [q, recipeFilter])

  return (
    <div className="catalog-browser">
      <div className="catalog-toolbar">
        <input
          type="search"
          className="archive-search"
          value={query}
          onChange={(e) => setQuery(e.target.value.slice(0, 80))}
          maxLength={80}
          placeholder={zh ? '搜索名称 / 材料 / 英文 / ID（如：灵书、祭坛、浸染、印记）' : 'Search name / material / id'}
          aria-label={zh ? '搜索资料' : 'Search archive'}
          autoComplete="off"
          spellCheck={false}
        />
        <span className="catalog-count">
          {mode === 'recipes' ? recipes.length : filtered.length} {zh ? '条' : 'entries'}
        </span>
      </div>

      {mode === 'recipes' && (
        <div className="filter-pills" style={{ marginBottom: 18 }}>
          {RECIPE_FILTERS.map((f) => (
            <button
              type="button"
              key={f.id}
              className={`filter-pill ${recipeFilter === f.id ? 'is-on' : ''}`}
              onClick={() => setRecipeFilter(f.id)}
            >
              {zh ? f.zh : f.en}
            </button>
          ))}
        </div>
      )}

      {mode === 'recipes' ? (
        <div className="catalog-recipes">
          {recipes.map((r) => (
            <button
              type="button"
              className="catalog-recipe"
              key={r.id}
              onClick={() => setActive(r.result)}
            >
              <span className="catalog-recipe__type">{zh ? r.typeLabel.zh : r.typeLabel.en}</span>
              <span className="catalog-recipe__mats">
                {r.ingredients.slice(0, 8).map((ing, i) => (
                  <span className="catalog-recipe__mat" key={`${ing.id}-${i}`} title={zh ? ing.zh : ing.en}>
                    {ing.icon ? <img src={ing.icon} alt="" loading="lazy" /> : <i>{ing.zh.slice(0, 1)}</i>}
                  </span>
                ))}
              </span>
              <span className="catalog-recipe__out">
                {r.result.icon ? (
                  <img src={r.result.icon} alt="" loading="lazy" />
                ) : (
                  <i className="catalog-recipe__glyph">{r.result.zh.slice(0, 1)}</i>
                )}
                <b>
                  {zh ? r.result.zh : r.result.en}
                  {r.count > 1 ? ` ×${r.count}` : ''}
                </b>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="catalog-grid">
          {filtered.map((entry) => {
            const bestiary = mode === 'blocks' ? null : BESTIARY.find((c) => c.id === entry.id)
            const icon = mode === 'entities' ? avatarUrl(entry.id) : entry.icon
            const inner = (
              <>
                <span className="catalog-card__icon">
                  {icon ? <img src={icon} alt="" loading="lazy" /> : <i>{entry.zh.slice(0, 1)}</i>}
                </span>
                <b>{zh ? entry.zh : entry.en}</b>
                <small>{entry.id}</small>
              </>
            )
            return bestiary ? (
              <Link
                className="catalog-card"
                key={`${entry.type}-${entry.id}`}
                to={`/bestiary?id=${entry.id}`}
                title={zh ? '查看 3D 图鉴' : 'Open 3D bestiary'}
              >
                {inner}
              </Link>
            ) : (
              <button
                type="button"
                className="catalog-card"
                key={`${entry.type}-${entry.id}`}
                onClick={() => setActive(entry)}
              >
                {inner}
              </button>
            )
          })}
        </div>
      )}

      {(mode === 'recipes' ? recipes.length : filtered.length) === 0 && (
        <p className="catalog-empty">{zh ? '没有匹配的条目。' : 'No matching entries.'}</p>
      )}

      <CatalogModal entry={active} onClose={() => setActive(null)} onOpen={setActive} />
    </div>
  )
}
