import React, { useEffect } from 'react'
import { useLang } from '../i18n.jsx'
import { itemIcon } from '../lib/itemIcons.js'

const SCHOOL_SYNTH = {
  verdant: {
    zh: '碧翠系',
    en: 'Verdant',
    color: '#2ee878',
    sigilZh: '碧翠印记',
    sigilEn: 'Verdant Sigil',
    sigilIcon: '/img/mod/item/verdant_sigil.png',
    fragZh: '碧翠权能残片',
    fragEn: 'Verdant Authority Fragment',
    fragIcon: '/img/mod/item/verdant_authority_fragment.png',
  },
  lightning: {
    zh: '紫霆系',
    en: 'Lightning',
    color: '#9a44ff',
    sigilZh: '紫霆印记',
    sigilEn: 'Lightning Sigil',
    sigilIcon: '/img/mod/item/lightning_sigil.png',
    fragZh: '紫霆权能残片',
    fragEn: 'Lightning Authority Fragment',
    fragIcon: '/img/mod/item/lightning_authority_fragment.png',
  },
  blood: {
    zh: '血色系',
    en: 'Blood',
    color: '#e04853',
    sigilZh: '血色印记',
    sigilEn: 'Blood Sigil',
    sigilIcon: '/img/mod/item/blood_sigil.png',
    fragZh: '血色权能残片',
    fragEn: 'Blood Authority Fragment',
    fragIcon: '/img/mod/item/blood_authority_fragment.png',
  },
  sun: {
    zh: '升阳系',
    en: 'Sun',
    color: '#ffd452',
    sigilZh: '升阳印记',
    sigilEn: 'Sun Sigil',
    sigilIcon: '/img/mod/item/sun_sigil.png',
    fragZh: '升阳权能残片',
    fragEn: 'Sun Authority Fragment',
    fragIcon: '/img/mod/item/sun_authority_fragment.png',
  },
  pale: {
    zh: '苍白系',
    en: 'Pale',
    color: '#dce6fa',
    sigilZh: '苍白印记',
    sigilEn: 'Pale Sigil',
    sigilIcon: '/img/mod/item/pale_sigil.png',
    fragZh: '苍白权能残片',
    fragEn: 'Pale Authority Fragment',
    fragIcon: '/img/mod/item/pale_authority_fragment.png',
  },
  dream: {
    zh: '梦幻系',
    en: 'Dream',
    color: '#d676ff',
    sigilZh: '梦幻印记',
    sigilEn: 'Dream Sigil',
    sigilIcon: '/img/mod/item/dream_sigil.png',
    fragZh: '任意花之梦核',
    fragEn: 'Any Flower Dream Core',
    fragIcon: '/img/mod/item/floating_dream_core.png',
  },
  living: {
    zh: '生灵系',
    en: 'Living',
    color: '#3ce8d8',
    sigilZh: '生灵印记',
    sigilEn: 'Living Sigil',
    sigilIcon: '/img/mod/item/living_sigil.png',
    fragZh: '生灵精华',
    fragEn: 'Living Essence',
    fragIcon: '/img/mod/item/living_essence.png',
  },
}

const SLOT_TEXT = {
  weapon: { zh: '武器槽（剑 / 斧 / 三叉戟 / 法杖）', en: 'Weapon (Sword / Axe / Trident / Staff)' },
  armor: { zh: '防具槽（头盔 / 胸甲 / 护腿 / 靴子 / 盾牌）', en: 'Armor & Shield' },
  universal: { zh: '通用槽（武器 / 工具 / 护甲均可）', en: 'Universal (Weapons / Tools / Armor)' },
  core: { zh: '核心槽（单件装备限嵌 1 枚核心核晶）', en: 'Core Slot (Max 1 Core crystal per piece)' },
}

