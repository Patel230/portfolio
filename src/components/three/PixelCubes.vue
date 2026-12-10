<template>
  <canvas ref="canvasRef" class="pixel-cubes" aria-hidden="true"></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion } from '@/utils/motion.js'

// Decorative Three.js scene: flat-shaded pixel cubes with ink edges,
// floating around the hero screenshot card. Rendered at reduced internal
// resolution and upscaled with `image-rendering: pixelated` for the
// chunky pixel look. Three.js itself is lazy-loaded (dynamic import) so
// it never blocks first paint, and the loop pauses off-screen.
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
    return // WebGL/Three unavailable — scene still works without cubes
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
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
  camera.position.set(0, 0, 10)

  const rand = mulberry32(20261210)
  const group = new THREE.Group()
  const cubes = []
  const edgeMats = []

  const edgeColor = () => (document.documentElement.dataset.theme === 'dark' ? 0xf3f2ee : 0x141414)

  for (let i = 0; i < 18; i++) {
    const size = 0.3 + rand() * 0.55
    const color = PALETTE[i % PALETTE.length]
    const geo = new THREE.BoxGeometry(size, size, size)
    const mat = new THREE.MeshBasicMaterial({ color })
    const mesh = new THREE.Mesh(geo, mat)

    const edgeMat = new THREE.LineBasicMaterial({
      color: edgeColor(),
      transparent: true,
      opacity: 0.55
    })
    edgeMats.push(edgeMat)
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat))

    // Ring distribution keeps cubes around the card instead of behind it.
    const angle = (i / 18) * Math.PI * 2 + rand() * 0.35
    const radiusX = 3.4 + rand() * 1.5
    const radiusY = 1.9 + rand() * 1.0
    mesh.position.set(
      Math.cos(angle) * radiusX,
      Math.sin(angle) * radiusY * 0.78,
      -3.5 + rand() * 3
    )
    mesh.rotation.set(rand() * Math.PI, rand() * Math.PI, 0)

    group.add(mesh)
    cubes.push({
      mesh,
      baseY: mesh.position.y,
      phase: rand() * Math.PI * 2,
      bobSpeed: 0.5 + rand() * 0.8,
      rotSpeed: (rand() - 0.5) * 0.9
    })
  }
  scene.add(group)

  const parent = canvas.parentElement
  function resize() {
    if (!parent) return
    const w = parent.clientWidth
    const h = parent.clientHeight
    if (!w || !h) return
    renderer.setSize(Math.floor(w * 0.45), Math.floor(h * 0.45), false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()

  const reducedMotion = prefersReducedMotion()
  const clock = new THREE.Clock()
  let visible = true
  const target = { x: 0, y: 0 }

  function renderFrame() {
    const t = clock.getElapsedTime()
    for (const c of cubes) {
      c.mesh.position.y = c.baseY + Math.sin(t * c.bobSpeed + c.phase) * 0.16
      c.mesh.rotation.y += c.rotSpeed * 0.016
      c.mesh.rotation.x += c.rotSpeed * 0.6 * 0.016
    }
    group.rotation.y += (target.x * 0.35 - group.rotation.y) * 0.04
    group.rotation.x += (target.y * 0.22 - group.rotation.x) * 0.04
    renderer.render(scene, camera)
  }

  function loop() {
    if (visible) renderFrame()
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

  const resizeObserver = parent ? new ResizeObserver(resize) : null
  if (resizeObserver && parent) resizeObserver.observe(parent)

  const visibilityObserver = new IntersectionObserver(
    entries => {
      visible = entries[0].isIntersecting
      if (visible && reducedMotion) renderFrame()
    },
    { threshold: 0.05 }
  )
  visibilityObserver.observe(canvas)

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
    resizeObserver?.disconnect()
    visibilityObserver.disconnect()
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
.pixel-cubes {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  pointer-events: none;
  z-index: 1;
}
</style>
