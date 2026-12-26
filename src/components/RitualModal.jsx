import React, { useEffect } from 'react'
import { useLang } from '../i18n.jsx'
import { itemIcon } from '../lib/itemIcons.js'

/**
 * 法晶仪式 / 交易详情弹窗：支持全部 130 枚法晶（28 常规 + 17 守梦者 + 85 首领）
 */
export default function RitualModal({ ritual, onClose }) {
  const { lang } = useLang()

  useEffect(() => {
    if (!ritual) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [ritual, onClose])

  if (!ritual) return null
  const zh = lang === 'zh'
  const isTrade = ritual.mode === 'dream_trade'
  const ring = [0, 1, 2, 3, 'core', 4, 5, 6, 7]

  const ingredients = ritual.ingredients || []
  const mats = isTrade
    ? ritual.tradeCosts || []
    : (() => {
        const list = []
        for (const ing of ingredients) {
          const found = list.find((m) => m.id === ing.id)
          if (found) found.count += 1
          else list.push({ ...ing, count: 1 })
        }
        return list
      })()

  const subtitle = isTrade
    ? zh
      ? '守梦者·瑟蕾娅 · 专属交易配方'
      : 'Dream Keeper Cereia · Trade Offer'
    : ritual.subtitleZh
      ? zh
        ? ritual.subtitleZh
        : ritual.subtitleEn || ritual.subtitleZh
      : zh
        ? '法球合成台 · 仪式配方'
        : 'Spell Orb Synthesis Table · Ritual'

  return (
    <div className="item-modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="item-modal__panel item-modal__panel--wide" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="item-modal__close" onClick={onClose} aria-label="close">
          ×
        </button>
        <header className="item-modal__head">
          {ritual.resultIcon ? <img src={itemIcon(ritual.resultIcon)} alt="" /> : null}
          <div>
            <h3>{zh ? ritual.zh : ritual.en}</h3>
            <p>{subtitle}</p>
          </div>
        </header>

        <div className="ritual-detail">
          <section>
            <h4>{isTrade ? (zh ? '守梦者交易公式' : 'Trade formula') : zh ? '法球合成台摆放' : 'Ritual layout'}</h4>

            {isTrade ? (
              <>
                <div className="ritual-trade-flow">
                  {mats.map((m, idx) => (
                    <React.Fragment key={m.id}>
                      {idx > 0 ? <span className="ritual-trade-op">+</span> : null}
                      <div className="ritual-trade-slot" title={zh ? m.zh : m.en}>
                        {m.icon ? (
                          <img src={itemIcon(m.icon)} alt={m.zh} />
                        ) : (
                          <span>{m.zh.slice(0, 2)}</span>
                        )}
                        <em>×{m.count}</em>
                      </div>
                    </React.Fragment>
                  ))}
                  <span className="ritual-trade-op ritual-trade-op--arrow">→</span>
                  <div className="ritual-trade-slot ritual-trade-slot--out" title={zh ? ritual.zh : ritual.en}>
                    {ritual.resultIcon ? <img src={itemIcon(ritual.resultIcon)} alt={ritual.zh} /> : null}
                    <em>×1</em>
                  </div>
                </div>
                <p className="item-modal__line item-modal__muted" style={{ marginTop: 12 }}>
                  {zh
                    ? '击败守梦者·瑟蕾娅并领取「幻梦聚合盆」后，右键和平形态守梦者打开专属交易界面点击即可兑换。花之梦核由原版花朵 + 4 幻梦尘在聚合盆凝聚；幻梦核心可用任意 3 枚花之梦核向守梦者兑换。'
                    : 'After defeating Cereia and receiving the Dream Convergence Basin, right-click her peaceful form to exchange. Condense Flower Dream Cores in the basin and trade any 3 for a Dream Core.'}
                </p>
              </>
            ) : (
              <>
                <div className="ritual-ring ritual-ring--modal">
                  {ring.map((slot, i) =>
                    slot === 'core' ? (
                      <div
                        className="ritual-cell ritual-cell--core"
                        key={i}
                        title={zh ? '空白源力结晶' : 'Blank Source Crystal'}
                      >
                        <img src={itemIcon('fashu/kongbaifajing.png')} alt="" />
                      </div>
                    ) : (
                      <div
                        className={`ritual-cell ${ingredients[slot] ? '' : 'ritual-cell--empty'}`}
                        key={i}
                        title={ingredients[slot] ? (zh ? ingredients[slot].zh : ingredients[slot].en) : zh ? '空槽' : 'Empty'}
                      >
                        {ingredients[slot] ? (
                          ingredients[slot].icon ? (
                            <img src={itemIcon(ingredients[slot].icon)} alt={ingredients[slot].zh} />
                          ) : (
                            <span>{ingredients[slot].zh.slice(0, 2)}</span>
                          )
                        ) : null}
                      </div>
                    ),
                  )}
                </div>
                <p className="item-modal__line item-modal__muted">
                  {zh
                    ? '中心放入 1 枚「空白源力结晶」，外圈八格按下方清单放入材料（摆放位置不限，多余槽位留空即可）。摆齐后手持「满源力瓶」右键启动，等待 2–5 秒（守梦者/首领法晶固定 3 秒）空手取出。'
                    : 'Center: 1 Blank Source Crystal. Place the materials below anywhere in the 8 outer slots, then right-click with a Full Source Bottle and collect after 2–5s (3s for Dream/Boss).'}
                </p>
              </>
            )}
          </section>

          <section className="ritual-info">
            <h4>{zh ? '法晶功能' : 'Function'}</h4>
            <p className="item-modal__line">{zh ? ritual.descZh : ritual.descEn}</p>

            <h4>{zh ? '施法消耗' : 'Casting cost'}</h4>
            <p className="item-modal__line">
              {ritual.mana > 0 ? (
                <>
                  <b className="ritual-cost">{ritual.mana}</b> {zh ? '点起源之源' : 'Source'}
                </>
              ) : (
                <>{zh ? '无固定消耗（持续/特殊）' : 'No fixed cost (channeled/special)'}</>
              )}
            </p>

            <h4>{zh ? '冷却' : 'Cooldown'}</h4>
            <p className="item-modal__line">
              {ritual.cooldown > 0 ? (
                <>
                  <b className="ritual-cost">{(ritual.cooldown / 20).toFixed(1)}s</b>
                  {' · '}
                  {ritual.cooldown} tick
                </>
              ) : (
                <>{zh ? '无冷却' : 'None'}</>
              )}
            </p>
          </section>
        </div>

        <section>
          <h4>{isTrade ? (zh ? '所需交易材料' : 'Required trade items') : zh ? '仪式材料清单' : 'Materials'}</h4>
          <ul className="item-modal__sources ritual-mats">
            {mats.map((ing) => (
              <li key={ing.id}>
                {ing.icon ? (
                  <img src={itemIcon(ing.icon)} alt="" />
                ) : (
                  <span className="item-modal__iconEmpty" />
                )}
                <b>{zh ? ing.zh : ing.en}</b>
                <span>×{ing.count}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
