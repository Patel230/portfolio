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
          I build production-ready full-stack applications with AI at their core — Python,
          TypeScript and Go — and show you exactly how they run.<br class="hero-br-x" />
          I founded
          <a
            class="inline-link"
            href="https://graycodeai.com/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-pink" aria-hidden="true"
              ><Icon name="bot" :size="15" /></span
            >GrayCodeAI</a
          >
          and
          <a
            class="inline-link"
            href="https://gateandtech.in/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-yellow" aria-hidden="true"
              ><Icon name="graduation-cap" :size="15" /></span
            >GATEAndTech</a
          >, co-created
          <a
            class="inline-link"
            href="https://graphdone.com/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-blue" aria-hidden="true"
              ><Icon name="git-branch" :size="15" /></span
            >GraphDone</a
          >
          and build
          <a
            class="inline-link"
            href="https://github.com/GrayCodeAI/reflect"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-orange" aria-hidden="true"
              ><Icon name="cpu" :size="15" /></span
            >Reflect</a
          >, a GrayCodeAI product, at
          <a
            class="inline-link"
            href="https://riverraftlabs.com/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-blue" aria-hidden="true"
              ><Icon name="sparkles" :size="15" /></span
            >RiverRaftLabs</a
          >. Before that, I built backend systems for 100+ autonomous tractors at
          <a
            class="inline-link"
            href="https://www.monarchone.ai/"
            target="_blank"
            rel="noopener noreferrer"
            ><span class="inline-chip chip-orange" aria-hidden="true"
              ><Icon name="tractor" :size="15" /></span
            >Monarch Tractor</a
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
        @mouseenter="stopHeroTimer"
        @mouseleave="onSceneLeave"
        @focusin="stopHeroTimer"
        @focusout="startHeroTimer"
      >
        <div class="scene-grid" aria-hidden="true"></div>
        <svg class="scene-sun" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <rect x="30" y="6" width="8" height="16" fill="#fdd70d" />
          <rect x="30" y="78" width="8" height="16" fill="#fdd70d" />
          <rect x="6" y="30" width="16" height="8" fill="#fdd70d" />
          <rect x="78" y="30" width="16" height="8" fill="#fdd70d" />
          <rect x="14" y="14" width="8" height="8" fill="#fdd70d" />
          <rect x="78" y="14" width="8" height="8" fill="#fdd70d" />
          <rect x="14" y="78" width="8" height="8" fill="#fdd70d" />
          <rect x="78" y="78" width="8" height="8" fill="#fdd70d" />
          <rect
            x="26"
            y="26"
            width="48"
            height="48"
            fill="#fdd70d"
            stroke="#e17e1b"
            stroke-width="5"
          />
          <rect x="38" y="38" width="24" height="24" fill="#e17e1b" transform="rotate(45 50 50)" />
        </svg>
        <svg class="scene-cloud cloud-a" viewBox="0 0 120 24" aria-hidden="true" focusable="false">
          <rect x="36" y="0" width="48" height="8" fill="#d7e5fd" />
          <rect x="16" y="8" width="88" height="8" fill="#d7e5fd" />
          <rect x="0" y="16" width="120" height="8" fill="#d7e5fd" />
        </svg>
        <svg class="scene-cloud cloud-b" viewBox="0 0 120 24" aria-hidden="true" focusable="false">
          <rect x="36" y="0" width="48" height="8" fill="#d7e5fd" />
          <rect x="16" y="8" width="88" height="8" fill="#d7e5fd" />
          <rect x="0" y="16" width="120" height="8" fill="#d7e5fd" />
        </svg>
        <div class="scene-building building-l" aria-hidden="true"></div>
        <div class="scene-building building-r" aria-hidden="true"></div>
        <a
          ref="sceneCardRef"
          class="scene-card"
          :href="heroSlides[heroIndex].href"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${heroSlides[heroIndex].label} — ${heroSlides[heroIndex].sub}`"
        >
          <span class="scene-card-media">
            <img
              v-for="(slide, i) in heroSlides"
              :key="slide.src"
              :src="slide.src"
              alt=""
              aria-hidden="true"
              width="640"
              height="400"
              :fetchpriority="i === 0 ? 'high' : 'auto'"
              decoding="async"
              class="scene-slide"
              :class="{ 'is-active': i === heroIndex }"
              @error="handleImageError"
            />
          </span>
          <span :key="heroIndex" class="scene-card-bar">
            <Icon name="git-branch" :size="16" aria-hidden="true" />
            {{ heroSlides[heroIndex].label }}
            <span class="scene-card-sub">{{ heroSlides[heroIndex].sub }}</span>
          </span>
        </a>
        <div class="scene-dots" role="group" aria-label="Hero screenshots">
          <button
            v-for="(slide, i) in heroSlides"
            :key="slide.label"
            type="button"
            class="scene-dot"
            :class="{ 'is-active': i === heroIndex }"
            :aria-label="`Show ${slide.label} screenshot`"
            :aria-current="i === heroIndex ? 'true' : undefined"
            @click="goSlide(i)"
          ></button>
        </div>
        <a
          class="scene-tag tag-reflect"
          href="https://github.com/GrayCodeAI/reflect"
          target="_blank"
          rel="noopener noreferrer"
          >Reflect</a
        >
        <a
          class="scene-tag tag-relay"
          href="https://github.com/GrayCodeAI/relay"
          target="_blank"
          rel="noopener noreferrer"
          >Relay</a
        >
        <a
          class="scene-tag tag-trace"
          href="https://usetrace.si/"
          target="_blank"
          rel="noopener noreferrer"
          >Trace</a
        >
        <a
          class="scene-tag tag-vaultly"
          href="https://usevaultly.dev/"
          target="_blank"
          rel="noopener noreferrer"
          >Vaultly</a
        >
      </div>
    </div>
    <div class="hero-ground" aria-hidden="true"></div>
    <div class="hero-fringe" aria-hidden="true"></div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ArrowDown as LucideArrowDown } from 'lucide-vue-next'
import { Icon } from '@/components'
import { handleImageError } from '@/utils/galleryImages.js'
import { prefersReducedMotion } from '@/utils/motion.js'

// Best project screenshots, auto-rotating every 10s (paused on hover,
// focus, hidden tab, or reduced motion).
const heroSlides = [
  {
    src: '/images/gallery/graycodeai/01-thumb.webp',
    label: 'graycodeai.com',
    sub: 'founded by Lakshman Patel · Reflect & Relay',
    href: 'https://graycodeai.com/'
  },
  {
    src: '/images/gallery/gateandtech/01-thumb.webp',
    label: 'gateandtech.in',
    sub: 'EdTech platform founded by Lakshman Patel',
    href: 'https://gateandtech.in/'
  },
  {
    src: '/images/gallery/tracker/01-thumb.webp',
    label: 'tracker.lakshmanp.com',
    sub: 'job hunt, run like a pipeline',
    href: 'https://tracker.lakshmanp.com/'
  },
  {
    src: '/images/gallery/gate2027/01-thumb.webp',
    label: 'gate2027.gateandtech.in',
    sub: 'daily GATE practice that sticks',
    href: 'https://gate2027.gateandtech.in/'
  },
  {
    src: '/images/gallery/postly/01-thumb.webp',
    label: 'postlysocial.net',
    sub: 'one post, every platform',
    href: 'https://postlysocial.net/'
  }
]
const heroIndex = ref(0)
let heroTimer = null

function stopHeroTimer() {
  if (heroTimer) {
    clearInterval(heroTimer)
    heroTimer = null
  }
}

function startHeroTimer() {
  stopHeroTimer()
  if (prefersReducedMotion()) return
  heroTimer = setInterval(() => {
    if (!document.hidden) heroIndex.value = (heroIndex.value + 1) % heroSlides.length
  }, 10000)
}

function goSlide(i) {
  heroIndex.value = i
  startHeroTimer()
}

function onHeroVisibility() {
  if (document.hidden) stopHeroTimer()
  else startHeroTimer()
}

onMounted(() => {
  startHeroTimer()
  document.addEventListener('visibilitychange', onHeroVisibility)
})

onBeforeUnmount(() => {
  stopHeroTimer()
  document.removeEventListener('visibilitychange', onHeroVisibility)
})

const sceneCardRef = ref(/** @type {HTMLElement | null} */ (null))
const finePointer =
  typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: fine)').matches

// Subtle 3D tilt of the screenshot card as the pointer crosses the scene.
function onSceneMove(e) {
  if (!finePointer || prefersReducedMotion() || !sceneCardRef.value) return
  const rect = /** @type {HTMLElement} */ (e.currentTarget).getBoundingClientRect()
  const px = (e.clientX - rect.left) / rect.width - 0.5
  const py = (e.clientY - rect.top) / rect.height - 0.5
  sceneCardRef.value.style.transform = `perspective(900px) rotate(-2deg) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg)`
}

function onSceneLeave() {
  if (sceneCardRef.value) sceneCardRef.value.style.transform = ''
  startHeroTimer()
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

.scene-sun {
  position: absolute;
  top: 1%;
  right: 4%;
  width: 13%;
  height: auto;
}

.scene-cloud {
  position: absolute;
  height: auto;
  animation: cloudDrift 16s steps(10) infinite alternate;
}

.cloud-a {
  left: 4%;
  top: 18%;
  width: 14%;
  --dx: 26px;
}

.cloud-b {
  right: 14%;
  top: 38%;
  width: 10%;
  --dx: -22px;
  animation-duration: 22s;
}

@keyframes cloudDrift {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(var(--dx, 24px));
  }
}

.scene-building {
  position: absolute;
  bottom: 0;
  width: 11.5%;
  background: var(--accent);
}

.scene-building::after {
  content: '';
  position: absolute;
  inset: 20% 12% 8%;
  background-image: radial-gradient(#ffffff 3px, transparent 3.5px);
  background-size: 17px 21px;
}

.building-l {
  left: 5%;
  height: 36%;
  clip-path: polygon(0 14%, 68% 14%, 68% 0, 100% 0, 100% 100%, 0 100%);
}

.building-r {
  right: 2%;
  height: 44%;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 12%, 32% 12%, 32% 0);
}

.scene-card {
  position: absolute;
  z-index: 2;
  left: 15%;
  top: -6%;
  width: 70%;
  display: block;
  background: var(--cream);
  border: 3px solid var(--accent);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: -6px 6px 0 #11182a;
  transform: rotate(-2deg);
  transition: transform 0.2s var(--ease-spring);
}

.scene-card:hover {
  transform: rotate(-1deg) translateY(-4px);
}

.scene-card-media {
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  background: #0d1117;
  overflow: hidden;
}

.scene-slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transition: opacity 0.7s ease;
}

.scene-slide.is-active {
  opacity: 1;
}

.scene-dots {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 1%;
  display: flex;
  gap: 12px;
  z-index: 4;
}

/* 28px hit area with an 11px diamond drawn inside (touch-friendly). */
.scene-dot {
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.scene-dot::before {
  content: '';
  width: 11px;
  height: 11px;
  transform: rotate(45deg);
  border: 1.5px solid var(--ink);
  background: transparent;
  transition: background-color 0.2s ease;
}

.scene-dot.is-active::before {
  background: var(--accent);
}

.scene-dot:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.scene-card-bar {
  animation: barIn 0.45s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--cream);
  border-top: 3px solid var(--accent);
  padding: 8px 12px;
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  color: #141414;
}

.scene-card-sub {
  font-family: var(--font-sans);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--text-secondary);
}

@media (max-width: 767px) {
  .scene-card-sub {
    display: none;
  }
}

.scene-tag {
  position: absolute;
  z-index: 3;
  font-size: 14px;
  font-weight: 600;
  padding: 6px 12px;
  white-space: nowrap;
  border-radius: 2px;
  box-shadow: -3px 3px 0 #11182a;
  animation: tagFloat 2.8s ease-in-out infinite alternate;
}

@keyframes tagFloat {
  from {
    transform: rotate(var(--r, -2deg)) translateY(0);
  }
  to {
    transform: rotate(var(--r, -2deg)) translateY(-6px);
  }
}

.tag-relay {
  animation-delay: 0.5s;
}

.tag-trace {
  animation-delay: 1s;
}

.tag-vaultly {
  animation-delay: 1.5s;
}

.tag-reflect {
  --r: 3deg;
  background: var(--orange);
  color: #ffffff;
  top: 13%;
  right: 1%;
}

.tag-relay {
  --r: -3deg;
  background: var(--pink);
  color: #11182a;
  top: 47%;
  left: 5%;
}

.tag-trace {
  --r: -2deg;
  background: #11182a;
  color: var(--cream);
  box-shadow: -3px 3px 0 var(--pink);
  top: 64%;
  right: 0;
}

.tag-vaultly {
  --r: 2deg;
  background: var(--yellow);
  color: #11182a;
  top: 84%;
  left: 13%;
}

@media (max-width: 767px) {
  .scene-tag {
    font-size: 12px;
    padding: 5px 9px;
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

@keyframes barIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .scene-cloud,
  .scene-card-bar {
    animation: none;
  }
}
</style>
