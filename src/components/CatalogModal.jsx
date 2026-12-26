import React, { useEffect } from 'react'
import { useLang } from '../i18n.jsx'
import { recipesFor } from '../data/catalog.js'

export default function CatalogModal({ entry, onClose, onOpen }) {
  const { lang } = useLang()

  useEffect(() => {
    if (!entry) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [entry, onClose])

  if (!entry) return null
  const zh = lang === 'zh'
  const { produced, used } = recipesFor(entry.id)

  const RecipeRow = ({ r, showGrid }) => (
    <div className="catalog-modal-rec">
      <div className="catalog-modal-rec__top">
        <span className="catalog-recipe__type">{zh ? r.typeLabel.zh : r.typeLabel.en}</span>
        <button type="button" className="catalog-modal-rec__out" onClick={() => onOpen(r.result)}>
          {r.result.icon ? <img src={r.result.icon} alt="" loading="lazy" /> : null}
          <b>
            {zh ? r.result.zh : r.result.en}
            {r.count > 1 ? ` ×${r.count}` : ''}
          </b>
        </button>
      </div>

      {showGrid && r.grid ? (
        <div className="item-modal__grid" style={{ margin: '10px 0' }}>
          {r.grid.map((row, y) =>
            [0, 1, 2].map((x) => {
              const cell = row[x]
              return (
                <button
                  type="button"
                  className="item-modal__cell"
                  key={`${y}-${x}`}
                  title={cell ? (zh ? cell.zh : cell.en) : ''}
                  onClick={() => cell && onOpen(cell)}
                  disabled={!cell}
                >
                  {cell ? (
                    cell.icon ? (
                      <img src={cell.icon} alt={cell.zh} />
                    ) : (
                      <span>{cell.zh.slice(0, 2)}</span>
                    )
                  ) : null}
                </button>
              )
            }),
          )}
        </div>
      ) : null}

      {r.note ? <p className="catalog-modal-rec__note">{r.note}</p> : null}

      <div className="item-modal__mats">
        {r.ingredients.map((ing, i) => (
          <button
            type="button"
            className="item-modal__mat is-link"
            key={`${ing.id}-${i}`}
            onClick={() => onOpen(ing)}
            title={zh ? ing.zh : ing.en}
          >
            {ing.icon ? <img src={ing.icon} alt="" loading="lazy" /> : null}
            <span>{zh ? ing.zh : ing.en}</span>
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <div className="item-modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="item-modal__panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="item-modal__close" onClick={onClose} aria-label="close">
          ×
        </button>
        <header className="item-modal__head">
          {entry.icon ? <img src={entry.icon} alt="" /> : null}
          <div>
            <h3>{zh ? entry.zh : entry.en}</h3>
            <p>
              {entry.id} · {entry.type}
            </p>
          </div>
        </header>

        <section>
          <h4>{zh ? '合成 / 仪式获取方式' : 'Produced by'}</h4>
          {produced.length ? (
            produced.map((r) => <RecipeRow r={r} key={r.id} showGrid />)
          ) : (
            <p className="item-modal__line item-modal__muted">{zh ? '暂无合成配方（可通过生物掉落、世界结构或事件获取）。' : 'No recipe.'}</p>
          )}
        </section>

        <section>
          <h4>{zh ? '作为材料参与配方' : 'Used in'}</h4>
          {used.length ? (
            used.slice(0, 24).map((r) => <RecipeRow r={r} key={r.id} showGrid={false} />)
          ) : (
            <p className="item-modal__line item-modal__muted">{zh ? '没有配方使用它。' : 'Not used by any recipe.'}</p>
          )}
        </section>
      </div>
    </div>
  )
}
