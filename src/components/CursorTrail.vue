<template>
  <canvas ref="canvasRef" class="cursor-trail" aria-hidden="true"></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion } from '@/utils/motion.js'

// Pixel sparkle trail following the pointer — small colored squares
// spawn under the cursor and fade out. Desktop fine-pointer only;
// disabled entirely for reduced motion and touch.
const canvasRef = ref(/** @type {HTMLCanvasElement | null} */ (null))

const PALETTE = ['#045df3', '#ec4899', '#8b5cf6', '#06b6d4', '#fdd70d', '#e17e1b', '#22c55e']

let raf = 0
let running = false
/** @type {{x:number,y:number,vx:number,vy:number,size:number,life:number,color:string,diamond:boolean}[]} */
let particles = []
let lastSpawn = 0

function resize() {
  const canvas = canvasRef.value
  if (!canvas) return
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
}

function spawn(x, y) {
  const now = performance.now()
  if (now - lastSpawn < 24 || particles.length > 42) return
  lastSpawn = now
  for (let i = 0; i < 2; i++) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 0.9,
      vy: -0.4 - Math.random() * 0.9,
      size: 3 + Math.random() * 5,
      life: 1,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      diamond: Math.random() > 0.5
    })
  }
  if (!running) {
    running = true
    raf = requestAnimationFrame(tick)
  }
}

function tick() {
  const canvas = canvasRef.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) {
    running = false
    return
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  particles = particles.filter(p => p.life > 0)
  for (const p of particles) {
    p.x += p.vx
    p.y += p.vy
    p.vy += 0.015
    p.life -= 0.022
    ctx.globalAlpha = Math.max(p.life, 0) * 0.85
    ctx.fillStyle = p.color
    const s = p.size * (0.4 + p.life * 0.6)
    if (p.diamond) {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(Math.PI / 4)
      ctx.fillRect(-s / 2, -s / 2, s, s)
      ctx.restore()
    } else {
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s)
    }
  }
  ctx.globalAlpha = 1
  if (particles.length) {
    raf = requestAnimationFrame(tick)
  } else {
    running = false
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }
}

let onMove = null
let cleanup = null

onMounted(() => {
  if (prefersReducedMotion()) return
  if (!window.matchMedia?.('(pointer: fine)').matches) return
  resize()
  onMove = e => spawn(e.clientX, e.clientY)
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('resize', resize)
  cleanup = () => {
    cancelAnimationFrame(raf)
    running = false
    particles = []
    if (onMove) window.removeEventListener('pointermove', onMove)
    window.removeEventListener('resize', resize)
  }
})

onBeforeUnmount(() => {
  cleanup?.()
  cleanup = null
})
</script>

<style scoped>
.cursor-trail {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
</style>
