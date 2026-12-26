import * as THREE from 'three'

/**
 * GeckoLib 4.8.2（BakedModelFactory / GeoQuad）与原版 Java 模型（ModelPart.Cube）解析。
 * geo：顶点 /16、X 取反；旋转 X/Y 取反、Z 不变，按 Z→Y→X 应用。
 * java：ModelPart 盒子 UV、PartPose 偏移/旋转，根节点乘 1/16。
 */

const D2R = Math.PI / 180

// GeckoLib 的 PoseStack 依次旋转 Z → Y → X，等价于 Rz * Ry * Rx
function setGeckoRotation(obj, rx, ry, rz) {
  const qx = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), rx)
  const qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry)
  const qz = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rz)
  obj.quaternion.copy(qz.multiply(qy).multiply(qx))
}

function quadUvs(u, v, uSize, vSize, texW, texH, mirror) {
  const uLeft = u / texW
  const uRight = (u + uSize) / texW
  const vTop = v / texH
  const vBottom = (v + vSize) / texH

  // 与 GeoQuad.build 一致：非 mirror 时 uv0 取右边缘；mirror 时取左边缘
  if (mirror) {
    return [
      [uLeft, vTop],
      [uRight, vTop],
      [uRight, vBottom],
      [uLeft, vBottom],
    ]
  }
  return [
    [uRight, vTop],
    [uLeft, vTop],
    [uLeft, vBottom],
    [uRight, vBottom],
  ]
}

