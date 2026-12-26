import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { LINKS, NAV } from '../data/site.js'
import { asset } from '../lib/assets.js'

export default function Nav() {
  const { t, lang, setLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    return () => document.body.classList.remove('no-scroll')
  }, [open])

  return (
    <>
      <header className={`nav ${scrolled || open ? 'is-scrolled' : ''}`}>
        <div className="nav__inner">
          <Link to="/" className="brand" aria-label="Mythwoven · Apocalypse Ends">
            <img className="brand__mark" src={asset('img/logo-mark.png')} alt="" width="36" height="36" />
            <span className="brand__text">
              <span className="brand__zh">{lang === 'zh' ? '神话编织者' : 'Mythwoven'}</span>
              <span className="brand__en">{lang === 'zh' ? 'MYTHWOVEN · 天启终焉' : 'APOCALYPSE ENDS'}</span>
            </span>
          </Link>

          <nav className="nav__links" aria-label="Main">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
              >
                {t(item.key)}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <div className="lang" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === 'zh' ? 'is-on' : ''}
                onClick={() => setLang('zh')}
                aria-pressed={lang === 'zh'}
              >
                中
              </button>
              <button
                type="button"
                className={lang === 'en' ? 'is-on' : ''}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>
            <a className="btn btn--primary nav__cta" href={LINKS.modrinth} target="_blank" rel="noopener noreferrer">
              {t('nav.download')}
            </a>
            <button
              type="button"
              className="burger"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {t(item.key)}
              <small>{item.to.replace('/', '') || 'INDEX'}</small>
            </Link>
          ))}
          <a href={LINKS.modrinth} target="_blank" rel="noopener noreferrer">
            {t('nav.download')}
            <small>MODRINTH</small>
          </a>
        </div>
      )}
    </>
  )
}
