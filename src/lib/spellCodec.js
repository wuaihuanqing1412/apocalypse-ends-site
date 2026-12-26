/**
 * 浏览器与服务端共用的 AetherScript / Mythwoven Magic 四格式法术编解码器
 * 与模组内 SpellShareCodec.java / SpellProject.java / AetherJavaTranspiler.java 交换格式对应：
 *  1) AETHER1:<Base64Url(GZIP(JSON))> 剪贴板分享码
 *  2) .aether.json 便携法术包（JSON，可与 AETHER1: 双向无损互转）
 *  3) .java 统一 Java 法术 SDK 源码
 *  4) .aether 纯 AetherScript v4.0 脚本源码
 */

export const SHARE_PREFIX = 'AETHER1:'
export const MAX_PAYLOAD_BYTES = 768 * 1024 // 与 SpellShareCodec.MAX_SHARE_CODE_CHARS 一致

export const TRIGGER_LABELS = {
  0: { zh: '法术印记 / 法典右键', en: 'Sigil / Codex Right-Click' },
  1: { zh: '挥动武器 / 物品', en: 'Weapon / Item Swing' },
  2: { zh: '攻击命中生物', en: 'Melee Hit Entity' },
  3: { zh: '工具破坏方块', en: 'Tool Break Block' },
  4: { zh: '弓弩发射瞬间', en: 'Bow / Crossbow Shoot' },
  5: { zh: '寄存箭矢 · 命中触发', en: 'Arrow Imbued · On Hit' },
  6: { zh: '寄存箭矢 · 飞行脉冲', en: 'Arrow Imbued · In Flight' },
  7: { zh: '键盘按键 · 按下', en: 'Keybind · Press' },
  8: { zh: '键盘按键 · 长按引导', en: 'Keybind · Hold Channel' },
}

export const FORMAT_META = {
  aether_json: { zh: '.aether.json 法术包', en: '.aether.json Package', ext: '.aether.json', color: '#9b7bff' },
  aether_code: { zh: 'AETHER1 分享码', en: 'AETHER1 Share Code', ext: '.aether.json', color: '#d676ff' },
  java: { zh: '.java 法术源码', en: '.java Spell SDK', ext: '.java', color: '#f0c259' },
  aether: { zh: '.aether 纯脚本', en: '.aether Script', ext: '.aether', color: '#3ce8d8' },
}

function base64UrlToBytes(token) {
  let b64 = token.replace(/-/g, '+').replace(/_/g, '/')
  while (b64.length % 4 !== 0) b64 += '='
  const bin = atob(b64)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

function bytesToBase64Url(bytes) {
  let bin = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

async function gunzipToString(bytes) {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('当前浏览器不支持原生 GZIP 解压（请使用新版 Chrome / Edge / Firefox / Safari）')
  }
  const ds = new DecompressionStream('gzip')
  const stream = new Blob([bytes]).stream().pipeThrough(ds)
  const reader = stream.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let result = '', size = 0
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) return result + decoder.decode()
      size += value.byteLength
      if (size > MAX_PAYLOAD_BYTES) throw new Error('解压后的法术超过 768 KiB 上限')
      result += decoder.decode(value, { stream: true })
    }
  } finally {
    await reader.cancel().catch(() => {})
  }
}

async function gzipStringToBytes(text) {
  if (typeof CompressionStream === 'undefined') {
    throw new Error('当前浏览器不支持原生 GZIP 压缩')
  }
  const cs = new CompressionStream('gzip')
  const stream = new Blob([new TextEncoder().encode(text)]).stream().pipeThrough(cs)
  const buf = await new Response(stream).arrayBuffer()
  return new Uint8Array(buf)
}

function extractShareToken(rest) {
  const m = String(rest || '').match(/^[A-Za-z0-9_-]+/)
  if (!m) throw new Error('无效的 AETHER1 分享码格式')
  return m[0]
}

function detectFeatures(jsonObj, sourceText) {
  const features = []
  const bp = String(jsonObj?.blueprint || '')
  const vfx = String(jsonObj?.vfxData || '')
  const src = String(sourceText || jsonObj?.source || '')
  if (bp.startsWith('MWP1:')) features.push('MWP1 多体工程')
  if (jsonObj?.iconPngB64) features.push('自定义像素图标')
  if (/OGG_INLINE|OGG_REF|play_sound/i.test(vfx + src)) features.push('音效/OGG')
  if (/RAW_MESH|draw_mesh|PARAMETRIC/i.test(vfx + src)) features.push('3D 网格')
  if (/creature_form/i.test(src)) features.push('AI 构造生物')
  if (/block_form/i.test(src)) features.push('可编程方块')
  if (/DIM:|dim_tick|dim_init/i.test(vfx + src)) features.push('自定义维度')
  if (/shader|astral_aurora|void_rift|solar_corona/i.test(vfx + src)) features.push('着色器特效')
  return features
}

