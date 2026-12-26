import React from 'react'
import { useLang } from '../i18n.jsx'

/**
 * 可视化仪式祭坛与多方块结构摆放蓝图（顶视图 / 正视图 / 侧视图）
 * 所有坐标、半径与方块数量均严格对齐模组源码。
 */

const BLUEPRINTS = [
  {
    id: 'lingshu',
    view: { zh: '俯视图 · 扫描半径 ≤ 5 格', en: 'Top View · Radius ≤ 5 blocks' },
    title: { zh: '① 灵书祭坛 · 6 色基柱 + 4 基座摆放', en: '1. Spirit Tome Altar · 6 Pillars + 4 Pedestals' },
    color: '#3ce8d8',
    note: {
      zh: '以「灵书祭坛」为中心 5×5×5 范围内必须恰好有 6 座「灵晶基柱」（各插 1 枚不同颜色灵晶：苍翠/烈焰/太阳/寒冰/天空/魔法）和 4 座「灵书基座」（顺序无关）。中心放「空白灵书残卷」，手持「满源力瓶」右键启动 3 秒仪式！',
      en: 'Within radius 5 of the Spirit Tome Altar, place exactly 6 Spirit Pillars (all 6 distinct Spirit Crystals) and 4 Pedestals (any order). Put 1 Blank Spirit Scroll in the center and right-click with a Full Source Bottle.',
    },
    grid: [
      ['.', '.', 'P1', '.', 'P2', '.', '.'],
      ['.', 'B', '.', '.', '.', 'B', '.'],
      ['P6', '.', '.', '.', '.', '.', 'P3'],
      ['.', '.', '.', 'C', '.', '.', '.'],
      ['P5', '.', '.', '.', '.', '.', 'P4'],
      ['.', 'B', '.', '.', '.', 'B', '.'],
      ['.', '.', '.', '.', '.', '.', '.'],
    ],
    cells: {
      C: { label: '坛', titleZh: '灵书祭坛（中心：放空白灵书残卷）', bg: '#1d4d4f', border: '#3ce8d8', fg: '#ffffff' },
      B: { label: '座', titleZh: '灵书基座 ×4（放 4 件配方材料）', bg: '#2c2548', border: '#c49bff', fg: '#f0e6ff' },
      P1: { label: '翠', titleZh: '灵晶基柱：苍翠灵晶', bg: '#123d28', border: '#2ee878', fg: '#8cffba' },
      P2: { label: '焰', titleZh: '灵晶基柱：烈焰灵晶', bg: '#4a1c17', border: '#ff5e3a', fg: '#ffb099' },
      P3: { label: '阳', titleZh: '灵晶基柱：太阳灵晶', bg: '#4d3b10', border: '#ffd452', fg: '#ffec9e' },
      P4: { label: '冰', titleZh: '灵晶基柱：寒冰灵晶', bg: '#103c4d', border: '#4de8ff', fg: '#b5f7ff' },
      P5: { label: '空', titleZh: '灵晶基柱：天空灵晶', bg: '#193252', border: '#87ceeb', fg: '#d6f0ff' },
      P6: { label: '魔', titleZh: '灵晶基柱：魔法灵晶', bg: '#37174d', border: '#d676ff', fg: '#f2c9ff' },
    },
    legend: [
      { code: '坛', color: '#3ce8d8', zh: '灵书祭坛 ×1（中心放空白残卷）', en: 'Spirit Tome Altar ×1 (Blank Scroll)' },
      { code: '座', color: '#c49bff', zh: '灵书基座 ×4（放 4 件对应材料）', en: 'Pedestals ×4 (4 recipe items)' },
      { code: '翠焰阳冰空魔', color: '#ffd452', zh: '灵晶基柱 ×6（必须齐备 6 色灵晶）', en: 'Spirit Pillars ×6 (all 6 colors)' },
    ],
  },
  {
    id: 'sigil',
    view: { zh: '俯视图 · 水平 ≤ 8 格 / 高 ±2 格', en: 'Top View · Horiz ≤ 8 / Vert ±2' },
    title: { zh: '② 印记合成台 · 4 基座 + 2 注能台摆放', en: '2. Sigil Altar · 4 Pedestals + 2 Infusers' },
    color: '#ffd452',
    note: {
      zh: '中心「印记合成台」放 1 枚「空白印记」；周围 4 座「印记合成基座」各放 1 枚同派系权能残片（梦幻系放任意 4 枚花之梦核）；2 座「印记注能台」各插 1 枚对应派系灵晶且能量 ≥6。手持「满源力瓶」右键中心激活，3 秒产出 2 枚法印！',
      en: 'Center: 1 Blank Sigil. Surround with 4 Sigil Pedestals (4 fragments or 4 flower cores) and 2 Sigil Infusers (matching Spirit Crystal with ≥6 energy). Trigger with a Full Source Bottle for 2 Sigils.',
    },
    grid: [
      ['.', '.', '.', 'I', '.', '.', '.'],
      ['.', 'S', '.', '.', '.', 'S', '.'],
      ['.', '.', '.', '.', '.', '.', '.'],
      ['.', '.', '.', 'A', '.', '.', '.'],
      ['.', '.', '.', '.', '.', '.', '.'],
      ['.', 'S', '.', '.', '.', 'S', '.'],
      ['.', '.', '.', 'I', '.', '.', '.'],
    ],
    cells: {
      A: { label: '印', titleZh: '印记合成台（中心：放空白印记）', bg: '#4d3a12', border: '#ffd452', fg: '#fff2be' },
      S: { label: '基', titleZh: '印记合成基座 ×4（放 4 权能残片/花之梦核）', bg: '#2e1d4a', border: '#b784ff', fg: '#e9d8ff' },
      I: { label: '注', titleZh: '印记注能台 ×2（插对应灵晶，各耗 6 点）', bg: '#153a4d', border: '#6fd8ff', fg: '#c9f0ff' },
    },
    legend: [
      { code: '印', color: '#ffd452', zh: '印记合成台 ×1（放 1 空白印记）', en: 'Sigil Altar ×1 (1 Blank Sigil)' },
      { code: '基', color: '#b784ff', zh: '印记合成基座 ×4（放 4 权能残片/花核）', en: 'Sigil Pedestal ×4 (4 fragments/cores)' },
      { code: '注', color: '#6fd8ff', zh: '印记注能台 ×2（各需对应灵晶 ≥6 点）', en: 'Sigil Infuser ×2 (≥6 crystal energy)' },
    ],
  },
  {
    id: 'scribing',
    view: { zh: '俯视图 · 扫描半径 ≤ 5 格', en: 'Top View · Radius ≤ 5 blocks' },
    title: { zh: '③ 魔法撰写台 · 周边法术撰写祭坛摆放', en: '3. Magic Scribing Table · Offering Pedestals' },
    color: '#9b7bff',
    note: {
      zh: '以「魔法撰写台」为中心 5 格内环绕摆放 6–12 座「法术撰写祭坛」。在工作室内编写/导入法术后，系统按复杂度自动计算所需材料（最多 12 件）与经验等级，摆满祭坛点击铸造即可生成原创法术印记！',
      en: 'Ring the Magic Scribing Table with 6–12 Offering Pedestals within 5 blocks. Stock the auto-evaluated materials (up to 12) and click Forge in AetherScript Studio with XP.',
    },
    grid: [
      ['.', 'O', '.', 'O', '.', 'O', '.'],
      ['O', '.', '.', '.', '.', '.', 'O'],
      ['.', '.', '.', '.', '.', '.', '.'],
      ['O', '.', '.', 'M', '.', '.', 'O'],
      ['.', '.', '.', '.', '.', '.', '.'],
      ['O', '.', '.', '.', '.', '.', 'O'],
      ['.', 'O', '.', 'O', '.', 'O', '.'],
    ],
    cells: {
      M: { label: '台', titleZh: '魔法撰写台（右键打开 AetherScript 工作室）', bg: '#322059', border: '#b388ff', fg: '#ffffff' },
      O: { label: '祭', titleZh: '法术撰写祭坛（最多 12 座，放置铸造材料）', bg: '#1a2342', border: '#6fa8ff', fg: '#cfe3ff' },
    },
    legend: [
      { code: '台', color: '#b388ff', zh: '魔法撰写台 ×1（打开魔法编程工作室）', en: 'Magic Scribing Table ×1 (Studio UI)' },
      { code: '祭', color: '#6fa8ff', zh: '法术撰写祭坛 ×6–12（半径 5 格内自动扫描）', en: 'Offering Pedestals ×6–12 (radius 5)' },
    ],
  },
  {
    id: 'canjie_portal',
    view: { zh: '正视图 · 5 宽 × 6 高竖向门框', en: 'Front View · 5W × 6H Frame' },
    title: { zh: '④ 混沌残界传送门框架搭建', en: '4. Chaos Remnant Portal Frame' },
    color: '#e05a7a',
    note: {
      zh: '沿 X 或 Z 轴竖直搭建 5 宽 × 6 高门框：外框全部使用「残界飞升石」，底部正中一格替换为「残界飞升核心」，中间保持 3×4 共 12 格空气。手持「残界刻印」右键核心即可点燃（需已集齐十二徽记或十二灵书方可安全通行）。',
      en: 'Build a vertical 5×6 frame of Remnant Ascension Stone with the Remnant Ascension Core in the bottom center and a 3×4 air interior. Right-click the core with a Remnant Imprint to ignite.',
    },
    grid: [
      ['F', 'F', 'F', 'F', 'F'],
      ['F', 'P', 'P', 'P', 'F'],
      ['F', 'P', 'P', 'P', 'F'],
      ['F', 'P', 'P', 'P', 'F'],
      ['F', 'P', 'P', 'P', 'F'],
      ['F', 'F', 'N', 'F', 'F'],
    ],
    cells: {
      F: { label: '石', titleZh: '残界飞升石 ×17', bg: '#2a2236', border: '#9c89b8', fg: '#e5dcf5' },
      N: { label: '核', titleZh: '残界飞升核心 ×1（手持残界刻印右键激活）', bg: '#5c1f35', border: '#ff6b8b', fg: '#ffd6e0' },
      P: { label: '门', titleZh: '内部 3×4 空气（点燃后变为残界传送门）', bg: 'rgba(196, 70, 128, 0.22)', border: 'rgba(255, 118, 168, 0.5)', fg: '#ff9eb8' },
    },
    legend: [
      { code: '石', color: '#9c89b8', zh: '残界飞升石 ×17（外框）', en: 'Remnant Ascension Stone ×17' },
      { code: '核', color: '#ff6b8b', zh: '残界飞升核心 ×1（底中，残界刻印右键激活）', en: 'Remnant Ascension Core ×1 (ignite here)' },
      { code: '门', color: '#ff9eb8', zh: '内部 3×4 空气 → 激活为传送门', en: '3×4 air interior → portal' },
    ],
  },
  {
    id: 'shrine',
    view: { zh: '正视图 · 双层竖直叠放', en: 'Front View · 2-Block Vertical Stack' },
    title: { zh: '⑤ 天启神龛双层摆放 & 秩序庇护圈', en: '5. Apocalypse Shrine 2-Block Stack' },
    color: '#f0c259',
    note: {
      zh: '下方放置 1 格「终焉祭坛基座」，正上方紧贴放置 1 格「天启神龛」并右键激活！激活后展开半径 72 格的绝对安全秩序区；秩序崩塌时在 14 格内击杀任意非玩家生物献祭，立即驱逐天启巨蟒并获 10 分钟「秩序庇佑」。',
      en: 'Place the Finality Altar Base on the bottom and stack the Apocalypse Shrine directly on top, then right-click to activate a 72-block Order sanctuary (kill any mob within 14 blocks to banish the Serpent).',
    },
    grid: [
      ['.', '.', 'T', '.', '.'],
      ['.', '.', 'U', '.', '.'],
      ['R', 'R', 'G', 'R', 'R'],
    ],
    cells: {
      T: { label: '龛', titleZh: '天启神龛（叠在基座正上方，右键激活）', bg: '#4f3a10', border: '#f0c259', fg: '#fff3c4' },
      U: { label: '基', titleZh: '终焉祭坛基座（必须在神龛正下方）', bg: '#262b45', border: '#8fa6e8', fg: '#dce6ff' },
      G: { label: '地', titleZh: '地面方块', bg: '#161926', border: '#3e4663', fg: '#8c95b0' },
      R: { label: '圈', titleZh: '14 格献祭圈 / 72 格绝对安全区', bg: 'rgba(240, 194, 89, 0.1)', border: 'rgba(240, 194, 89, 0.35)', fg: '#f0c259' },
    },
    legend: [
      { code: '龛', color: '#f0c259', zh: '天启神龛（上层，右键激活）', en: 'Apocalypse Shrine (top, right-click)' },
      { code: '基', color: '#8fa6e8', zh: '终焉祭坛基座（下层必需）', en: 'Finality Altar Base (bottom required)' },
      { code: '圈', color: '#f0c259', zh: '14 格献祭驱蟒 · 72 格秩序安全区', en: '14m sacrifice · 72m safe zone' },
    ],
  },
  {
    id: 'orb_basin',
    view: { zh: '单方块交互槽位图解', en: 'Single-Block Slot Layout' },
    title: { zh: '⑥ 法球合成台（1+8） & 幻梦聚合盆（1+4）', en: '6. Orb Table (1+8) & Dream Basin (1+4)' },
    color: '#d676ff',
    note: {
      zh: '法球合成台与幻梦聚合盆均为单方块仪式台（无需额外基座）：法球台先用满源力瓶激活，中心放 1 枚空白源力结晶、外圈 8 槽摆齐材料，再以满源力瓶右键凝聚 121 种法晶；聚合盆中央放 1 朵原版花、四周放 4 份幻梦尘，满源力瓶右键 4 秒凝聚 17 种花之梦核！',
      en: 'Both are self-contained single-block stations: Orb Table uses 1 Blank Source Crystal + 8 ring slots + Full Source Bottle (121 crystals); Dream Basin uses 1 flower + 4 Dream Dust + Full Source Bottle (17 cores).',
    },
    grid: [
      ['E', 'E', 'E', '.', '.', 'D', '.'],
      ['E', 'O', 'E', '.', 'D', 'F', 'D'],
      ['E', 'E', 'E', '.', '.', 'D', '.'],
    ],
    cells: {
      O: { label: '核', titleZh: '法球台中心：1× 空白源力结晶', bg: '#2d2354', border: '#9b7bff', fg: '#ffffff' },
      E: { label: '材', titleZh: '法球台外圈 8 槽：配方材料', bg: '#161b33', border: '#5c6fa3', fg: '#c8d6f5' },
      F: { label: '花', titleZh: '聚合盆中央：1× 指定原版花朵', bg: '#471a4d', border: '#e58aff', fg: '#ffe3ff' },
      D: { label: '尘', titleZh: '聚合盆四方：4× 幻梦尘', bg: '#281838', border: '#b366e0', fg: '#e9c4ff' },
    },
    legend: [
      { code: '核/材', color: '#9b7bff', zh: '左侧：法球合成台（1 空白结晶 + 8 外圈槽）', en: 'Left: Orb Table (1 Blank + 8 outer)' },
      { code: '花/尘', color: '#e58aff', zh: '右侧：幻梦聚合盆（1 花朵 + 4 幻梦尘）', en: 'Right: Dream Basin (1 flower + 4 dust)' },
    ],
  },
]

