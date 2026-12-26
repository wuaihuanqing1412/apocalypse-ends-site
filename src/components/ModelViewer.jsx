import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { asset } from '../lib/assets.js'

/**
 * 3D 生物模型预览：拖动旋转、滚轮缩放、自动旋转。
 * three.js 与解析器按需动态加载，不进入首屏包。
 */
export default function ModelViewer({ config, name, weaponIcon }) {
  const { lang } = useLang()
  const hostRef = useRef(null)
  const canvasRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [autoRotate, setAutoRotate] = useState(true)
  const apiRef = useRef(null)
  const autoRef = useRef(true)

  useEffect(() => {
    autoRef.current = autoRotate
  }, [autoRotate])

  const resetView = useCallback(() => {
    apiRef.current?.reset()
  }, [])

  useEffect(() => {
    if (!config) return undefined
    let disposed = false
    let cleanup = () => {}

    const run = async () => {
      try {
        const dbg = window.location.hash.match(/debug=(\d)/)
        if (dbg) globalThis.__AE_MODEL_DEBUG__ = Number(dbg[1])
        globalThis.__AE_KEY_WHITE__ = Boolean(config.keyWhite)
        const THREE = await import('three')
        const { buildGeoModel, buildHumanoidModel, buildJavaModel, loadTexture, normalizeModel, disposeModel } =
          await import('../lib/model3d.js')
        if (disposed) return

        const host = hostRef.current
        const canvas = canvasRef.current
        if (!host || !canvas) return

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.12
        renderer.setClearColor(0x000000, 0)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
        camera.position.set(0, 0.15, 5.2)
        camera.lookAt(0, 0, 0)

        scene.add(new THREE.AmbientLight(0xffffff, 1.15))
        const key = new THREE.DirectionalLight(0xfff1cf, 1.5)
        key.position.set(3, 5, 4)
        scene.add(key)
        const fill = new THREE.DirectionalLight(0x9d8cff, 0.55)
        fill.position.set(-4, 1, -3)
        scene.add(fill)
        const rim = new THREE.DirectionalLight(0xffd88a, 0.5)
        rim.position.set(-2, 3, -5)
        scene.add(rim)

        const texture = await loadTexture(asset(`img/entity/${config.tex}`))
        if (disposed) {
          texture.dispose()
          renderer.dispose()
          return
        }

        let model
        if (config.kind === 'java') {
          const { JAVA_MODELS } = await import('../data/javaModels.js')
          if (disposed) return
          model = buildJavaModel(JAVA_MODELS[config.key], texture)
        } else if (config.kind === 'humanoid') {
          model = buildHumanoidModel(texture)
        } else {
          const res = await fetch(asset(`models/geo/${config.geo}`))
          if (!res.ok) throw new Error(`geo fetch failed: ${res.status}`)
          const json = await res.json()
          if (disposed) return
          const opts = config.texW ? { texW: config.texW, texH: config.texH } : undefined
          model = buildGeoModel(json, texture, opts)
        }

        const pivot = new THREE.Group()
        pivot.add(model)
        scene.add(pivot)

        const metrics = normalizeModel(model, config.size || 2.5)

        // 神环：太阳神使徒 / 本末起源在渲染器里额外绘制一个面向玩家的旋转光环
        let halo = null
        if (config.halo) {
          const haloTexture = await loadTexture(asset(`img/entity/${config.halo}`))
          if (disposed) return
          const haloMaterial = new THREE.SpriteMaterial({
            map: haloTexture,
            transparent: true,
            opacity: config.haloOpacity ?? 0.85,
            depthWrite: false,
            blending: THREE.NormalBlending,
          })
          halo = new THREE.Sprite(haloMaterial)
          halo.scale.set(2.1, 2.1, 1)
          halo.position.set(0, metrics.height * 0.28, -0.7)
          // 不挂到 pivot 上：pivot 会随 yaw 旋转，会把神环转到模型前面
          scene.add(halo)
        }

        if (window.location.hash.includes('debug=1')) {
          let meshes = 0
          model.traverse((o) => {
            if (o.isMesh) meshes += 1
          })
          const info = document.createElement('div')
          info.className = 'viewer__debug'
          info.style.pointerEvents = 'none'
          info.textContent = `meshes ${meshes} · h ${metrics.height?.toFixed(2)} · w ${metrics.width?.toFixed(2)} · d ${metrics.depth?.toFixed(2)} · scale ${model.scale.x.toFixed(3)}`
          host.appendChild(info)
        }

        // 地面接触阴影：用径向渐变贴图模拟 three.js 示例里的 soft shadow
        const shadowCanvas = document.createElement('canvas')
        shadowCanvas.width = 128
        shadowCanvas.height = 128
        const sctx = shadowCanvas.getContext('2d')
        const grad = sctx.createRadialGradient(64, 64, 8, 64, 64, 62)
        grad.addColorStop(0, 'rgba(0,0,0,0.55)')
        grad.addColorStop(0.55, 'rgba(0,0,0,0.28)')
        grad.addColorStop(1, 'rgba(0,0,0,0)')
        sctx.fillStyle = grad
        sctx.fillRect(0, 0, 128, 128)
        const shadowTexture = new THREE.CanvasTexture(shadowCanvas)
        shadowTexture.colorSpace = THREE.SRGBColorSpace
        const shadow = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({
            map: shadowTexture,
            transparent: true,
            depthWrite: false,
            opacity: 0.85,
          }),
        )
        shadow.rotation.x = -Math.PI / 2
        shadow.position.y = -Math.max(metrics.height, 1.2) / 2 - 0.02
        shadow.scale.setScalar(Math.max(metrics.width, 1) * 2.1)
        scene.add(shadow)

        let yaw = config.yaw || 0
        let pitch = 0
        let distance = 6
        let targetYaw = yaw
        let targetPitch = 0
        let targetDistance = 6
        let lastInteraction = 0
        let visible = true
        let avatarMode = false

        const clampPitch = (v) => Math.max(-0.55, Math.min(0.6, v))
        const clampDistance = (v) => Math.max(2.8, Math.min(9, v))

        const apply = () => {
          pivot.rotation.y = yaw
          pivot.rotation.x = pitch
          camera.position.z = distance
          camera.lookAt(0, 0, 0)
        }
        apply()

        // 头像模式：?avatar=1 时只渲染头部，用于生成图鉴头像
        avatarMode = new URLSearchParams(window.location.hash.split('?')[1] || '').get('avatar') === '1'
        if (avatarMode) {
          host.classList.add('viewer--avatar')
          pivot.updateMatrixWorld(true)
          let head = model.getObjectByName('head')
          if (!head) {
            model.traverse((o) => {
              if (!head && o.name && /head/i.test(o.name)) head = o
            })
          }
          if (head) {
            head.traverse((o) => {
              if (/halo/i.test(o.name || '')) o.visible = false
            })
          }
          const targetObj = config.avatarWhole ? model : head || model
          const box = new THREE.Box3().setFromObject(targetObj)
          const center = box.getCenter(new THREE.Vector3())
          const size = box.getSize(new THREE.Vector3())
          const dist = Math.max(size.x, size.y, 0.4) * (config.avatarDist || 4.0)
          const elev = config.avatarPitch || 0
          const lookY = center.y + (config.avatarY || 0)
          camera.fov = 24
          camera.updateProjectionMatrix()
          camera.position.set(center.x, lookY + Math.sin(elev) * dist, center.z + Math.cos(elev) * dist)
          camera.lookAt(center.x, lookY, center.z)
          document.querySelectorAll('header, nav').forEach((el) => {
            el.style.display = 'none'
          })
        }

        const resize = () => {
          const w = host.clientWidth
          const h = host.clientHeight
          if (!w || !h) return
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
          renderer.setSize(w, h, false)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
        }
        resize()
        const ro = new ResizeObserver(resize)
        ro.observe(host)

        const pointers = new Map()
        let pinchStart = 0
        let pinchBase = 0
        let lastX = 0
        let lastY = 0

        const onPointerDown = (e) => {
          pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
          host.setPointerCapture?.(e.pointerId)
          host.classList.add('is-dragging')
          lastX = e.clientX
          lastY = e.clientY
          if (pointers.size === 2) {
            const [a, b] = [...pointers.values()]
            pinchStart = Math.hypot(a.x - b.x, a.y - b.y) || 1
            pinchBase = targetDistance
          }
        }
        const onPointerMove = (e) => {
          if (!pointers.has(e.pointerId)) return
          pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
          lastInteraction = performance.now()
          if (pointers.size >= 2) {
            const [a, b] = [...pointers.values()]
            const d = Math.hypot(a.x - b.x, a.y - b.y)
            if (pinchStart > 0) targetDistance = clampDistance(pinchBase * (pinchStart / Math.max(d, 1)))
            return
          }
          const dx = e.clientX - lastX
          const dy = e.clientY - lastY
          lastX = e.clientX
          lastY = e.clientY
          targetYaw += dx * 0.009
          targetPitch = clampPitch(targetPitch + dy * 0.007)
        }
        const onPointerUp = (e) => {
          pointers.delete(e.pointerId)
          if (pointers.size < 2) pinchStart = 0
          if (pointers.size === 0) {
            host.releasePointerCapture?.(e.pointerId)
            host.classList.remove('is-dragging')
          }
        }
        const onWheel = (e) => {
          e.preventDefault()
          targetDistance = clampDistance(targetDistance + e.deltaY * 0.0035)
          lastInteraction = performance.now()
        }

        host.addEventListener('pointerdown', onPointerDown)
        host.addEventListener('pointermove', onPointerMove)
        host.addEventListener('pointerup', onPointerUp)
        host.addEventListener('pointercancel', onPointerUp)
        host.addEventListener('wheel', onWheel, { passive: false })

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        let idleTime = 0
        let raf = 0
        let prev = performance.now()

        // 不可见 / 切后台时停止渲染，省电也避免 WebGL 空转
        const io = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting
          },
          { threshold: 0.05 },
        )
        io.observe(host)

        const loop = (now) => {
          const dt = Math.min((now - prev) / 1000, 0.05)
          prev = now
          raf = requestAnimationFrame(loop)
          if (document.hidden || !visible) return

          idleTime += dt
          if (!avatarMode) {
            const damp = 1 - Math.pow(0.0015, dt)
            if (autoRef.current && pointers.size === 0 && now - lastInteraction > 2500) {
              targetYaw += dt * 0.32
            }
            yaw += (targetYaw - yaw) * damp
            pitch += (targetPitch - pitch) * damp
            distance += (targetDistance - distance) * damp
            apply()
            pivot.position.y = reduced ? 0 : Math.sin(idleTime * 0.9) * 0.012
          }

          if (halo) {
            halo.position.y = metrics.height * 0.28 + (reduced ? 0 : Math.sin(idleTime * 0.9) * 0.012)
            halo.material.rotation = reduced ? 0.15 : idleTime * 0.14
          }
          renderer.render(scene, camera)
        }
        raf = requestAnimationFrame(loop)

        apiRef.current = {
          reset: () => {
            yaw = targetYaw = config.yaw || 0
            pitch = targetPitch = 0
            distance = targetDistance = 6
            lastInteraction = performance.now()
            if (!avatarMode) apply()
          },
        }
        setStatus('ready')

        cleanup = () => {
          cancelAnimationFrame(raf)
          ro.disconnect()
          io.disconnect()
          host.removeEventListener('pointerdown', onPointerDown)
          host.removeEventListener('pointermove', onPointerMove)
          host.removeEventListener('pointerup', onPointerUp)
          host.removeEventListener('pointercancel', onPointerUp)
          host.removeEventListener('wheel', onWheel)
          host.classList.remove('is-dragging')
          disposeModel(model)
          texture.dispose()
          if (halo) {
            halo.material.map?.dispose()
            halo.material.dispose()
          }
          shadow.geometry.dispose()
          shadow.material.dispose()
          shadowTexture.dispose()
          renderer.dispose()
          if (renderer.forceContextLoss) renderer.forceContextLoss()
        }
      } catch (err) {
        console.error(err)
        if (!disposed) setStatus('error')
      }
    }

    setStatus('loading')
    run()

    return () => {
      disposed = true
      apiRef.current = null
      cleanup()
    }
  }, [config])

  return (
    <div className="viewer" ref={hostRef} role="img" aria-label={`${name} 3D model`}>
      <canvas ref={canvasRef} className="viewer__canvas" />
      <div className="viewer__badge">
        <i />
        {config?.kind === 'java'
          ? lang === 'zh'
            ? 'JAVA 模型 · 原版 UV'
            : 'JAVA MODEL'
          : config?.kind === 'humanoid'
            ? lang === 'zh'
              ? '人形骨架 · 皮肤还原'
              : 'Humanoid rig'
            : 'GECKOLIB · 3D'}
      </div>
      <div className="viewer__hint">
        {lang === 'zh' ? '拖动旋转 · 滚轮缩放' : 'Drag to rotate · scroll to zoom'}
      </div>
      <div className="viewer__actions">
        <button type="button" onClick={resetView} aria-label={lang === 'zh' ? '重置视角' : 'Reset view'}>
          {lang === 'zh' ? '重置' : 'Reset'}
        </button>
        <button
          type="button"
          className={autoRotate ? 'is-on' : ''}
          onClick={() => setAutoRotate((v) => !v)}
          aria-pressed={autoRotate}
        >
          {lang === 'zh' ? '自转' : 'Spin'}
        </button>
      </div>
      {status === 'loading' && (
        <div className="viewer__state">
          {lang === 'zh' ? '正在还原模型…' : 'Rebuilding model…'}
        </div>
      )}
      {status === 'error' && (
        <div className="viewer__state">
          {lang === 'zh' ? '模型加载失败' : 'Failed to load model'}
        </div>
      )}
    </div>
  )
}
