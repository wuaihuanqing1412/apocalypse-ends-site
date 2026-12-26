import React, { useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { itemIcon } from '../lib/itemIcons.js'
import { getItem, MATERIAL_NOTES } from '../data/items.js'
import { BESTIARY } from '../data/bestiary.js'

function entityName(id, zh) {
  const c = BESTIARY.find((x) => x.id === id)
  if (!c) return id
  return zh ? c.zh : c.en
}

/**
 * 物品详情：获得方式 + 配方；材料可继续点进去看来源
 */
export default function ItemModal({ data, onClose }) {
  const { lang } = useLang()
  const [stack, setStack] = useState([])

  useEffect(() => {
    setStack(data ? [data] : [])
  }, [data])

  useEffect(() => {
    if (!data) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [data, onClose])

  if (!data || stack.length === 0) return null
  const current = stack[stack.length - 1]
  const item = getItem(current.id)
  const notes = current.id ? MATERIAL_NOTES[current.id] : null
  const zh = lang === 'zh'
  const name = item ? (zh ? item.zh : item.en) : zh ? current.zh : current.en
  const sub = item ? (zh ? item.en : item.zh) : ''
  const icon = current.icon || item?.icon
    ? /^(https?:|\/|data:)/.test(current.icon || item?.icon || '')
      ? current.icon || item?.icon
      : itemIcon(current.icon || item?.icon)
    : ''
  const recipes = item?.recipes || []
  const drop = item?.sources?.find((s) => s.type === 'drop')

  const openMaterial = (ing) => {
    if (!ing?.id || ing.tag || String(ing.id).startsWith('#')) return
    setStack((prev) => [...prev, { id: ing.id, zh: ing.zh, en: ing.en }])
  }

  return (
    <div className="item-modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="item-modal__panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="item-modal__close" onClick={onClose} aria-label="close">
          ×
        </button>
        {stack.length > 1 ? (
          <button
            type="button"
            className="item-modal__back"
            onClick={() => setStack((prev) => prev.slice(0, -1))}
          >
            ← {zh ? '返回' : 'Back'}
          </button>
        ) : null}
        <header className="item-modal__head">
          {icon ? <img src={icon} alt="" /> : null}
          <div>
            <h3>{name}</h3>
            {sub ? <p>{sub}</p> : null}
          </div>
        </header>

        <section>
          <h4>{zh ? '获得方式' : 'How to obtain'}</h4>
          {drop ? (
            <p className="item-modal__line">
              {zh ? '由以下生物掉落：' : 'Dropped by: '}
              <b>{drop.entities.map((e) => entityName(e, zh)).join(' / ')}</b>
            </p>
          ) : null}
          {notes ? <p className="item-modal__line">{zh ? notes.zh : notes.en}</p> : null}
          {recipes.length > 0 ? (
            <p className="item-modal__line">
              {zh ? '通过配方合成获得（见下方配方）。' : 'Crafted from the recipe below.'}
            </p>
          ) : null}
          {!drop && !notes && recipes.length === 0 ? (
            <p className="item-modal__line item-modal__muted">
              {zh ? '暂无配方或掉落记录，可通过游戏内进度/事件获得。' : 'No recipe or drop record yet.'}
            </p>
          ) : null}
        </section>

        {recipes.map((r, i) => (
          <section key={i}>
            <h4>
              {zh ? '配方' : 'Recipe'} · {r.station}
            </h4>
            {r.type === 'crafting' ? (
              <>
                <div className="item-modal__grid">
                  {(r.grid || []).map((row, y) =>
                    [0, 1, 2].map((x) => (
                      <div className="item-modal__cell" key={`${y}-${x}`}>
                        {row[x] ? (
                          row[x].icon ? (
                            <img src={itemIcon(row[x].icon)} alt={row[x].zh} title={row[x].zh} />
                          ) : (
                            <span>{row[x].zh}</span>
                          )
                        ) : null}
                      </div>
                    )),
                  )}
                </div>
                <div className="item-modal__mats">
                  {(r.ings || []).map((ing) => (
                    <button
                      type="button"
                      key={ing.ch}
                      className={`item-modal__mat ${ing.id && !String(ing.id).startsWith('#') ? 'is-link' : ''}`}
                      onClick={() => openMaterial(ing)}
                      title={zh ? ing.zh : ing.en}
                    >
                      {ing.icon ? <img src={itemIcon(ing.icon)} alt="" /> : null}
                      <b>{ing.ch}</b> {zh ? ing.zh : ing.en}
                    </button>
                  ))}
                </div>
                <p className="item-modal__line item-modal__result">
                  {zh ? '产出' : 'Result'} {icon ? <img src={icon} alt="" /> : null} ×{r.count}
                </p>
              </>
            ) : null}
            {r.type === 'anvil' ? (
              <div className="item-modal__anvil">
                {(r.slots || []).map((s, k) => (
                  <div className="item-modal__cell" key={k} title={zh ? s.zh : s.en}>
                    {s.icon ? <img src={itemIcon(s.icon)} alt={s.zh} /> : <span>{s.zh}</span>}
                    <em>×{s.count}</em>
                  </div>
                ))}
                <span className="item-modal__arrow">→</span>
                <div className="item-modal__cell item-modal__cell--out">
                  {icon ? <img src={icon} alt="" /> : null}
                  <em>×{r.count}</em>
                </div>
              </div>
            ) : null}
            {r.type === 'jing_duan' ? (
              <div className="item-modal__mats">
                {[r.template, ...(r.materials || [])].filter(Boolean).map((m, k) => (
                  <span className="item-modal__mat" key={k}>
                    {m.icon ? <img src={itemIcon(m.icon)} alt="" /> : null}
                    {zh ? m.zh : m.en}
                  </span>
                ))}
              </div>
            ) : null}
            {r.type === 'smelting' ? (
              <p className="item-modal__line">
                {zh ? '熔炉：' : 'Furnace: '}
                {r.input.zh} → ×{r.count}
              </p>
            ) : null}
            {r.type === 'smithing' ? (
              <p className="item-modal__line">
                {zh ? '锻造台：' : 'Smithing: '}
                {r.base.zh} + {r.addition.zh}
              </p>
            ) : null}
          </section>
        ))}

        {recipes[0]?.ings?.length ? (
          <section>
            <h4>{zh ? '材料来源' : 'Material sources'}</h4>
            <ul className="item-modal__sources">
              {recipes[0].ings.map((ing) => {
                const note = ing.id && MATERIAL_NOTES[ing.id]
                const sub = ing.id && getItem(ing.id)
                const drop = sub?.sources?.find((s) => s.type === 'drop')
                let text = ''
                if (note) text = zh ? note.zh : note.en
                else if (drop) text = `${zh ? '由' : 'Dropped by '} ${drop.entities.map((e) => entityName(e, zh)).join(' / ')} ${zh ? '掉落' : ''}`
                else if (sub?.recipes?.length) text = zh ? '由配方合成（点击查看）' : 'Crafted (click to view)'
                else if (ing.vanilla) text = zh ? '原版物品（战利品/生物掉落等）' : 'Vanilla item (loot or mob drop)'
                else text = zh ? '暂无记录' : 'No record yet'
                return (
                  <li key={ing.ch}>
                    {ing.icon ? (
                      <img src={itemIcon(ing.icon)} alt="" />
                    ) : (
                      <span className="item-modal__iconEmpty" />
                    )}
                    <b>{zh ? ing.zh : ing.en}</b>
                    <span>{text}</span>
                  </li>
                )
              })}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  )
}
