import React, { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import Starfield from './Starfield.jsx'
import { useLang } from '../i18n.jsx'

function ScrollTop() {
  const [on, setOn] = useState(false)
  const { t } = useLang()

  useEffect(() => {
    const onScroll = () => setOn(window.scrollY > 800)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      className={`scroll-top ${on ? 'is-on' : ''}`}
      aria-label={t('common.top')}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑
    </button>
  )
}

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          const el = document.getElementById('main')
          if (el) {
            el.setAttribute('tabindex', '-1')
            el.focus({ preventScroll: true })
            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }}
      >
        跳转到主要内容
      </a>
      <Starfield />
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <Nav />
      <main id="main" className="page-shell">
        <Outlet />
      </main>
      <Footer />
      <ScrollTop />
    </>
  )
}
