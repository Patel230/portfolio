<template>
  <canvas ref="canvasRef" class="site-bg" aria-hidden="true"></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion } from '@/utils/motion.js'

// Site-wide animated Three.js background: flat-shaded pixel cubes with
// ink edges clustered toward the viewport edges (so text stays clear),
// plus twinkling pixel sparkles, all drifting with pointer parallax.
// Rendered at reduced internal resolution and upscaled pixelated for the
// chunky look. Three.js is lazy-loaded (dynamic import) so it never
// blocks first paint; the loop auto-pauses when the tab is hidden (rAF)
// and renders a single static frame under reduced motion.
const canvasRef = ref(/** @type {HTMLCanvasElement | null} */ (null))

const PALETTE = ['#045df3', '#ffbedc', '#fdd70d', '#e17e1b', '#2f7bff', '#fef8e5']

// Deterministic pseudo-random so the field is stable between renders.
function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

let rafId = 0
let cleanup = null

onMounted(async () => {
  const canvas = canvasRef.value
  if (!canvas) return

  let THREE
  try {
    THREE = await import('three')
  } catch {
    return // WebGL/Three unavailable — pages still work without the bg
  }
  if (!canvas.isConnected) return

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
  } catch {
    return
  }
  renderer.setPixelRatio(1)
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100)
  camera.position.set(0, 0, 11)

  const rand = mulberry32(20261210)
  const group = new THREE.Group()
  const cubes = []
  /** @type {any[]} */
  const edgeMats = []

  const edgeColor = () => (document.documentElement.dataset.theme === 'dark' ? 0xf3f2ee : 0x141414)

  function addCube(x, y, z, size, opacity) {
    const color = PALETTE[Math.floor(rand() * PALETTE.length)]
    const geo = new THREE.BoxGeometry(size, size, size)
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
    const mesh = new THREE.Mesh(geo, mat)

    const edgeMat = new THREE.LineBasicMaterial({
      color: edgeColor(),
      transparent: true,
      opacity: 0.45
    })
    edgeMats.push(edgeMat)
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat))

    mesh.position.set(x, y, z)
    mesh.rotation.set(rand() * Math.PI, rand() * Math.PI, 0)
    group.add(mesh)
    cubes.push({
      mesh,
      baseY: y,
      phase: rand() * Math.PI * 2,
      bobSpeed: 0.4 + rand() * 0.8,
      rotSpeed: (rand() - 0.5) * 1.1
    })
  }

  // Place cubes by screen-space fraction of the frustum at their depth,
  // so the ring stays at the viewport edges (text in the middle clear)
  // no matter their distance from the camera.
  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  const viewAspect = window.innerWidth / Math.max(window.innerHeight, 1)
  function screenPos(fraction, angle) {
    const z = -7 + rand() * 3.5
    const dist = camera.position.z - z
    const halfH = dist * tanHalfFov
    const halfW = halfH * viewAspect
    return {
      x: Math.cos(angle) * halfW * fraction,
      y: Math.sin(angle) * halfH * fraction,
      z
    }
  }

  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2 + rand() * 0.3
    const p = screenPos(0.88 + rand() * 0.12, angle)
    addCube(p.x, p.y, p.z, 0.28 + rand() * 0.3, 0.7 + rand() * 0.25)
  }
  // A few tiny, distant cubes toward the middle for depth (never dominant).
  for (let i = 0; i < 6; i++) {
    const p = screenPos(0.25 + rand() * 0.25, rand() * Math.PI * 2)
    addCube(p.x, p.y, -8 + rand() * 2, 0.12 + rand() * 0.15, 0.5)
  }

  // Twinkling pixel sparkles (square points in the palette colors).
  const sparkCount = 170
  const sparkPos = new Float32Array(sparkCount * 3)
  const sparkCol = new Float32Array(sparkCount * 3)
  const tmpColor = new THREE.Color()
  for (let i = 0; i < sparkCount; i++) {
    sparkPos[i * 3] = (rand() - 0.5) * 17
    sparkPos[i * 3 + 1] = (rand() - 0.5) * 9
    sparkPos[i * 3 + 2] = -8 + rand() * 5
    tmpColor.set(PALETTE[Math.floor(rand() * PALETTE.length)])
    sparkCol[i * 3] = tmpColor.r
    sparkCol[i * 3 + 1] = tmpColor.g
    sparkCol[i * 3 + 2] = tmpColor.b
  }
  const sparkGeo = new THREE.BufferGeometry()
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3))
  sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3))
  const sparkMat = new THREE.PointsMaterial({
    size: 0.13,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    sizeAttenuation: true
  })
  group.add(new THREE.Points(sparkGeo, sparkMat))

  scene.add(group)

  function resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    if (!w || !h) return
    renderer.setSize(Math.floor(w * 0.4), Math.floor(h * 0.4), false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()

  const reducedMotion = prefersReducedMotion()
  const clock = new THREE.Clock()
  const target = { x: 0, y: 0 }

  function renderFrame() {
    const t = clock.getElapsedTime()
    for (const c of cubes) {
      c.mesh.position.y = c.baseY + Math.sin(t * c.bobSpeed + c.phase) * 0.16
      c.mesh.rotation.y += c.rotSpeed * 0.016
      c.mesh.rotation.x += c.rotSpeed * 0.6 * 0.016
    }
    sparkMat.opacity = 0.55 + Math.sin(t * 1.4) * 0.18
    group.rotation.y += (target.x * 0.06 - group.rotation.y) * 0.045
    group.rotation.x += (target.y * 0.04 - group.rotation.x) * 0.045
    group.position.y = Math.sin(t * 0.25) * 0.08
    renderer.render(scene, camera)
  }

  function loop() {
    renderFrame()
    rafId = requestAnimationFrame(loop)
  }

  if (reducedMotion) {
    renderFrame() // one static frame, no loop
  } else {
    rafId = requestAnimationFrame(loop)
  }

  const onPointerMove = e => {
    target.x = (e.clientX / window.innerWidth - 0.5) * 2
    target.y = (e.clientY / window.innerHeight - 0.5) * 2
  }
  if (!reducedMotion) window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('resize', resize)

  const themeObserver = new MutationObserver(() => {
    const color = edgeColor()
    for (const m of edgeMats) m.color.setHex(color)
    if (reducedMotion) renderFrame()
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  })

  cleanup = () => {
    cancelAnimationFrame(rafId)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('resize', resize)
    themeObserver.disconnect()
    scene.traverse(obj => {
      const mesh = /** @type {any} */ (obj)
      mesh.geometry?.dispose?.()
      const material = mesh.material
      if (Array.isArray(material)) material.forEach(m => m.dispose())
      else material?.dispose?.()
    })
    renderer.dispose()
  }
})

onBeforeUnmount(() => {
  cleanup?.()
  cleanup = null
})
</script>

<style scoped>
.site-bg {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  pointer-events: none;
  z-index: 0;
}
</style>
