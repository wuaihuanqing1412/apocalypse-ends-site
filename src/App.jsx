import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import World from './pages/World.jsx'
import Bestiary from './pages/Bestiary.jsx'
import Systems from './pages/Systems.jsx'
import Guide from './pages/Guide.jsx'
import Workshop from './pages/Workshop.jsx'
import Lab from './pages/Lab.jsx'
import About from './pages/About.jsx'
import { useLang } from './i18n.jsx'

function NotFound() {
  const { lang } = useLang()
  return (
    <section className="section" style={{ minHeight: '70svh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div>
        <div className="eyebrow" style={{ justifyContent: 'center' }}>
          404
        </div>
        <h1 className="display" style={{ fontSize: 'clamp(40px, 8vw, 80px)', margin: '20px 0' }}>
          {lang === 'zh' ? '此页已归于终焉' : 'This page has met its end'}
        </h1>
        <Link className="btn" to="/">
          {lang === 'zh' ? '返回首页' : 'Back to home'}
        </Link>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="world" element={<World />} />
        <Route path="guide" element={<Guide />} />
        <Route path="bestiary" element={<Bestiary />} />
        <Route path="systems" element={<Systems />} />
        <Route path="workshop" element={<Workshop />} />
        <Route path="lab" element={<Lab />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
