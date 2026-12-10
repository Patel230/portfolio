<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-inner">
      <div class="hero-text fade-in-up" data-reveal>
        <p class="sr-only">
          Lakshman Patel — Full Stack AI Engineer, AI Agent Systems Builder, Open Source
          Contributor.
        </p>
        <p class="hero-sticker">
          <span class="hero-sticker-dot" aria-hidden="true"></span>
          Currently @
          <a href="https://omninode.ai/" target="_blank" rel="noopener noreferrer">OmniNode</a>
        </p>
        <h1 id="hero-title" class="hero-title">
          I build real things<br class="hero-br" />
          with AI.
          <span class="text-blue"
            >And ship<br class="hero-br" />
            them end to end.</span
          >
        </h1>
        <p class="hero-description">
          I build production-ready full-stack applications with AI — Python, TypeScript, Go, AWS and
          Cloudflare.<br class="hero-br-x" />
          Founder of
          <a
            class="inline-link"
            href="https://riverraftlabs.com/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-blue" aria-hidden="true"
              ><Icon name="sparkles" :size="15" /></span
            >RiverRaftLabs</a
          >,
          <a
            class="inline-link"
            href="https://graycodeai.com/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-pink" aria-hidden="true"
              ><Icon name="bot" :size="15" /></span
            >GrayCodeAI</a
          >,
          <a
            class="inline-link"
            href="https://gateandtech.in/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-yellow" aria-hidden="true"
              ><Icon name="graduation-cap" :size="15" /></span
            >GATEAndTech</a
          >,
          <a
            class="inline-link"
            href="https://usetrace.si/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-orange" aria-hidden="true"
              ><Icon name="activity" :size="15" /></span
            >Trace</a
          >,
          <a
            class="inline-link"
            href="https://postlysocial.net/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-blue" aria-hidden="true"
              ><Icon name="send" :size="15" /></span
            >Postly</a
          >
          and
          <a
            class="inline-link"
            href="https://usevaultly.dev/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-yellow" aria-hidden="true"
              ><Icon name="lock" :size="15" /></span
            >Vaultly</a
          >.
        </p>
        <div class="hero-links">
          <a href="#projects" class="btn btn-primary">
            See my work
            <LucideArrowDown class="btn-arrow" aria-hidden="true" />
          </a>
          <a href="#contact" class="hero-ghost">Get in touch <span aria-hidden="true">→</span></a>
        </div>
        <p class="hero-stats-line">
          <strong>3+</strong> years experience <span aria-hidden="true">·</span>
          <strong>30+</strong> projects shipped <span aria-hidden="true">·</span>
          <strong>13K+</strong> GitHub contributions
        </p>
      </div>

      <div
        class="hero-scene fade-in-up"
        data-reveal
        @mousemove="onSceneMove"
        @mouseleave="onSceneLeave"
        @mouseenter="stopSlideTimer"
        @focusin="stopSlideTimer"
        @focusout="startSlideTimer"
      >
        <div class="scene-grid" aria-hidden="true"></div>
        <svg
          class="scene-graph"
          viewBox="0 0 800 560"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <g class="graph-edges">
            <polyline points="60,90 210,60 340,130 520,80 700,150" />
            <polyline points="80,470 240,400 430,480 620,410 740,470" />
            <line x1="210" y1="60" x2="240" y2="400" />
            <line x1="520" y1="80" x2="430" y2="480" />
            <line x1="340" y1="130" x2="430" y2="480" />
            <line x1="60" y1="90" x2="80" y2="470" />
            <line x1="700" y1="150" x2="740" y2="470" />
          </g>
          <circle cx="60" cy="90" r="6" fill="#ec4899" />
          <circle cx="210" cy="60" r="5" fill="#06b6d4" />
          <circle cx="340" cy="130" r="7" fill="#8b5cf6" />
          <circle cx="520" cy="80" r="5" fill="#fdd70d" />
          <circle cx="700" cy="150" r="6" fill="#ec4899" />
          <circle cx="80" cy="470" r="5" fill="#22c55e" />
          <circle cx="240" cy="400" r="7" fill="#045df3" />
          <circle cx="430" cy="480" r="6" fill="#8b5cf6" />
          <circle cx="620" cy="410" r="5" fill="#06b6d4" />
          <circle cx="740" cy="470" r="7" fill="#fdd70d" />
          <circle cx="340" cy="130" r="12" class="gn-pulse" />
          <circle cx="240" cy="400" r="12" class="gn-pulse" style="animation-delay: 0.8s" />
          <circle cx="700" cy="150" r="12" class="gn-pulse" style="animation-delay: 1.6s" />
        </svg>

        <div ref="sceneCardRef" class="raft-panel" aria-hidden="true">
          <svg class="raft-deco deco-tl" viewBox="0 0 48 48" focusable="false">
            <polygon
              points="24,3 43,24 24,45 5,24"
              fill="#38bdf8"
              stroke="#11182a"
              stroke-width="3"
            />
            <rect
              x="19"
              y="19"
              width="10"
              height="10"
              fill="#ffffff"
              transform="rotate(45 24 24)"
            />
            <rect x="10" y="10" width="7" height="7" fill="#bae6fd" />
          </svg>
          <div class="raft-head">
            <span class="raft-hash">#</span>
            <span class="raft-channel">building</span>
            <span class="raft-window"><i class="on"></i><i></i><i></i></span>
            <span class="raft-members"
              ><LucideUsers :size="15" aria-hidden="true" />{{ visitorCount ?? '—' }}</span
            >
          </div>
          <div :key="slideSet" class="raft-body">
            <div v-for="msg in currentMessages" :key="msg.name" class="raft-msg">
              <span class="raft-avatar" :class="msg.avatarClass"
                ><svg viewBox="0 0 24 24" focusable="false">
                  <rect
                    x="4"
                    y="7"
                    width="16"
                    height="12"
                    rx="3"
                    fill="#ffffff"
                    stroke="#11182a"
                    stroke-width="1.6"
                  />
                  <rect x="7" y="10" width="10" height="5" rx="2.5" fill="#141a2e" />
                  <circle cx="10" cy="12.5" r="1.4" :fill="msg.eye" />
                  <circle cx="14" cy="12.5" r="1.4" :fill="msg.eye" />
                  <rect x="11.4" y="3" width="1.3" height="4" fill="#11182a" />
                  <circle cx="12" cy="3" r="2" :fill="msg.ball" /></svg
              ></span>
              <div>
                <p class="raft-meta">
                  <strong>{{ msg.name }}</strong
                  ><time>{{ msg.time }}</time>
                </p>
                <p class="raft-msgtext">{{ msg.text }}</p>
              </div>
            </div>
          </div>
          <svg class="raft-deco deco-bl" viewBox="0 0 48 48" focusable="false">
            <rect x="22" y="2" width="4" height="8" fill="#11182a" />
            <circle cx="24" cy="4" r="4" fill="#8b5cf6" stroke="#11182a" stroke-width="2" />
            <rect
              x="8"
              y="10"
              width="32"
              height="26"
              rx="6"
              fill="#ffffff"
              stroke="#11182a"
              stroke-width="3"
            />
            <rect x="14" y="18" width="20" height="10" rx="5" fill="#141a2e" />
            <circle cx="19" cy="23" r="2.4" fill="#c4b5fd" />
            <circle cx="29" cy="23" r="2.4" fill="#c4b5fd" />
            <rect
              x="16"
              y="36"
              width="16"
              height="8"
              rx="3"
              fill="#ffffff"
              stroke="#11182a"
              stroke-width="2.5"
            />
          </svg>
          <svg class="raft-deco deco-br" viewBox="0 0 48 48" focusable="false">
            <rect
              x="10"
              y="8"
              width="28"
              height="28"
              rx="6"
              fill="#fdba74"
              stroke="#11182a"
              stroke-width="3"
            />
            <rect x="16" y="18" width="6" height="10" fill="#11182a" />
            <rect x="27" y="18" width="6" height="10" fill="#11182a" />
            <rect x="17" y="31" width="14" height="4" fill="#11182a" />
            <rect
              x="20"
              y="2"
              width="8"
              height="6"
              fill="#fdd70d"
              stroke="#11182a"
              stroke-width="2"
            />
          </svg>
        </div>
      </div>
    </div>
    <div class="hero-ground" aria-hidden="true"></div>
    <div class="hero-fringe" aria-hidden="true"></div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { ArrowDown as LucideArrowDown, Users as LucideUsers } from 'lucide-vue-next'