function geometryFromQuads(quadList) {
  const pos = []
  const nor = []
  const uv = []
  const idx = []
  for (const quad of quadList) {
    const base = pos.length / 3
    for (let i = 0; i < 4; i += 1) {
      const p = quad.positions[i]
      pos.push(p[0], p[1], p[2])
      nor.push(quad.normal[0], quad.normal[1], quad.normal[2])
      uv.push(quad.uvs[i][0], 1 - quad.uvs[i][1])
    }
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geometry.setIndex(idx)
  return geometry
}

function makeQuad(positions, uvs, normal) {
  return geometryFromQuads([{ positions, uvs, normal }])
}

function buildCubeQuads(cube, texW, texH, material) {
  const size = cube.size || [0, 0, 0]
  const origin = cube.origin || [0, 0, 0]
  const w = size[0]
  const h = size[1]
  const d = size[2]
  if (!w && !h && !d) return []

  const inflate = (cube.inflate || 0) / 16
  const x0 = -(origin[0] + w) / 16 - inflate
  const x1 = -origin[0] / 16 + inflate
  const y0 = origin[1] / 16 - inflate
  const y1 = (origin[1] + h) / 16 + inflate
  const z0 = origin[2] / 16 - inflate
  const z1 = (origin[2] + d) / 16 + inflate

  const mx = (x0 + x1) / 2
  const my = (y0 + y1) / 2
  const mz = (z0 + z1) / 2
  const bottomLeftBack = [x0 - mx, y0 - my, z0 - mz]
  const bottomRightBack = [x0 - mx, y0 - my, z1 - mz]
  const topLeftBack = [x0 - mx, y1 - my, z0 - mz]
  const topRightBack = [x0 - mx, y1 - my, z1 - mz]
  const topLeftFront = [x1 - mx, y1 - my, z0 - mz]
  const topRightFront = [x1 - mx, y1 - my, z1 - mz]
  const bottomLeftFront = [x1 - mx, y0 - my, z0 - mz]
  const bottomRightFront = [x1 - mx, y0 - my, z1 - mz]

  const mirror = Boolean(cube.mirror)
  const quads = []

  let rects
  if (Array.isArray(cube.uv)) {
    const [u, v] = cube.uv
    rects = {
      west: [u + d + w, v + d, d, h],
      east: [u, v + d, d, h],
      north: [u + d, v + d, w, h],
      south: [u + d + w + d, v + d, w, h],
      up: [u + d, v, w, d],
      down: [u + d + w, v + d, w, -d],
    }
  } else if (cube.uv && typeof cube.uv === 'object') {
    rects = {}
    for (const [face, data] of Object.entries(cube.uv)) {
      if (!data || !data.uv) continue
      const s = data.uv_size || [w, h]
      rects[face] = [data.uv[0], data.uv[1], s[0], s[1]]
    }
  } else {
    return []
  }

  const faceData = [
    ['west', [topRightBack, topLeftBack, bottomLeftBack, bottomRightBack], [-1, 0, 0]],
    ['east', [topLeftFront, topRightFront, bottomRightFront, bottomLeftFront], [1, 0, 0]],
    ['north', [topLeftBack, topLeftFront, bottomLeftFront, bottomLeftBack], [0, 0, -1]],
    ['south', [topRightFront, topRightBack, bottomRightBack, bottomRightFront], [0, 0, 1]],
    ['up', [topRightBack, topRightFront, topLeftFront, topLeftBack], [0, 1, 0]],
    ['down', [bottomLeftBack, bottomLeftFront, bottomRightFront, bottomRightBack], [0, -1, 0]],
  ]

  for (const [face, verts, normal] of faceData) {
    const rect = rects[face]
    if (!rect) continue
    const [u, v, uSize, vSize] = rect
    // DOWN 面 vSize 为负（GeckoLib 源码如此），直接交给 quadUvs
    const uvs = quadUvs(u, v, uSize, vSize, texW, texH, mirror)
    // 镜像时法线 X 取反（GeckoLib 行为）
    quads.push({ positions: verts, uvs, normal: mirror ? [-normal[0], normal[1], normal[2]] : normal })
  }

  return quads
}

export function buildGeoModel(json, texture, opts = {}) {
  const geo = Array.isArray(json['minecraft:geometry']) ? json['minecraft:geometry'][0] : json
  if (!geo) throw new Error('geo: missing geometry')
  const desc = geo.description || {}
  const texW = opts.texW || desc.texture_width || 64
  const texH = opts.texH || desc.texture_height || 64
  const debug = globalThis.__AE_MODEL_DEBUG__

  const material =
    debug === 1
      ? new THREE.MeshNormalMaterial({ side: THREE.DoubleSide })
      : debug === 2
        ? new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide })
        : new THREE.MeshLambertMaterial({
            map: texture,
            transparent: true,
            alphaTest: 0.05,
            side: THREE.DoubleSide,
          })

  const root = new THREE.Group()
  const entries = new Map()
  for (const bone of geo.bones || []) {
    const group = new THREE.Group()
    group.name = bone.name
    entries.set(bone.name, { bone, group })
  }

  for (const { bone, group } of entries.values()) {
    const pivot = bone.pivot || [0, 0, 0]
    const px = -pivot[0] / 16
    const py = pivot[1] / 16
    const pz = pivot[2] / 16

    if (bone.parent && entries.has(bone.parent)) {
      const parent = entries.get(bone.parent)
      const pp = parent.bone.pivot || [0, 0, 0]
      group.position.set(px - -pp[0] / 16, py - pp[1] / 16, pz - pp[2] / 16)
      parent.group.add(group)
    } else {
      group.position.set(px, py, pz)
      root.add(group)
    }

    if (bone.rotation && bone.rotation.some((v) => v)) {
      setGeckoRotation(
        group,
        -bone.rotation[0] * D2R,
        -bone.rotation[1] * D2R,
        bone.rotation[2] * D2R,
      )
    }

    for (const cube of bone.cubes || []) {
      const quads = buildCubeQuads({ ...cube, mirror: cube.mirror ?? bone.mirror }, texW, texH, material)
      if (!quads.length) continue

      const cubeOrigin = cube.origin || [0, 0, 0]
      const cubeSize = cube.size || [0, 0, 0]
      const cx = -(cubeOrigin[0] + cubeSize[0] / 2) / 16
      const cy = (cubeOrigin[1] + cubeSize[1] / 2) / 16
      const cz = (cubeOrigin[2] + cubeSize[2] / 2) / 16

      const meshGroup = new THREE.Group()
      meshGroup.add(new THREE.Mesh(geometryFromQuads(quads), material))

      if (cube.rotation && cube.rotation.some((v) => v)) {
        const cp = cube.pivot || bone.pivot || [0, 0, 0]
        const cpx = -cp[0] / 16
        const cpy = cp[1] / 16
        const cpz = cp[2] / 16
        const holder = new THREE.Group()
        holder.position.set(cpx - px, cpy - py, cpz - pz)
        setGeckoRotation(
          holder,
          -cube.rotation[0] * D2R,
          -cube.rotation[1] * D2R,
          cube.rotation[2] * D2R,
        )
        meshGroup.position.set(cx - cpx, cy - cpy, cz - cpz)
        holder.add(meshGroup)
        group.add(holder)
      } else {
        meshGroup.position.set(cx - px, cy - py, cz - pz)
        group.add(meshGroup)
      }
    }
  }

  root.userData.kind = 'geo'
  return root
}

