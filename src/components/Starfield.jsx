import React, { useEffect, useRef } from 'react'

/**
 * Mythwoven 星穹背景：深空星云呼吸光晕 + 银白/星金/紫罗兰三色星尘 + 偶发星辉流星。
 */
export default function Starfield() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let stars = []
    let shooting = null
    let rafId = 0
    let lastShoot = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(220, Math.round((width * height) / 9200))
      stars = Array.from({ length: count }, () => {
        const pick = Math.random()
        const hue = pick > 0.82 ? 'gold' : pick > 0.58 ? 'violet' : 'white'
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.35 + 0.3,
          a: Math.random() * 0.6 + 0.14,
          tw: Math.random() * Math.PI * 2,
          sp: Math.random() * 0.014 + 0.004,
          hue,
          cross: Math.random() > 0.92,
        }
      })
    }

    const drawNebula = (t) => {
      const drift = reduce ? 0 : Math.sin(t * 0.00018) * 28
      const g1 = ctx.createRadialGradient(
        width * 0.22 + drift, height * 0.24, 0,
        width * 0.22 + drift, height * 0.24, Math.max(width, height) * 0.45,
      )
      g1.addColorStop(0, 'rgba(124, 88, 255, 0.11)')
      g1.addColorStop(0.55, 'rgba(66, 52, 168, 0.04)')
      g1.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = g1
      ctx.fillRect(0, 0, width, height)

      const g2 = ctx.createRadialGradient(
        width * 0.8 - drift, height * 0.68, 0,
        width * 0.8 - drift, height * 0.68, Math.max(width, height) * 0.42,
      )
      g2.addColorStop(0, 'rgba(240, 194, 89, 0.085)')
      g2.addColorStop(0.5, 'rgba(130, 86, 210, 0.04)')
      g2.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = g2
      ctx.fillRect(0, 0, width, height)
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height)
      drawNebula(t)

      for (const s of stars) {
        const twinkle = reduce ? s.a : s.a + Math.sin(t * 0.00075 + s.tw) * 0.16
        const alpha = Math.max(0.05, Math.min(0.92, twinkle))
        const y = reduce ? s.y : s.y + Math.sin(t * 0.00009 + s.x) * 2.8
        const color =
          s.hue === 'gold'
            ? `rgba(255, 224, 148, ${alpha})`
            : s.hue === 'violet'
              ? `rgba(176, 152, 255, ${alpha * 0.92})`
              : `rgba(232, 236, 255, ${alpha * 0.85})`

        ctx.beginPath()
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.fill()

        if (s.cross) {
          const arm = s.r * 4.2
          ctx.strokeStyle = color
          ctx.lineWidth = 0.65
          ctx.beginPath()
          ctx.moveTo(s.x - arm, y)
          ctx.lineTo(s.x + arm, y)
          ctx.moveTo(s.x, y - arm)
          ctx.lineTo(s.x, y + arm)
          ctx.stroke()
        }
      }

      if (!reduce) {
        if (!shooting && t - lastShoot > 7200) {
          lastShoot = t
          shooting = {
            x: Math.random() * width * 0.72,
            y: Math.random() * height * 0.42,
            vx: 5.5 + Math.random() * 3.2,
            vy: 2.1 + Math.random() * 1.6,
            life: 1,
          }
        }
        if (shooting) {
          shooting.x += shooting.vx
          shooting.y += shooting.vy
          shooting.life -= 0.015
          if (shooting.life <= 0) {
            shooting = null
          } else {
            const grad = ctx.createLinearGradient(
              shooting.x,
              shooting.y,
              shooting.x - shooting.vx * 11,
              shooting.y - shooting.vy * 11,
            )
            grad.addColorStop(0, `rgba(255, 236, 178, ${shooting.life * 0.9})`)
            grad.addColorStop(0.45, `rgba(176, 148, 255, ${shooting.life * 0.55})`)
            grad.addColorStop(1, 'rgba(130, 96, 255, 0)')
            ctx.strokeStyle = grad
            ctx.lineWidth = 1.25
            ctx.beginPath()
            ctx.moveTo(shooting.x, shooting.y)
            ctx.lineTo(shooting.x - shooting.vx * 11, shooting.y - shooting.vy * 11)
            ctx.stroke()
          }
        }
      }

      rafId = requestAnimationFrame(draw)
    }

    resize()
    rafId = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId)
      } else {
        rafId = requestAnimationFrame(draw)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />
}
