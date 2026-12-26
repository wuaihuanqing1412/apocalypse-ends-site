import React from 'react'
import Reveal from './Reveal.jsx'

export default function SectionHead({ eyebrow, title, lead, align = 'left', children }) {
  return (
    <Reveal>
      <div style={{ textAlign: align }}>
        {eyebrow && <span className={`eyebrow ${align === 'center' ? 'is-center' : ''}`}>{eyebrow}</span>}
        {title && <h2 className="display section-title">{title}</h2>}
        {lead && (
          <p className="section-lead" style={align === 'center' ? { marginLeft: 'auto', marginRight: 'auto' } : undefined}>
            {lead}
          </p>
        )}
        {children}
      </div>
    </Reveal>
  )
}
