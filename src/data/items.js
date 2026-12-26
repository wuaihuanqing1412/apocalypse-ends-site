import raw from './items.json'

export const ITEMS = raw.items

// 徽记材料/忆痕大多没有配方或掉落表，获取规则来自事件追踪器
export const MATERIAL_NOTES = {
  yingyong_shi: {
    zh: '佩戴「烬灭神光·起源徽记」时，剑类武器耐久耗尽被销毁，有 50% 概率掉落 1 个。',
    en: 'With the Ember-Extinguishing Sigil equipped, a sword breaking on durability has a 50% chance to drop one.',
  },
  fenyong_yinji: {
    zh: '佩戴起源徽记累计击杀 150 只生物后获得。',
    en: 'Awarded after 150 kills while wearing the Origin Sigil.',
  },
  gangyi_yinji: {
    zh: '佩戴起源徽记累计承受 100 次伤害后获得。',
    en: 'Awarded after taking damage 100 times while wearing the Origin Sigil.',
  },
  yuluo_yinhen: {
    zh: '佩戴起源徽记完成 3 次高空落地：从 y=200 以上落到 y=-40 以下。',
    en: 'Awarded for 3 high-altitude landings from above y=200 down to below y=-40 with the Origin Sigil.',
  },
  qunshou_yinhen: {
    zh: '佩戴起源徽记累计繁殖 50 只动物后获得。',
    en: 'Awarded after breeding 50 animals while wearing the Origin Sigil.',
  },
  canshi_yinhen: {
    zh: '佩戴起源徽记累计食用 28 种不同食物后获得。',
    en: 'Awarded after eating 28 different kinds of food while wearing the Origin Sigil.',
  },
  menghuan_yinhen: {
    zh: '佩戴起源徽记累计喂养 10 只濒死生物后获得。',
    en: 'Awarded after feeding 10 near-death mobs while wearing the Origin Sigil.',
  },
  shengming_yinhen: {
    zh: '佩戴起源徽记累计种下 100 棵树后获得。',
    en: 'Awarded after planting 100 trees while wearing the Origin Sigil.',
  },
  shengming_zhong: {
    zh: '佩戴起源徽记累计种植 200 株植物后获得。',
    en: 'Awarded after planting 200 plants while wearing the Origin Sigil.',
  },
  bumie_yinhen: {
    zh: '佩戴起源徽记连续存活 15 个游戏日（360000 tick）后获得。',
    en: 'Awarded for surviving 15 in-game days (360000 ticks) with the Origin Sigil.',
  },
  pojie_yinhen: {
    zh: '佩戴起源徽记在亮度 ≤ 4 的环境中连续存活 3 个游戏日（72000 tick）后获得。',
    en: 'Awarded for surviving 3 in-game days (72000 ticks) at light level 4 or below with the Origin Sigil.',
  },
  gangyan: {
    zh: '佩戴起源徽记累计获得 50 级经验后获得。',
    en: 'Awarded after gaining 50 experience levels with the Origin Sigil.',
  },
  zhongyan_yinhen: {
    zh: '击败幻影使徒后作为奖励获得。',
    en: 'Awarded as a reward for defeating the Phantom Apostle.',
  },
  ascended_feather: {
    zh: '由飞升幻影掉落。',
    en: 'Dropped by Ascended Phantoms.',
  },
  mingxiang_lieyang: {
    zh: '通过回响/鸣响系列事件获得（对应鸣响徽记进度）。',
    en: 'Obtained through the echo/resonance event chain tied to the Echo Badge.',
  },
  sui_hun: {
    zh: '佩戴起源徽记击杀生物时，有 10% 概率掉落。',
    en: '10% chance to drop when killing a mob while wearing the Origin Sigil.',
  },
  huanmeng_suipian: {
    zh: '佩戴起源徽记击杀末影龙时掉落 4 个。',
    en: 'Drops 4 when the Ender Dragon is killed while wearing the Origin Sigil.',
  },
  canpo_furen: {
    zh: '佩戴起源徽记时，非木凿的斧类武器耐久耗尽碎裂，有 20% 概率获得。',
    en: '20% chance when a non-wooden axe breaks on durability while wearing the Origin Sigil.',
  },
}

export function getItem(id) {
  if (!id) return null
  return ITEMS[id] || null
}

export function itemSourceText(item) {
  if (!item) return null
  if (item.sources?.some((s) => s.type === 'drop')) {
    const ents = item.sources.find((s) => s.type === 'drop').entities
    return { type: 'drop', entities: ents }
  }
  return null
}