export function sanitizeFilename(name, ext) {
  const base = String(name || 'mythwoven_spell')
    .replace(/[\\/:*?"<>|\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]+/g, '_')
    .trim().replace(/^\.+/, '')
    .slice(0, 72).replace(/[\ud800-\udbff]$/, '') || 'mythwoven_spell'
  return base.endsWith(ext) ? base : `${base}${ext}`
}

/**
 * 将标准 .aether.json 对象编码为可粘贴进游戏剪贴板的 AETHER1:... 分享码
 */
export async function encodeShareCode(jsonOrString) {
  const jsonStr = typeof jsonOrString === 'string' ? jsonOrString : JSON.stringify(jsonOrString)
  if (new TextEncoder().encode(jsonStr).length > MAX_PAYLOAD_BYTES) throw new Error('法术超过 768 KiB 上限')
  const gz = await gzipStringToBytes(jsonStr)
  const code = SHARE_PREFIX + bytesToBase64Url(gz)
  if (code.length > MAX_PAYLOAD_BYTES) throw new Error('分享码超过 768 KiB 上限')
  return code
}

/**
 * 自动识别并解析 4 种合法格式（AETHER1: 分享码 / .aether.json / .java / .aether）
 */
export async function decodeAnySpell(rawInput, originalFilename = '') {
  const raw = String(rawInput || '').trim()
  if (!raw) throw new Error('内容为空，请粘贴法术分享码、源码，或拖入法术文件')
  const byteLen = new TextEncoder().encode(raw).length
  if (byteLen > MAX_PAYLOAD_BYTES) {
    throw new Error(`法术体积超过 ${Math.round(MAX_PAYLOAD_BYTES / 1024)} KiB 上限`)
  }

  const lowerName = String(originalFilename || '').toLowerCase()

  // 1) AETHER1: 分享码
  const prefixIdx = raw.indexOf(SHARE_PREFIX)
  if (prefixIdx === 0 || (prefixIdx > 0 && !raw.startsWith('{') && !/\.(java|aether)$/.test(lowerName) && !raw.includes('{'))) {
    const token = extractShareToken(raw.slice(prefixIdx + SHARE_PREFIX.length))
    const jsonText = await gunzipToString(base64UrlToBytes(token))
    const obj = JSON.parse(jsonText)
    return normalizeJsonSpell(obj, jsonText, 'aether_code', originalFilename)
  }

  // 2) .aether.json
  if (raw.startsWith('{') || lowerName.endsWith('.json')) {
    let obj
    try {
      obj = JSON.parse(raw)
    } catch {
      throw new Error('JSON 解析失败，请确认是有效的 .aether.json 文件')
    }
    return normalizeJsonSpell(obj, raw, 'aether_json', originalFilename)
  }

  // 3) .java 统一 Java 法术 SDK 源码
  if (
    !lowerName.endsWith('.aether') && (lowerName.endsWith('.java') ||
    /\bclass\s+\w+/.test(raw) ||
    /@SpellMeta\b|\bvoid\s+cast\s*\(/.test(raw) ||
    raw.includes('AetherSpell') ||
    raw.includes('dev.mythwoven.magic'))
  ) {
    const nameMatch =
      raw.match(/@SpellMeta\([^)]*name\s*=\s*"([^"]+)"/) ||
      raw.match(/name\(\)\s*\{\s*return\s+"([^"]+)"/) ||
      raw.match(/class\s+([A-Za-z0-9_]+)/)
    const title = nameMatch ? nameMatch[1] : originalFilename.replace(/\.java$/i, '') || 'Java 法术'
    return {
      format: 'java',
      title,
      source: raw,
      payload: raw,
      filename: sanitizeFilename(originalFilename || title, '.java'),
      iconB64: '',
      meta: {
        cooldownTicks: 20,
        windupTicks: 14,
        triggerType: 0,
        castResourceId: '',
        features: detectFeatures(null, raw),
        sizeBytes: byteLen,
      },
    }
  }

  // 4) .aether 纯 AetherScript 源码
  if (lowerName.endsWith('.aether') || (raw.includes('spell ') && raw.includes('{') && raw.includes('}'))) {
    const m = raw.match(/spell\s+"([^"]+)"/)
    const title = m ? m[1] : originalFilename.replace(/\.aether$/i, '') || 'AetherScript 法术'
    return {
      format: 'aether',
      title,
      source: raw,
      payload: raw,
      filename: sanitizeFilename(originalFilename || title, '.aether'),
      iconB64: '',
      meta: {
        cooldownTicks: 20,
        windupTicks: 14,
        triggerType: 0,
        castResourceId: '',
        features: detectFeatures(null, raw),
        sizeBytes: byteLen,
      },
    }
  }

  throw new Error('未能识别法术格式：仅支持 AETHER1: 分享码、.aether.json、.java 或 .aether 文件')
}

function normalizeJsonSpell(obj, jsonText, format, originalFilename) {
  if (!obj || typeof (obj.source ?? obj.code) !== 'string' || !(obj.source ?? obj.code).trim()) {
    throw new Error('法术包缺少有效的 source 或 code 源码字段')
  }
  const title = String(obj.name || '未命名法术').trim().slice(0, 64)
  const source = obj.source ?? obj.code
  const iconB64 = typeof obj.iconPngB64 === 'string' && obj.iconPngB64.length < 65536 ? obj.iconPngB64 : ''
  const canonicalJson = jsonText
  return {
    format,
    title,
    source,
    payload: canonicalJson,
    filename: sanitizeFilename(originalFilename || title, '.aether.json'),
    iconB64,
    meta: {
      cooldownTicks: Number.isFinite(obj.cooldownTicks) ? obj.cooldownTicks : 20,
      windupTicks: Number.isFinite(obj.windupTicks) ? obj.windupTicks : 14,
      windupColor: obj.windupColor || '#9B7BFF',
      triggerType: Number(obj.triggerType) || 0,
      catalystItem: obj.catalystItem || '',
      castResourceId: obj.castResourceId || '',
      features: detectFeatures(obj, source),
      sizeBytes: new TextEncoder().encode(jsonText).length,
    },
  }
}

/**
 * 浏览器本地触发文件下载（用于离线模式或直接导出转换后的格式）
 */
export function triggerFileDownload(filename, content, mime = 'application/octet-stream') {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}