import { Icon } from '@/components'
import { prefersReducedMotion } from '@/utils/motion.js'
import { fetchVisitorCount } from '@/utils/visitorCount.js'

const sceneCardRef = ref(/** @type {HTMLElement | null} */ (null))

// Panel messages slide-change every 10s between two sets (paused on
// hover/focus, hidden tab, or reduced motion). Pill shows the live
// visitor count from /api/visit (shared fetch, no double-count).
const MESSAGE_SETS = [
  [
    {
      name: 'Reflect',
      time: '10:32 AM',
      text: 'CI green. Merging 1.0 once tests pass.',
      avatarClass: 'av-pink',
      eye: '#67e8f9',
      ball: '#ec4899'
    },
    {
      name: 'Relay',
      time: '10:32 AM',
      text: 'All providers, one interface. Keys never shown.',
      avatarClass: 'av-violet',
      eye: '#c4b5fd',
      ball: '#8b5cf6'
    },
    {
      name: 'GraphDone',
      time: '10:33 AM',
      text: 'Graph updated — agents and humans in sync.',
      avatarClass: 'av-cyan',
      eye: '#f472b6',
      ball: '#06b6d4'
    },
    {
      name: 'Vaultly',
      time: '10:33 AM',
      text: 'Key used. Key never seen. Logged.',
      avatarClass: 'av-yellow',
      eye: '#fdd70d',
      ball: '#e17e1b'
    }
  ],
  [
    {
      name: 'Trace',
      time: '10:34 AM',
      text: 'Every turn remembered. Rewind any line.',
      avatarClass: 'av-cyan',
      eye: '#67e8f9',
      ball: '#06b6d4'
    },
    {
      name: 'Postly',
      time: '10:34 AM',
      text: 'One post. Every platform. Scheduled.',
      avatarClass: 'av-pink',
      eye: '#f472b6',
      ball: '#ec4899'
    },
    {
      name: 'GATEAndTech',
      time: '10:35 AM',
      text: 'Daily practice. 54 full tests.',
      avatarClass: 'av-yellow',
      eye: '#fdd70d',
      ball: '#e17e1b'
    },
    {
      name: 'Miles',
      time: '10:35 AM',
      text: 'Tolls, trips and income — accounted for.',
      avatarClass: 'av-violet',
      eye: '#c4b5fd',
      ball: '#8b5cf6'
    }
  ]
]
const slideSet = ref(0)
const currentMessages = computed(() => MESSAGE_SETS[slideSet.value])
const visitorCount = ref(/** @type {string | null} */ (null))

