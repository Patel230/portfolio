<template>
  <canvas ref="canvasRef" class="site-bg" aria-hidden="true"></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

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

  // Check capability before fetching the optional renderer.
  /** @type {WebGLContextAttributes} */
  const options = {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power'
  }
  let THREE, renderer
  try {
    const context = canvas.getContext('webgl2', options)
    if (!context) return
    THREE = await import('./threeRenderer.js')
    if (!canvas.isConnected) return
    renderer = new THREE.WebGLRenderer({ canvas, context, ...options })
  } catch {
    // The portfolio still works offline and on browsers without WebGL.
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
  const edges = new THREE.ShaderMaterial({
    uniforms: { tint: { value: new THREE.Color(edgeColor()) } },
    transparent: true,
    vertexShader: `
      attribute mat4 transform;
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * transform * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 tint;
      void main() {
        gl_FragColor = vec4(tint, 0.34);
        #include <colorspace_fragment>
      }`
  })
  const surface = new THREE.MeshStandardMaterial({
    roughness: 0.45,
    metalness: 0.08,
    flatShading: true,
    transparent: true,
    opacity: 0.75
  })
  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  const count = window.innerWidth < 700 ? 10 : 24

  // Each shape family uses one surface draw and one outline draw. They share
  // the same transform buffer, so the outlines stay aligned during rotation.
  const shapes = [
    new THREE.BoxGeometry(1.6, 1.6, 1.6),
    new THREE.OctahedronGeometry(1),
    new THREE.TorusGeometry(1, 0.21, 8, 24),
    new THREE.DodecahedronGeometry(1)
  ]
  const batches = shapes.map((geometry, index) => {
    const instances = Math.ceil((count - index) / shapes.length)
    const solid = new THREE.InstancedMesh(geometry, surface, instances)
    solid.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    const lines = new THREE.InstancedBufferGeometry()
    lines.setAttribute('position', new THREE.EdgesGeometry(geometry).getAttribute('position'))
    lines.setAttribute('transform', solid.instanceMatrix)
    lines.instanceCount = instances
    const outline = new THREE.LineSegments(lines, edges)
    // A batch spans the viewport and its instances move on every frame.
    solid.frustumCulled = outline.frustumCulled = false
    outline.renderOrder = 1
    group.add(solid, outline)
    return { solid, outline }
  })
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + rand() * 0.16
    const z = -7 + rand() * 3.5
    const r = (camera.position.z - z) * tanHalfFov * (0.9 + rand() * 0.13)
    const size = 0.13 + rand() * 0.13
    const { solid } = batches[i % shapes.length]
    const instance = Math.floor(i / shapes.length)
    solid.setColorAt(instance, new THREE.Color(PALETTE[Math.floor(rand() * PALETTE.length)]))
    const mesh = new THREE.Object3D()
    mesh.scale.setScalar(size)
    mesh.position.set(0, Math.sin(angle) * r, z)
    mesh.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI)
    floaters.push({
      solid,
      instance,
      mesh,
      x: Math.cos(angle) * r,
      baseY: mesh.position.y,
      phase: rand() * Math.PI * 2,
      speed: 0.24 + rand() * 0.34,
      rotation: 0.12 + rand() * 0.24
    })
  }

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

  const target = { x: 0, y: 0 }
  let elapsed = 0
  let previousFrame = 0

  function resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    if (!w || !h) return
    // Keep small geometry crisp on phones and cap the cost of full-screen rendering.
    const scale = Math.min(1, Math.sqrt(1200000 / (w * h)))
    renderer.setSize(Math.max(1, Math.floor(w * scale)), Math.max(1, Math.floor(h * scale)), false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    sparks.scale.x = camera.aspect
    for (const f of floaters) f.mesh.position.x = f.x * camera.aspect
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
      floater.mesh.updateMatrix()
      floater.solid.setMatrixAt(floater.instance, floater.mesh.matrix)
    }
    for (const { solid } of batches) solid.instanceMatrix.needsUpdate = true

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

  const frameInterval = 1000 / 30
  let nextFrame = 0
  function loop(now) {
    if (now >= nextFrame) {
      renderFrame(now)
      // Keep fractional frame time so a 60 Hz display doesn't regularly skip a tick.
      nextFrame = now + frameInterval - ((now - nextFrame) % frameInterval)
    }
    rafId = requestAnimationFrame(loop)
  }

  function syncPlayback() {
    if (
      document.hidden ||
      renderer.getContext().isContextLost() ||
      document.querySelector('dialog[open], .lightbox')
    ) {
      cancelAnimationFrame(rafId)
      rafId = 0
    } else if (!rafId) {
      previousFrame = 0
      nextFrame = 0
      rafId = requestAnimationFrame(loop)
    }
  }

  const finePointer = window.matchMedia('(pointer: fine)').matches
  const onPointerMove = event => {
    target.x = (event.clientX / window.innerWidth - 0.5) * 2
    target.y = (event.clientY / window.innerHeight - 0.5) * 2
  }
  if (finePointer) window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('resize', resize)
  // Vue teleports the screenshot viewer to body. Native dialogs emit toggle.
  const overlayObserver = new MutationObserver(syncPlayback)
  overlayObserver.observe(document.body, { childList: true })
  document.addEventListener('toggle', syncPlayback, true)
  document.addEventListener('visibilitychange', syncPlayback)
  canvas.addEventListener('webglcontextlost', syncPlayback)
  canvas.addEventListener('webglcontextrestored', syncPlayback)
  syncPlayback()

  const themeObserver = new MutationObserver(() => {
    edges.uniforms.tint.value.setHex(edgeColor())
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
    overlayObserver.disconnect()
    document.removeEventListener('toggle', syncPlayback, true)
    document.removeEventListener('visibilitychange', syncPlayback)
    canvas.removeEventListener('webglcontextlost', syncPlayback)
    canvas.removeEventListener('webglcontextrestored', syncPlayback)
    for (const { solid, outline } of batches) {
      solid.dispose()
      solid.geometry.dispose()
      outline.geometry.dispose()
    }
    surface.dispose()
    edges.dispose()
    sparkGeometry.dispose()
    sparkMaterial.dispose()
    renderer.dispose()
  }
})

onBeforeUnmount(() => {
  cleanup?.()
  cleanup = null
})
</script>
