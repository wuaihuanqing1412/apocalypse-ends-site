import React from 'react'

/**
 * Mythwoven 星穹织律法阵：
 * 呼应官方 MYTHWOVEN 徽标（秘法紫星芒十字 + 倾斜璀璨星金轨道环 + 十二星刻 + 双主线四字：源 / 灵 / 逆 / 终）。
 */
export default function Sigil({ className = '' }) {
  const cx = 320
  const cy = 320
  const ticks = Array.from({ length: 12 }, (_, i) => (i * 360) / 12)
  const glyphs = [
    { ch: '源', angle: 0 },
    { ch: '灵', angle: 90 },
    { ch: '终', angle: 180 },
    { ch: '逆', angle: 270 },
  ]

  return (
    <svg className={`sigil ${className}`} viewBox="0 0 640 640" aria-hidden="true">
      <defs>
        <radialGradient id="sigil-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="28%" stopColor="#c4b5fd" stopOpacity="0.65" />
          <stop offset="62%" stopColor="#8b5cf6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#4c1d95" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sigil-halo" cx="50%" cy="50%" r="50%">
          <stop offset="45%" stopColor="#7c5cff" stopOpacity="0.14" />
          <stop offset="78%" stopColor="#f0c259" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#07081a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sigil-orbit" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe7a3" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#f0c259" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.65" />
        </linearGradient>
        <filter id="sigil-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <circle cx={cx} cy={cy} r="304" fill="url(#sigil-halo)" />

      {/* 外环点阵 */}
      <g className="sigil__spin">
        <circle cx={cx} cy={cy} r="298" fill="none" stroke="rgba(167,139,250,0.28)" strokeWidth="0.9" strokeDasharray="1.5 10" />
      </g>

      {/* 十二星刻与四字箴言 */}
      <g className="sigil__spin-rev">
        <circle cx={cx} cy={cy} r="264" fill="none" stroke="rgba(240,194,89,0.22)" strokeWidth="0.9" />
        <g className="sigil__ticks">
          {ticks.map((angle, i) => {
            const r = 264
            const rad = (angle * Math.PI) / 180
            const x = cx + Math.cos(rad) * r
            const y = cy + Math.sin(rad) * r
            return (
              <rect
                key={i}
                x={x - 2.8}
                y={y - 2.8}
                width="5.6"
                height="5.6"
                fill={i % 2 === 0 ? 'rgba(255,230,163,0.72)' : 'rgba(196,181,253,0.68)'}
                transform={`rotate(45 ${x} ${y})`}
              />
            )
          })}
        </g>
        {glyphs.map(({ ch, angle }) => {
          const rad = (angle * Math.PI) / 180
          const r = 290
          return (
            <text
              key={ch}
              x={cx + Math.cos(rad) * r}
              y={cy + Math.sin(rad) * r + 5}
              textAnchor="middle"
              fontSize="15"
              fill="rgba(255,230,163,0.66)"
              fontFamily="Songti SC, STSong, Noto Serif SC, serif"
            >
              {ch}
            </text>
          )
        })}
      </g>

      {/* 内环星轨弧 */}
      <g className="sigil__spin-fast">
        {[0, 90, 180, 270].map((start) => (
          <path
            key={start}
            d={describeArc(cx, cy, 224, start + 8, start + 64)}
            fill="none"
            stroke="rgba(196,181,253,0.34)"
            strokeWidth="1.15"
          />
        ))}
      </g>

      {/* 倾斜星金轨道环（呼应 Mythwoven 官方 Logo 标志性斜环） */}
      <ellipse
        cx={cx}
        cy={cy}
        rx="212"
        ry="68"
        fill="none"
        stroke="url(#sigil-orbit)"
        strokeWidth="1.6"
        transform={`rotate(-22 ${cx} ${cy})`}
        opacity="0.78"
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx="178"
        ry="54"
        fill="none"
        stroke="rgba(196,181,253,0.28)"
        strokeWidth="0.9"
        strokeDasharray="4 8"
        transform={`rotate(24 ${cx} ${cy})`}
      />

      {/* 四向星轴 */}
      <g stroke="rgba(167,139,250,0.2)" strokeWidth="0.8">
        <line x1={cx} y1="34" x2={cx} y2="148" />
        <line x1={cx} y1="492" x2={cx} y2="606" />
        <line x1="34" y1={cy} x2="148" y2={cy} />
        <line x1="492" y1={cy} x2="606" y2={cy} />
      </g>

      {/* 核心紫金星芒十字 */}
      <circle cx={cx} cy={cy} r="138" fill="url(#sigil-core)" filter="url(#sigil-blur)" opacity="0.46" />
      <circle cx={cx} cy={cy} r="118" fill="none" stroke="rgba(255,230,163,0.34)" strokeWidth="1" />
      <path
        d={`M ${cx} ${cy - 86} Q ${cx + 10} ${cy - 10} ${cx + 86} ${cy} Q ${cx + 10} ${cy + 10} ${cx} ${cy + 86} Q ${cx - 10} ${cy + 10} ${cx - 86} ${cy} Q ${cx - 10} ${cy - 10} ${cx} ${cy - 86} Z`}
        fill="rgba(235, 228, 255, 0.14)"
        stroke="rgba(255, 240, 200, 0.55)"
        strokeWidth="1.2"
      />
    </svg>
  )
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`
}