let slideTimer = null

function stopSlideTimer() {
  if (slideTimer) {
    clearInterval(slideTimer)
    slideTimer = null
  }
}

function startSlideTimer() {
  stopSlideTimer()
  if (prefersReducedMotion()) return
  slideTimer = setInterval(() => {
    if (!document.hidden) slideSet.value = (slideSet.value + 1) % MESSAGE_SETS.length
  }, 10000)
}

function onSlideVisibility() {
  if (document.hidden) stopSlideTimer()
  else startSlideTimer()
}

onMounted(() => {
  startSlideTimer()
  document.addEventListener('visibilitychange', onSlideVisibility)
  fetchVisitorCount().then(count => {
    visitorCount.value = count
  })
})

onBeforeUnmount(() => {
  stopSlideTimer()
  document.removeEventListener('visibilitychange', onSlideVisibility)
})
const finePointer =
  typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: fine)').matches

// Subtle 3D tilt of the panel as the pointer crosses the scene.
function onSceneMove(e) {
  if (!finePointer || prefersReducedMotion() || !sceneCardRef.value) return
  const rect = /** @type {HTMLElement} */ (e.currentTarget).getBoundingClientRect()
  const px = (e.clientX - rect.left) / rect.width - 0.5
  const py = (e.clientY - rect.top) / rect.height - 0.5
  sceneCardRef.value.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg)`
}

function onSceneLeave() {
  if (sceneCardRef.value) sceneCardRef.value.style.transform = ''
  startSlideTimer()
}
</script>

<style scoped>
.hero {
  background-color: transparent;
  overflow: hidden;
  position: relative;
}

.hero-inner {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 48px 16px 0;
}

.hero-text {
  position: relative;
  z-index: 2;
}

@media (min-width: 640px) {
  .hero-inner {
    padding: 64px 40px 0;
  }
}

@media (min-width: 1280px) {
  .hero-inner {
    flex-direction: row;
    align-items: center;
    min-height: 700px;
    padding: 56px 0 14px max(40px, calc(50% - 625px));
  }

  .hero-text {
    width: 620px;
    flex-shrink: 0;
    padding: 0;
  }
}

.hero-sticker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--orange);
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 2px;
  transform: rotate(-3deg);
  box-shadow: -3px 3px 0 #11182a;
  margin-bottom: 24px;
}

.hero-sticker a {
  color: #ffffff;
  text-decoration: underline dotted;
  text-underline-offset: 3px;
}

.hero-sticker-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ffffff;
  flex: 0 0 auto;
}

.hero-title {
  font-family: var(--font-display);
  font-weight: 700;
  /* Pixelify Sans runs wider than Ansub's OffBit, so the mobile size is
     stepped down to keep lines inside a 360px viewport. */
  font-size: 32px;
  line-height: 36px;
  color: var(--ink);
}

@media (min-width: 480px) {
  .hero-title {
    font-size: 40px;
    line-height: 44px;
  }
}

.hero-br {
  display: none;
}

@media (min-width: 640px) {
  .hero-title {
    font-size: 56px;
    line-height: 60px;
  }

  .hero-br {
    display: inline;
  }
}

@media (min-width: 1280px) {
  .hero-title {
    font-size: 64px;
    line-height: 68px;
  }
}

.hero-description {
  max-width: 600px;
  padding-top: 24px;
  font-size: 18px;
  line-height: 30px;
  font-weight: 500;
  color: var(--ink);
}

@media (min-width: 640px) {
  .hero-description {
    padding-top: 28px;
    font-size: 20px;
    line-height: 36px;
  }
}

.hero-br-x {
  display: none;
}

@media (min-width: 1280px) {
  .hero-br-x {
    display: inline;
  }
}

.inline-link {
  color: var(--ink);
  white-space: nowrap;
}

.inline-link:hover {
  color: var(--accent);
}

.inline-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1.5px solid #11182a;
  box-shadow: 2px 2px 0 #11182a;
  margin: 0 7px;
  vertical-align: -7px;
}

.chip-blue {
  background: var(--accent);
  color: #ffffff;
}

.chip-pink {
  background: var(--pink);
  color: #11182a;
}

.chip-yellow {
  background: var(--yellow);
  color: #11182a;
}

.chip-orange {
  background: var(--orange);
  color: #ffffff;
}

.hero-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 28px;
  padding-top: 28px;
}

.btn-arrow {
  width: 18px;
  height: 18px;
}

.hero-ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #6b7280;
  padding: 6px 2px;
}

.hero-ghost span {
  transition: transform 0.2s var(--ease-spring);
}

.hero-ghost:hover {
  color: var(--ink);
}

.hero-ghost:hover span {
  transform: translateX(4px);
}

.hero-stats-line {
  padding-top: 26px;
  font-size: 15px;
  font-weight: 500;
  color: var(--text-secondary);
}

.hero-stats-line strong {
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
  color: var(--ink);
  margin-right: 2px;
}

.hero-stats-line span[aria-hidden='true'] {
  margin: 0 5px;
}

/* ── Scene (right visual) ── */
.hero-scene {
  position: relative;
  width: 100%;
  max-width: 787px;
  aspect-ratio: 787 / 558;
  margin: 40px auto 0;
}

@media (min-width: 1280px) {
  .hero-scene {
    position: absolute;
    bottom: 0;
    left: calc(max(40px, 50% - 625px) + 573px);
    width: min(787px, calc(100% - max(40px, 50% - 625px) - 573px));
    max-width: none;
    margin: 0;
  }
}

/* Soft blue spotlight behind the screenshot card */
.hero-scene::before {
  content: '';
  position: absolute;
  inset: -6% -4%;
  background: radial-gradient(circle at 55% 42%, var(--accent-glow), transparent 62%);
  filter: blur(28px);
  pointer-events: none;
}

.scene-grid {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(var(--grid-dot) 1.2px, transparent 1.3px),
    linear-gradient(var(--grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
  background-size:
    26px 26px,
    64px 64px,
    64px 64px;
}

@keyframes cloudDrift {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(var(--dx, 24px));
  }
}

.scene-graph {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.graph-edges line,
.graph-edges polyline {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
  stroke-dasharray: 7 7;
  opacity: 0.45;
  animation: dashMove 1.1s linear infinite;
}

@keyframes dashMove {
  to {
    stroke-dashoffset: -14;
  }
}

.gn-pulse {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
  opacity: 0.6;
  transform-box: fill-box;
  transform-origin: center;
  animation: gnPulse 2.4s ease-out infinite;
}

@keyframes gnPulse {
  0% {
    transform: scale(0.4);
    opacity: 0.7;
  }
  100% {
    transform: scale(1.7);
    opacity: 0;
  }
}

.monitor-shot {
  opacity: 0;
  transition: opacity 0.7s ease;
}

.monitor-shot.is-active {
  opacity: 1;
}

.bld-robot {
  fill: #ffffff;
  stroke: var(--ink);
  stroke-width: 3.5;
}

.bld-visor {
  fill: #141a2e;
  stroke: var(--ink);
  stroke-width: 2.5;
}

.bld-label {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 700;
  fill: #11182a;
  letter-spacing: 0.08em;
}

.raft-panel {
  position: absolute;
  z-index: 2;
  left: 7%;
  top: 2%;
  width: 86%;
  background: var(--bg-card);
  border: var(--card-border);
  border-radius: 6px;
  box-shadow: 10px 10px 0 var(--shadow-hard);
  will-change: transform;
}

.raft-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 2px solid var(--ink);
}

.raft-hash {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  background: var(--yellow);
  border: 2px solid var(--ink);
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: #11182a;
  flex: 0 0 auto;
}

.raft-channel {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 700;
  color: var(--text-primary);
}

.raft-window {
  margin-left: auto;
  display: flex;
  gap: 6px;
  align-items: center;
}

.raft-window i {
  width: 10px;
  height: 10px;
  border: 1.5px solid var(--ink);
  display: block;
}

.raft-window i.on {
  background: var(--ink);
}

.raft-members {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 2px solid var(--ink);
  padding: 4px 10px;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  background: var(--bg-card);
  box-shadow: 3px 3px 0 var(--shadow-hard);
}

.raft-body {
  animation: raftIn 0.45s var(--ease-spring);
  padding: 22px 24px 26px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.raft-msg {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  text-align: left;
}

@keyframes raftIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.raft-avatar {
  flex: 0 0 auto;
  width: 46px;
  height: 46px;
  border: 2px solid var(--ink);
  box-shadow: 3px 3px 0 var(--shadow-hard);
  display: grid;
  place-items: center;
}

.raft-avatar svg {
  width: 32px;
  height: 32px;
}

.av-pink {
  background: #f9a8d4;
}

.av-violet {
  background: #c4b5fd;
}

.av-cyan {
  background: #67e8f9;
}

.av-yellow {
  background: #fdd70d;
}

.raft-meta {
  margin: 0;
  font-size: 16px;
  line-height: 1.3;
  color: var(--text-primary);
}

.raft-meta strong {
  font-weight: 700;
}

.raft-meta time {
  margin-left: 8px;
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--text-muted);
  letter-spacing: 0.04em;
}

.raft-msgtext {
  margin: 3px 0 0;
  font-size: 16.5px;
  line-height: 1.45;
  color: var(--text-secondary);
}

.raft-deco {
  position: absolute;
  z-index: 3;
  filter: drop-shadow(4px 4px 0 rgba(17, 24, 42, 0.85));
  pointer-events: none;
}

.deco-tl {
  top: -44px;
  left: -26px;
  width: 62px;
  transform: rotate(-8deg);
}

.deco-bl {
  bottom: -26px;
  left: -20px;
  width: 56px;
  transform: rotate(5deg);
}

.deco-br {
  bottom: -30px;
  right: -16px;
  width: 60px;
  transform: rotate(7deg);
}

@media (max-width: 767px) {
  .raft-body {
    padding: 16px 16px 20px;
    gap: 16px;
  }

  .raft-msgtext {
    font-size: 15px;
  }

  .raft-channel {
    font-size: 18px;
  }

  .deco-tl {
    width: 46px;
    top: -32px;
    left: -10px;
  }

  .deco-bl {
    width: 42px;
  }

  .deco-br {
    width: 46px;
  }
}

.hero-ground {
  height: 14px;
  background: var(--accent);
}

.hero-fringe {
  height: 60px;
  background-color: var(--accent);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='60' viewBox='0 0 1920 60'%3E%3Cdefs%3E%3Cpattern id='p' width='96' height='60' patternUnits='userSpaceOnUse'%3E%3Crect x='0' y='20' width='48' height='18' fill='%23ffffff'/%3E%3Crect x='48' y='38' width='48' height='18' fill='%23ffffff'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='1920' height='60' fill='%23045df3'/%3E%3Crect width='1920' height='60' fill='url(%23p)'/%3E%3C/svg%3E");
  background-size: 1920px 60px;
  background-repeat: repeat-x;
  background-position: top center;
}

@media (prefers-reduced-motion: reduce) {
  .scene-cloud,
  .mascot,
  .term-cursor {
    animation: none;
  }
}
</style>