/** 鍘熺増 Java 妯″瀷鐨勭洅瀛?UV锛圡odelPart.Cube 甯冨眬锛?*/
function javaBoxGeometry(b, texW, texH, material) {
  const [ox, oy, oz] = b.origin
  const [w, h, d] = b.size
  const inf = b.inflate || 0
  // 原版 Cube 顶点（Y 向下、像素单位），构建时转 Y 向上
  let x0 = ox - inf
  let x1 = ox + w + inf
  const y0 = oy - inf
  const y1 = oy + h + inf
  const z0 = oz - inf
  const z1 = oz + d + inf
  if (b.mirror) {
    const swap = x0
    x0 = x1
    x1 = swap
  }

  const [u, v] = b.tex
  const f4 = u
  const f5 = u + d
  const f6 = u + d + w
  const f7 = u + d + w + w
  const f8 = u + d + w + d
  const f9 = u + d + w + d + w
  const f10 = v
  const f11 = v + d
  const f12 = v + d + h

  // 顶点数组、UV 角点、法线：逐行对应 ModelPart.Cube 构造器
  const v7 = [x0, y0, z0]
  const vA = [x1, y0, z0]
  const v1 = [x1, y1, z0]
  const v2 = [x0, y1, z0]
  const v3 = [x0, y0, z1]
  const v4 = [x1, y0, z1]
  const v5 = [x1, y1, z1]
  const v6 = [x0, y1, z1]

  const faces = [
    { verts: [v4, v3, v7, vA], uvs: [[f6, f10], [f5, f10], [f5, f11], [f6, f11]], normal: [0, -1, 0] },
    { verts: [v1, v2, v6, v5], uvs: [[f7, f11], [f6, f11], [f6, f10], [f7, f10]], normal: [0, 1, 0] },
    { verts: [v7, v3, v6, v2], uvs: [[f5, f11], [f4, f11], [f4, f12], [f5, f12]], normal: [-1, 0, 0] },
    { verts: [vA, v7, v2, v1], uvs: [[f6, f11], [f5, f11], [f5, f12], [f6, f12]], normal: [0, 0, -1] },
    { verts: [v4, vA, v1, v5], uvs: [[f8, f11], [f6, f11], [f6, f12], [f8, f12]], normal: [1, 0, 0] },
    { verts: [v3, v4, v5, v6], uvs: [[f9, f11], [f8, f11], [f8, f12], [f9, f12]], normal: [0, 0, 1] },
  ]

  const pos = []
  const nor = []
  const uv = []
  const idx = []
  for (const face of faces) {
    let verts = face.verts
    let uvs = face.uvs
    let normal = face.normal
    if (b.mirror) {
      verts = [...verts].reverse()
      uvs = [...uvs].reverse()
      normal = [-normal[0], normal[1], normal[2]]
    }
    const base = pos.length / 3
    for (let i = 0; i < 4; i += 1) {
      const p = verts[i]
      pos.push(p[0], -p[1], p[2])
      nor.push(...normal)
      uv.push(uvs[i][0] / texW, 1 - uvs[i][1] / texH)
    }
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3)
  }

  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  return new THREE.Mesh(g, material)
}

/** 鍘熺増 HumanoidModel / STModel / ApostleModel 鐨?Java 妯″瀷杩樺師 */
export function buildJavaModel(model, texture) {
  const texW = model.texW || 64
  const texH = model.texH || 128
  const material = new THREE.MeshLambertMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.05,
    side: THREE.DoubleSide,
  })

  const buildPart = (p) => {
    const group = new THREE.Group()
    group.name = p.name
    group.position.set(p.offset[0], -p.offset[1], p.offset[2])
    if (p.rotation && p.rotation.some((v) => v)) {
      group.rotation.order = 'ZYX'
      group.rotation.set(-p.rotation[0], p.rotation[1], -p.rotation[2])
    }
    for (const b of p.boxes || []) group.add(javaBoxGeometry(b, texW, texH, material))
    for (const c of p.children || []) group.add(buildPart(c))
    return group
  }

  const root = new THREE.Group()
  for (const p of model.parts) root.add(buildPart(p))
  root.scale.setScalar(1 / 16)
  root.userData.kind = 'java'
  return root
}

