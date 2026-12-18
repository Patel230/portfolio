<template>
  <canvas ref="canvasRef" class="site-bg" aria-hidden="true"></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion } from '@/utils/motion.js'

// Keep the artwork in one fixed, non-interactive background on every route.
const canvasRef = ref(/** @type {HTMLCanvasElement | null} */ (null))

const PALETTE = ['#625be7', '#9a67e7', '#ec7f98', '#55bba3', '#f0b84f', '#75b7e9']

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
    return
  }
  if (!canvas.isConnected) return

  if (!canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' }))
    return
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power'
    })
  } catch {
    return
  }

  renderer.setPixelRatio(1)
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100)
  camera.position.set(0, 0, 11)
  const rand = mulberry32(20261218)
  const group = new THREE.Group()
  scene.add(new THREE.HemisphereLight(0xfff8fd, 0x77749c, 1.7))
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2)
  keyLight.position.set(-4, 5, 8)
  scene.add(keyLight)
  const floaters = []
  const edgeColor = () => (document.documentElement.dataset.theme === 'dark' ? 0xc6c2ff : 0x4a477e)
  const edges = new THREE.LineBasicMaterial({
    color: edgeColor(),
    transparent: true,
    opacity: 0.34
  })
  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  const count = window.innerWidth < 700 ? 10 : 24
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + rand() * 0.16
    const z = -7 + rand() * 3.5
    const r = (camera.position.z - z) * tanHalfFov * (0.9 + rand() * 0.13)
    const size = 0.13 + rand() * 0.13
    const geometry = [
      () => new THREE.BoxGeometry(size * 1.6, size * 1.6, size * 1.6),
      () => new THREE.OctahedronGeometry(size),
      () => new THREE.TorusGeometry(size, 0.042, 8, 24),
      () => new THREE.DodecahedronGeometry(size)
    ][i % 4]()
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({
        color: PALETTE[Math.floor(rand() * PALETTE.length)],
        roughness: 0.45,
        metalness: 0.08,
        flatShading: true,
        transparent: true,
        opacity: 0.75
      })
    )
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edges))
    mesh.position.set(0, Math.sin(angle) * r, z)
    mesh.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI)
    group.add(mesh)
    floaters.push({
      mesh,
      x: Math.cos(angle) * r,
      baseY: mesh.position.y,
      phase: rand() * Math.PI * 2,
      speed: 0.24 + rand() * 0.34,
      rotation: 0.12 + rand() * 0.24
    })
  }

  // Keep the small, decorative orbital scene in the background.
  const featureGroup = new THREE.Group()
  group.add(featureGroup)
  const sphere = new THREE.SphereGeometry(1, 24, 16)
  const sun = new THREE.Mesh(
    sphere,
    new THREE.MeshStandardMaterial({ color: 0xffb742, emissive: 0xff800c, emissiveIntensity: 2 })
  )
  sun.scale.setScalar(0.36)
  featureGroup.add(sun)
  const solarGlow = new THREE.Mesh(
    sphere,
    new THREE.MeshBasicMaterial({
      color: 0xffb02d,
      opacity: 0.12,
      transparent: true,
      depthWrite: false
    })
  )
  featureGroup.add(solarGlow)
  const paths = new THREE.LineBasicMaterial({ color: 0x9187eb, transparent: true, opacity: 0.34 })
  const planets = [
    [0.65, 0.08, 0xb7a891],
    [1, 0.12, 0xffb756],
    [1.42, 0.16, 0x449aff],
    [1.8, 0.11, 0xf16f57],
    [2.45, 0.26, 0xe8a674],
    [2.97, 0.2, 0xffcc83],
    [3.42, 0.15, 0x52d7d5],
    [3.88, 0.14, 0x6e7afb]
  ].map(([orbit, radius, color], i) => {
    const curve = new THREE.EllipseCurve(0, 0, orbit, orbit * 0.56)
    featureGroup.add(
      new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(curve.getPoints(100)), paths)
    )
    const mesh = new THREE.Mesh(sphere, new THREE.MeshStandardMaterial({ color }))
    mesh.scale.setScalar(radius)
    featureGroup.add(mesh)
    if (i === 5) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.25, 1.85, 40),
        new THREE.MeshBasicMaterial({ color: 0xffdb91, side: THREE.DoubleSide })
      )
      ring.rotation.x = 1.22
      mesh.add(ring)
    }
    const moon =
      i === 2 ? new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({ color: 0xd8d6f2 })) : null
    if (moon) {
      moon.scale.setScalar(0.042)
      featureGroup.add(moon)
    }
    return {
      mesh,
      moon,
      orbit,
      speed: 0.55 / orbit,
      phase: rand() * 2 * Math.PI,
      tilt: rand() * 0.4
    }
  })
  const rocks = Array.from({ length: 180 }, () => {
    const a = rand() * Math.PI * 2,
      r = 2 + rand() * 0.2
    return new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0)
  })
  const asteroidBelt = new THREE.Points(
    new THREE.BufferGeometry().setFromPoints(rocks),
    new THREE.PointsMaterial({ color: 0xac96da, size: 0.036 })
  )
  asteroidBelt.scale.y = 0.56
  featureGroup.add(asteroidBelt)
  const comet = new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({ color: 0x8bdfff }))
  comet.scale.setScalar(0.052)
  const cometTailGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(),
    new THREE.Vector3()
  ])
  featureGroup.add(
    comet,
    new THREE.Line(
      cometTailGeometry,
      new THREE.LineBasicMaterial({ color: 0x86cfff, opacity: 0.6, transparent: true })
    )
  )

  // Smooth, colored points drift independently through the full scene.
  const sparkCount = window.innerWidth < 700 ? 100 : 260
  const sparkPositions = new Float32Array(sparkCount * 3)
  const sparkBasePositions = new Float32Array(sparkCount * 3)
  const sparkColors = new Float32Array(sparkCount * 3)
  const sparkPhases = new Float32Array(sparkCount)
  const sparkSpeeds = new Float32Array(sparkCount)
  const sparkColor = new THREE.Color()
  for (let i = 0; i < sparkCount; i++) {
    sparkPositions[i * 3] = (rand() - 0.5) * 17
    sparkPositions[i * 3 + 1] = (rand() - 0.5) * 16
    sparkPositions[i * 3 + 2] = -8 + rand() * 5
    sparkBasePositions[i * 3] = sparkPositions[i * 3]
    sparkBasePositions[i * 3 + 1] = sparkPositions[i * 3 + 1]
    sparkBasePositions[i * 3 + 2] = sparkPositions[i * 3 + 2]
    sparkColor.set(PALETTE[Math.floor(rand() * PALETTE.length)])
    sparkColors[i * 3] = sparkColor.r
    sparkColors[i * 3 + 1] = sparkColor.g
    sparkColors[i * 3 + 2] = sparkColor.b
    sparkPhases[i] = rand() * Math.PI * 2
    sparkSpeeds[i] = 0.2 + rand() * 0.6
  }
  const sparkGeometry = new THREE.BufferGeometry()
  sparkGeometry.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3))
  sparkGeometry.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3))
  const sparkMaterial = new THREE.PointsMaterial({
    size: 0.09,
    vertexColors: true,
    transparent: true,
    opacity: 0.58,
    sizeAttenuation: true,
    depthWrite: false
  })
  const sparks = new THREE.Points(sparkGeometry, sparkMaterial)
  group.add(sparks)
  scene.add(group)

  const reducedMotion = prefersReducedMotion()
  const target = { x: 0, y: 0 }
  let elapsed = 0
  let previousFrame = 0

  function resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    if (!w || !h) return
    const scale = w < 700 ? 0.58 : 0.76
    renderer.setSize(Math.max(1, Math.floor(w * scale)), Math.max(1, Math.floor(h * scale)), false)
    featureGroup.position.set(w < 700 ? 1.35 : 5.05, w < 700 ? 2.1 : 3.8, -3.2)
    featureGroup.scale.setScalar(w < 700 ? 0.62 : 0.86)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    sparks.scale.x = camera.aspect
    for (const f of floaters) f.mesh.position.x = f.x * camera.aspect
    if (reducedMotion) renderFrame()
  }
  resize()

  function renderFrame(now = performance.now()) {
    const dt = previousFrame ? Math.min((now - previousFrame) / 1000, 0.05) : 0
    previousFrame = now
    elapsed += dt

    for (const floater of floaters) {
      floater.mesh.position.y =
        floater.baseY + Math.sin(elapsed * floater.speed + floater.phase) * 0.2
      floater.mesh.rotation.x += floater.rotation * dt
      floater.mesh.rotation.y -= floater.rotation * 0.72 * dt
    }

    sun.rotation.y = elapsed * 0.12
    sun.rotation.x = Math.sin(elapsed * 0.08) * 0.04
    sun.material.emissiveIntensity = 2 + Math.sin(elapsed * 1.2) * 0.22
    solarGlow.scale.setScalar(1 + Math.sin(elapsed * 1.1) * 0.055)
    solarGlow.material.opacity = 0.1 + (Math.sin(elapsed * 1.1) + 1) * 0.025
    featureGroup.rotation.z = Math.sin(elapsed * 0.055) * 0.035
    asteroidBelt.rotation.z = elapsed * 0.045
    for (const [index, planet] of planets.entries()) {
      const angle = elapsed * planet.speed + planet.phase
      planet.mesh.position.set(
        Math.cos(angle) * planet.orbit,
        Math.sin(angle) * planet.orbit * 0.56,
        Math.sin(angle * 0.42 + planet.tilt) * 0.12
      )
      planet.mesh.rotation.y += dt * (0.28 + index * 0.035)
      planet.mesh.rotation.x = planet.tilt
      if (planet.moon) {
        const moonAngle = elapsed * 1.5 + planet.phase
        planet.moon.position.set(
          planet.mesh.position.x + Math.cos(moonAngle) * 0.22,
          planet.mesh.position.y + Math.sin(moonAngle) * 0.14,
          planet.mesh.position.z + 0.12
        )
      }
    }

    const cometAngle = elapsed * 0.3 + 0.8
    const cometX = Math.cos(cometAngle) * 4.05
    const cometY = Math.sin(cometAngle) * 1.05
    const cometZ = Math.sin(cometAngle * 0.55) * 0.18
    comet.position.set(cometX, cometY, cometZ)
    const tailPositions = cometTailGeometry.attributes.position.array
    tailPositions[0] = cometX
    tailPositions[1] = cometY
    tailPositions[2] = cometZ
    tailPositions[3] = cometX + Math.sin(cometAngle) * 0.72
    tailPositions[4] = cometY - Math.cos(cometAngle) * 0.72
    tailPositions[5] = cometZ - 0.06
    cometTailGeometry.attributes.position.needsUpdate = true

    const sparkAttribute = sparkGeometry.attributes.position
    for (let i = 0; i < sparkCount; i++) {
      const offset = i * 3
      const phase = sparkPhases[i]
      const speed = sparkSpeeds[i]
      sparkPositions[offset] = sparkBasePositions[offset] + Math.sin(elapsed * speed + phase) * 0.24
      sparkPositions[offset + 1] =
        sparkBasePositions[offset + 1] + Math.cos(elapsed * speed * 0.73 + phase) * 0.2
    }
    sparkAttribute.needsUpdate = true
    sparkMaterial.opacity = 0.38 + (Math.sin(elapsed * 1.5) + 1) * 0.15
    group.rotation.y += (target.x * 0.055 - group.rotation.y) * Math.min(1, dt * 2.6)
    group.rotation.x += (target.y * 0.04 - group.rotation.x) * Math.min(1, dt * 2.6)
    group.position.y = Math.sin(elapsed * 0.28) * 0.14
    renderer.render(scene, camera)
  }

  function loop(now) {
    if (now - previousFrame >= 1000 / 30) renderFrame(now)
    rafId = requestAnimationFrame(loop)
  }

  if (reducedMotion) renderFrame()
  else if (!document.hidden) rafId = requestAnimationFrame(loop)

  function onVisibilityChange() {
    if (document.hidden) {
      cancelAnimationFrame(rafId)
      rafId = 0
    } else if (!reducedMotion && !rafId) {
      previousFrame = 0
      rafId = requestAnimationFrame(loop)
    }
  }

  const finePointer = window.matchMedia('(pointer: fine)').matches
  const onPointerMove = event => {
    target.x = (event.clientX / window.innerWidth - 0.5) * 2
    target.y = (event.clientY / window.innerHeight - 0.5) * 2
  }
  if (!reducedMotion && finePointer)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', onVisibilityChange)

  const themeObserver = new MutationObserver(() => {
    edges.color.setHex(edgeColor())
    if (reducedMotion) renderFrame()
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  })
  cleanup = () => {
    themeObserver.disconnect()
    cancelAnimationFrame(rafId)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', onVisibilityChange)

    scene.traverse(object => {
      const mesh = /** @type {any} */ (object)
      mesh.geometry?.dispose?.()
      const material = mesh.material
      if (Array.isArray(material)) material.forEach(item => item.dispose())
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