export default function CoreCrystalModal({ crystal, onClose }) {
  const { lang } = useLang()

  useEffect(() => {
    if (!crystal) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [crystal, onClose])

  if (!crystal) return null
  const zh = lang === 'zh'
  const sc = SCHOOL_SYNTH[crystal.school] || SCHOOL_SYNTH.verdant
  const slotInfo = SLOT_TEXT[crystal.slot] || SLOT_TEXT.universal

  return (
    <div className="item-modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="item-modal__panel item-modal__panel--wide" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="item-modal__close" onClick={onClose} aria-label="close">
          ×
        </button>
        <header className="item-modal__head">
          {crystal.icon ? <img src={itemIcon(crystal.icon)} alt="" /> : null}
          <div>
            <h3>{zh ? crystal.zh : crystal.en}</h3>
            <p style={{ color: sc.color }}>
              {zh ? sc.zh : sc.en} · {zh ? slotInfo.zh : slotInfo.en}
            </p>
          </div>
        </header>

        <section>
          <h4>{zh ? '核晶效果与阶位倍率' : 'Crystal Effect & Tier Scaling'}</h4>
          <p className="item-modal__line">{crystal.descZh}</p>
          <div className="crystal-tier-pills">
            <span style={{ borderColor: '#e6e8f2' }}>I 阶 · 微光 <b>1.0×</b></span>
            <span style={{ borderColor: '#6fd8ff' }}>II 阶 · 凝华 <b>1.5×</b></span>
            <span style={{ borderColor: '#f0c259' }}>III 阶 · 无瑕 <b>2.2×</b></span>
          </div>
        </section>

        <section>
          <h4>{zh ? '核心水晶合成仪 · 模式一：定向凝聚 I 阶核晶' : 'Core Crystal Synthesizer · Mode 1: Targeted Synthesis'}</h4>
          <div className="ritual-trade-flow">
            <div className="ritual-trade-slot" title={zh ? '空白核心水晶' : 'Blank Core Crystal'}>
              <img src={itemIcon('blank_core_crystal.png')} alt="" />
              <em>×1</em>
            </div>
            <span className="ritual-trade-op">+</span>
            <div className="ritual-trade-slot" title={zh ? sc.sigilZh : sc.sigilEn}>
              <img src={itemIcon(sc.sigilIcon)} alt="" />
              <em>×1</em>
            </div>
            <span className="ritual-trade-op">+</span>
            <div className="ritual-trade-slot" title={zh ? sc.fragZh : sc.fragEn}>
              <img src={itemIcon(sc.fragIcon)} alt="" />
              <em>×1</em>
            </div>
            <span className="ritual-trade-op ritual-trade-op--arrow">→</span>
            <div className="ritual-trade-slot ritual-trade-slot--out" title={zh ? crystal.zh : crystal.en}>
              {crystal.icon ? <img src={itemIcon(crystal.icon)} alt="" /> : null}
              <em>I 阶</em>
            </div>
          </div>
          <p className="item-modal__line item-modal__muted" style={{ marginTop: 10 }}>
            {zh
              ? `放入「空白核心水晶」+「${sc.sigilZh}」+「${sc.fragZh}」，在核心水晶合成仪内定向选择「${crystal.zh}」即可凝聚 I 阶成品。`
              : `Combine 1 Blank Core Crystal + 1 ${sc.sigilEn} + 1 ${sc.fragEn} in the Core Crystal Synthesizer to mint Tier I ${crystal.en}.`}
          </p>
        </section>

        <section>
          <h4>{zh ? '核心水晶合成仪 · 模式二：三合一无损升阶' : 'Core Crystal Synthesizer · Mode 2: 3-to-1 Tier Upgrade'}</h4>
          <div className="ritual-trade-flow">
            {[0, 1, 2].map((k) => (
              <React.Fragment key={k}>
                {k > 0 ? <span className="ritual-trade-op">+</span> : null}
                <div className="ritual-trade-slot" title={zh ? crystal.zh : crystal.en}>
                  {crystal.icon ? <img src={itemIcon(crystal.icon)} alt="" /> : null}
                  <em>I/II</em>
                </div>
              </React.Fragment>
            ))}
            <span className="ritual-trade-op ritual-trade-op--arrow">→</span>
            <div className="ritual-trade-slot ritual-trade-slot--out" title={zh ? crystal.zh : crystal.en}>
              {crystal.icon ? <img src={itemIcon(crystal.icon)} alt="" /> : null}
              <em>II/III</em>
            </div>
          </div>
          <p className="item-modal__line item-modal__muted" style={{ marginTop: 10 }}>
            {zh
              ? '3 枚完全相同的 I 阶核晶 → 1 枚 II 阶（1.5×）；3 枚 II 阶 → 1 枚 III 阶无瑕（2.2×）。在「核心水晶镶嵌台」支持随时无损镶嵌与拆卸！'
              : 'Fuse 3 identical Tier I crystals into Tier II (1.5×), or 3× Tier II into Tier III Flawless (2.2×). Insert or remove losslessly at the Core Crystal Table!'}
          </p>
        </section>
      </div>
    </div>
  )
}