export function BlueprintCard({ bp, lang }) {
  const cols = bp.grid[0].length
  return (
    <div className="panel blueprint-card" style={{ '--st': bp.color }}>
      <div className="blueprint-card__head">
        <span className="prog-card__tag">{lang === 'zh' ? bp.view.zh : bp.view.en}</span>
        <h4>{lang === 'zh' ? bp.title.zh : bp.title.en}</h4>
      </div>
      <div className="blueprint-card__body">
        <div
          className="blueprint-grid"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(26px, 34px))` }}
          aria-label={lang === 'zh' ? bp.title.zh : bp.title.en}
        >
          {bp.grid.flatMap((row, r) =>
            row.map((code, c) => {
              const meta = bp.cells[code]
              return (
                <div
                  key={`${r}-${c}`}
                  className={`blueprint-cell ${meta ? 'is-block' : 'is-empty'}`}
                  title={meta ? meta.titleZh : ''}
                  style={
                    meta
                      ? { background: meta.bg, borderColor: meta.border, color: meta.fg }
                      : undefined
                  }
                >
                  {meta ? meta.label : ''}
                </div>
              )
            }),
          )}
        </div>
        <div className="blueprint-info">
          <ul className="blueprint-legend">
            {bp.legend.map((lg, i) => (
              <li key={i}>
                <b style={{ borderColor: lg.color, color: lg.color }}>{lg.code}</b>
                <span>{lang === 'zh' ? lg.zh : lg.en}</span>
              </li>
            ))}
          </ul>
          <p>{lang === 'zh' ? bp.note.zh : bp.note.en}</p>
        </div>
      </div>
    </div>
  )
}

export default function AltarBlueprints({ onlyId }) {
  const { lang } = useLang()
  const list = onlyId ? BLUEPRINTS.filter((b) => b.id === onlyId) : BLUEPRINTS
  return (
    <div className={onlyId ? 'blueprint-single' : 'blueprint-list'}>
      {list.map((bp) => (
        <BlueprintCard key={bp.id} bp={bp} lang={lang} />
      ))}
    </div>
  )
}