/** 鏍囧噯浜哄舰楠ㄦ灦锛堜粎淇濈暀缁欎互鍚庡彲鑳界殑 Java 妯″瀷浠ｇ悊锛屽綋鍓嶅浘閴存湭鍚敤锛?*/
export function buildHumanoidModel(texture) {
  const texW = 64
  const texH = 128
  const material = new THREE.MeshLambertMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.05,
    side: THREE.DoubleSide,
  })
  const root = new THREE.Group()

  const part = (tex, size, pos) => {
    const [w, h, d] = size
    const g = new THREE.Group()
    g.position.set(...pos)
    const rects = {
      west: [tex[0] + d + w, tex[1] + d, d, h],
      east: [tex[0], tex[1] + d, d, h],
      north: [tex[0] + d, tex[1] + d, w, h],
      south: [tex[0] + d + w + d, tex[1] + d, w, h],
      up: [tex[0] + d, tex[1], w, d],
      down: [tex[0] + d + w, tex[1] + d, w, -d],
    }
    const ox = -w / 2
    const oy = 0
    const oz = -d / 2
    const x0 = -(ox + w) / 16
    const x1 = -ox / 16
    const y0 = oy / 16
    const y1 = (oy + h) / 16
    const z0 = oz / 16
    const z1 = (oz + d) / 16
    const B = {
      blb: [x0, y0, z0],
      brb: [x0, y0, z1],
      tlb: [x0, y1, z0],
      trb: [x0, y1, z1],
      tlf: [x1, y1, z0],
      trf: [x1, y1, z1],
      blf: [x1, y0, z0],
      brf: [x1, y0, z1],
    }
    const faces = [
      ['west', [B.trb, B.tlb, B.blb, B.brb], [-1, 0, 0]],
      ['east', [B.tlf, B.trf, B.brf, B.blf], [1, 0, 0]],
      ['north', [B.tlb, B.tlf, B.blf, B.blb], [0, 0, -1]],
      ['south', [B.trf, B.trb, B.brb, B.brf], [0, 0, 1]],
      ['up', [B.trb, B.trf, B.tlf, B.tlb], [0, 1, 0]],
      ['down', [B.blb, B.blf, B.brf, B.brb], [0, -1, 0]],
    ]
    for (const [face, verts, normal] of faces) {
      let [u, v, uSize, vSize] = rects[face]
      if (face === 'down') {
        v += vSize
        vSize = -vSize
      }
      const uvs = quadUvs(u, v, uSize, Math.abs(vSize), texW, texH, false)
      g.add(new THREE.Mesh(makeQuad(verts, uvs, normal), material))
    }
    root.add(g)
  }

  part([0, 0], [8, 8, 8], [0, 24, 0])
  part([16, 16], [8, 12, 4], [0, 12, 0])
  part([40, 16], [4, 12, 4], [-6, 12, 0])
  part([32, 48], [4, 12, 4], [6, 12, 0])
  part([0, 16], [4, 12, 4], [-2, 0, 0])
  part([16, 48], [4, 12, 4], [2, 0, 0])

  root.userData.kind = 'humanoid'
  return root
}

/** 璐村浘鍔犺浇锛堝綋鍓嶄笉鍋氱櫧搴曟姞闄わ紝閬垮厤璇激鏈韩涓虹櫧鑹茬殑妯″瀷锛?*/
export function loadTexture(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      const tex = new THREE.CanvasTexture(canvas)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.magFilter = THREE.NearestFilter
      tex.minFilter = THREE.NearestFilter
      tex.generateMipmaps = false
      tex.userData = { width: canvas.width, height: canvas.height }
      resolve(tex)
    }
    img.onerror = () => reject(new Error(`texture load failed: ${url}`))
    img.src = url
  })
}

export function normalizeModel(root, target = 2.4) {
  root.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(root)
  if (box.isEmpty()) return { height: 0, width: 0, depth: 0 }
  const size = new THREE.Vector3()
  const center = new THREE.Vector3()
  box.getSize(size)
  box.getCenter(center)
  const maxDim = Math.max(size.x, size.y, size.z) || 1
  const scale = target / maxDim
  // 涓庡凡鏈夌缉鏀剧浉涔橈紙Java 妯″瀷鏍硅妭鐐硅嚜甯?1/16锛?
root.scale.multiplyScalar(scale)
  root.position.set(-center.x * scale, -center.y * scale, -center.z * scale)
  return { height: size.y * scale, width: size.x * scale, depth: size.z * scale }
}

export function disposeModel(root) {
  const seen = new Set()
  root.traverse((obj) => {
    if (obj.isMesh) {
      if (obj.geometry) obj.geometry.dispose()
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      for (const m of mats) {
        if (m && !seen.has(m)) {
          seen.add(m)
          m.dispose()
        }
      }
    }
  })
}
