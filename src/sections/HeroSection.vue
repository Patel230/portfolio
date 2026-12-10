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
          Cloudflare — and show you exactly how they run.<br class="hero-br-x" />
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
        @mouseenter="stopMonitorTimer"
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
        <div
          ref="sceneCardRef"
          class="scene-building-wrap"
          role="img"
          aria-label="Illustration of a blue pixel building where small mascots build coding agents, products and tools on every floor"
        >
          <svg
            class="scene-building-svg"
            viewBox="0 0 480 560"
            aria-hidden="true"
            focusable="false"
          >
            <rect x="236" y="14" width="8" height="34" class="bld-accent" />
            <circle cx="240" cy="12" r="9" class="bld-pinkdot" />
            <rect x="24" y="44" width="432" height="26" rx="6" class="bld-main" />
            <rect x="48" y="70" width="384" height="474" rx="6" class="bld-main" />

            <rect x="68" y="90" width="344" height="104" class="bld-floor" />
            <text x="78" y="186" class="bld-label">REFLECT</text>
            <g class="mascot" style="animation-delay: 0s">
              <rect x="120" y="90" width="6" height="14" fill="#11182a" />
              <circle cx="123" cy="88" r="6" fill="#ec4899" stroke="#11182a" stroke-width="2.5" />
              <rect x="88" y="118" width="8" height="18" rx="3" class="bld-robot" />
              <rect x="150" y="118" width="8" height="18" rx="3" class="bld-robot" />
              <rect x="96" y="104" width="54" height="46" rx="10" class="bld-robot" />
              <rect x="106" y="116" width="34" height="16" rx="8" class="bld-visor" />
              <circle cx="115" cy="124" r="3.5" fill="#67e8f9" />
              <circle cx="131" cy="124" r="3.5" fill="#67e8f9" />
              <rect x="114" y="138" width="18" height="4" rx="2" fill="#67e8f9" />
              <rect x="104" y="156" width="38" height="26" rx="6" class="bld-robot" />
              <rect
                x="140"
                y="164"
                width="26"
                height="9"
                rx="4.5"
                class="bld-robot"
                transform="rotate(18 153 168)"
              />
              <g transform="rotate(35 176 162)">
                <rect
                  x="166"
                  y="158"
                  width="24"
                  height="7"
                  rx="3.5"
                  fill="#64748b"
                  stroke="#11182a"
                  stroke-width="2"
                />
                <circle cx="194" cy="161" r="8" fill="none" stroke="#64748b" stroke-width="5" />
                <rect x="190" y="153" width="10" height="8" fill="#fef8e5" />
              </g>
            </g>
            <rect x="196" y="104" width="128" height="72" rx="6" class="bld-term" />
            <rect x="196" y="104" width="128" height="16" rx="6" class="bld-termbar" />
            <circle cx="208" cy="112" r="3" fill="#06b6d4" />
            <circle cx="220" cy="112" r="3" fill="#f9a8d4" />
            <circle cx="232" cy="112" r="3" fill="#fdd70d" />
            <rect x="208" y="130" width="70" height="6" fill="#67e8f9" />
            <rect x="208" y="144" width="92" height="6" fill="#67e8f9" />
            <rect x="208" y="158" width="54" height="6" fill="#f9a8d4" />
            <rect x="266" y="156" width="8" height="11" fill="#fdd70d" class="term-cursor" />
            <rect x="348" y="168" width="52" height="6" class="bld-shelf" />
            <rect
              x="352"
              y="138"
              width="10"
              height="30"
              fill="#fdd70d"
              stroke="#11182a"
              stroke-width="2"
            />
            <rect
              x="366"
              y="132"
              width="10"
              height="36"
              fill="#f9a8d4"
              stroke="#11182a"
              stroke-width="2"
            />
            <rect
              x="380"
              y="142"
              width="10"
              height="26"
              fill="#67e8f9"
              stroke="#11182a"
              stroke-width="2"
            />
            <rect x="306" y="96" width="4" height="16" fill="#11182a" />
            <polygon points="292,116 320,116 314,102 298,102" fill="#11182a" />

            <rect x="68" y="214" width="344" height="104" class="bld-floor" />
            <text x="78" y="310" class="bld-label">RELAY</text>
            <g class="mascot" style="animation-delay: 0.6s">
              <rect x="120" y="212" width="6" height="14" fill="#11182a" />
              <circle cx="123" cy="210" r="6" fill="#8b5cf6" stroke="#11182a" stroke-width="2.5" />
              <rect x="88" y="240" width="8" height="18" rx="3" class="bld-robot" />
              <rect x="150" y="240" width="8" height="18" rx="3" class="bld-robot" />
              <rect x="96" y="226" width="54" height="46" rx="10" class="bld-robot" />
              <rect x="106" y="238" width="34" height="16" rx="8" class="bld-visor" />
              <circle cx="115" cy="246" r="3.5" fill="#c4b5fd" />
              <circle cx="131" cy="246" r="3.5" fill="#c4b5fd" />
              <rect x="114" y="260" width="18" height="4" rx="2" fill="#c4b5fd" />
              <rect x="104" y="278" width="38" height="26" rx="6" class="bld-robot" />
              <rect
                x="140"
                y="286"
                width="24"
                height="9"
                rx="4.5"
                class="bld-robot"
                transform="rotate(18 152 290)"
              />
              <path
                d="M100 242 Q123 214 146 242"
                fill="none"
                stroke="#11182a"
                stroke-width="6"
                stroke-linecap="round"
              />
              <rect
                x="90"
                y="242"
                width="11"
                height="22"
                rx="5"
                fill="#8b5cf6"
                stroke="#11182a"
                stroke-width="2.5"
              />
              <rect
                x="145"
                y="242"
                width="11"
                height="22"
                rx="5"
                fill="#8b5cf6"
                stroke="#11182a"
                stroke-width="2.5"
              />
              <path
                d="M164 254 Q174 266 164 278"
                fill="none"
                stroke="#06b6d4"
                stroke-width="4"
                stroke-linecap="round"
              />
              <path
                d="M174 246 Q188 266 174 286"
                fill="none"
                stroke="#06b6d4"
                stroke-width="4"
                stroke-linecap="round"
              />
            </g>
            <rect x="190" y="216" width="186" height="88" rx="8" class="bld-screen" />
            <image
              v-for="(shot, i) in monitorShots"
              :key="shot"
              :href="shot"
              x="196"
              y="222"
              width="174"
              height="76"
              preserveAspectRatio="xMidYMid slice"
              class="monitor-shot"
              :class="{ 'is-active': i === monitorIndex }"
            />
            <rect x="198" y="296" width="170" height="6" fill="#67e8f9" />
            <rect x="276" y="304" width="12" height="10" fill="#11182a" />
            <rect x="254" y="314" width="60" height="6" fill="#11182a" />
            <rect
              x="168"
              y="286"
              width="34"
              height="22"
              rx="4"
              fill="#ffffff"
              stroke="#11182a"
              stroke-width="3"
            />
            <circle cx="185" cy="297" r="6" fill="#fdd70d" stroke="#11182a" stroke-width="2" />
            <ellipse cx="387" cy="262" rx="10" ry="18" fill="#22c55e" />
            <ellipse
              cx="368"
              cy="270"
              rx="8"
              ry="14"
              fill="#22c55e"
              transform="rotate(-24 352 270)"
            />
            <ellipse
              cx="406"
              cy="270"
              rx="8"
              ry="14"
              fill="#22c55e"
              transform="rotate(24 390 270)"
            />
            <rect
              x="372"
              y="282"
              width="30"
              height="34"
              class="bld-accent"
              stroke="#11182a"
              stroke-width="3"
            />

            <rect x="68" y="338" width="344" height="104" class="bld-floor" />
            <text x="78" y="434" class="bld-label">GRAPHDONE</text>
            <g class="mascot" style="animation-delay: 1.2s">
              <rect x="120" y="336" width="6" height="14" fill="#11182a" />
              <circle cx="123" cy="334" r="6" fill="#06b6d4" stroke="#11182a" stroke-width="2.5" />
              <rect x="88" y="364" width="8" height="18" rx="3" class="bld-robot" />
              <rect x="150" y="364" width="8" height="18" rx="3" class="bld-robot" />
              <rect x="96" y="350" width="54" height="46" rx="10" class="bld-robot" />
              <rect x="106" y="362" width="34" height="16" rx="8" class="bld-visor" />
              <circle cx="115" cy="370" r="3.5" fill="#f472b6" />
              <circle cx="131" cy="370" r="3.5" fill="#f472b6" />
              <rect x="114" y="384" width="18" height="4" rx="2" fill="#f472b6" />
              <rect x="104" y="402" width="38" height="26" rx="6" class="bld-robot" />
              <rect
                x="140"
                y="410"
                width="28"
                height="9"
                rx="4.5"
                class="bld-robot"
                transform="rotate(8 154 414)"
              />
            </g>
            <rect x="190" y="352" width="170" height="80" rx="6" class="bld-board" />
            <rect x="204" y="406" width="140" height="6" class="bld-accent" />
            <polyline
              points="228,398 258,378 292,392 322,372"
              fill="none"
              stroke="#11182a"
              stroke-width="3"
            />
            <circle cx="228" cy="398" r="9" fill="#8b5cf6" stroke="#11182a" stroke-width="2.5" />
            <circle cx="258" cy="378" r="10" fill="#06b6d4" stroke="#11182a" stroke-width="2.5" />
            <circle cx="292" cy="392" r="9" fill="#ec4899" stroke="#11182a" stroke-width="2.5" />
            <circle cx="322" cy="372" r="10" fill="#fdd70d" stroke="#11182a" stroke-width="2.5" />
            <rect
              x="322"
              y="380"
              width="26"
              height="26"
              fill="#fdd70d"
              stroke="#11182a"
              stroke-width="2"
              transform="rotate(8 335 393)"
            />
            <rect
              x="376"
              y="408"
              width="24"
              height="20"
              fill="#f9a8d4"
              stroke="#11182a"
              stroke-width="2"
            />

            <rect x="68" y="462" width="344" height="64" class="bld-floor" />
            <text x="78" y="518" class="bld-label">ARCHIVE</text>
            <g class="mascot" style="animation-delay: 1.8s">
              <rect x="187" y="454" width="6" height="14" fill="#11182a" />
              <circle cx="190" cy="452" r="6" fill="#fdd70d" stroke="#11182a" stroke-width="2.5" />
              <rect x="160" y="482" width="8" height="18" rx="3" class="bld-robot" />
              <rect x="212" y="482" width="8" height="18" rx="3" class="bld-robot" />
              <rect x="168" y="468" width="44" height="36" rx="10" class="bld-robot" />
              <rect x="178" y="480" width="24" height="16" rx="8" class="bld-visor" />
              <circle cx="182" cy="488" r="3.5" fill="#fdd70d" />
              <circle cx="198" cy="488" r="3.5" fill="#fdd70d" />
              <rect x="181" y="492" width="18" height="4" rx="2" fill="#fdd70d" />
              <rect x="176" y="510" width="28" height="20" rx="6" class="bld-robot" />
              <rect
                x="202"
                y="512"
                width="20"
                height="8"
                rx="4"
                class="bld-robot"
                transform="rotate(18 212 516)"
              />
              <rect
                x="218"
                y="492"
                width="42"
                height="9"
                rx="3"
                fill="#d97706"
                stroke="#11182a"
                stroke-width="2.5"
              />
              <rect
                x="222"
                y="501"
                width="34"
                height="23"
                rx="3"
                fill="#f9a8d4"
                stroke="#11182a"
                stroke-width="2.5"
              />
            </g>
            <rect
              x="262"
              y="488"
              width="64"
              height="32"
              fill="#fdd70d"
              stroke="#11182a"
              stroke-width="3"
            />
            <rect
              x="256"
              y="478"
              width="76"
              height="14"
              fill="#d97706"
              stroke="#11182a"
              stroke-width="3"
            />
            <polygon points="294,496 302,504 294,514 286,504" fill="#ec4899" />
            <rect
              x="362"
              y="470"
              width="38"
              height="56"
              rx="4"
              class="bld-accent"
              stroke="#11182a"
              stroke-width="3"
            />
            <circle cx="392" cy="500" r="3.5" fill="#fdd70d" />
          </svg>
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
import { prefersReducedMotion } from '@/utils/motion.js'

const sceneCardRef = ref(/** @type {HTMLElement | null} */ (null))

// Live screenshots rotating inside the building monitor (every 20s, one per project,
// paused on hover/focus/hidden tab or reduced motion).
const monitorShots = [
  '/images/gallery/graycodeai/01-900.webp',
  '/images/gallery/graphdone/01-900.webp',
  '/images/gallery/horizon/01-900.webp',
  '/images/gallery/taskdone/01-900.webp',
  '/images/gallery/awesomeskills/01-900.webp',
  '/images/gallery/growth/01-900.webp',
  '/images/gallery/mindshift/01-900.webp',
  '/images/fresh/trace-900.webp',
  '/images/fresh/vaultly-900.webp',
  '/images/gallery/postly/01-900.webp',
  '/images/gallery/gate2027/01-900.webp',
  '/images/gallery/gateandtech/01-900.webp',
  '/images/gallery/tracker/01-900.webp',
  '/images/fresh/miles-900.webp',
  '/images/fresh/duno-900.webp'
]
const monitorIndex = ref(0)
let monitorTimer = null

function stopMonitorTimer() {
  if (monitorTimer) {
    clearInterval(monitorTimer)
    monitorTimer = null
  }
}

function startMonitorTimer() {
  stopMonitorTimer()
  if (prefersReducedMotion()) return
  monitorTimer = setInterval(() => {
    if (!document.hidden) monitorIndex.value = (monitorIndex.value + 1) % monitorShots.length
  }, 20000)
}

function onMonitorVisibility() {
  if (document.hidden) stopMonitorTimer()
  else startMonitorTimer()
}

onMounted(() => {
  startMonitorTimer()
  document.addEventListener('visibilitychange', onMonitorVisibility)
})

onBeforeUnmount(() => {
  stopMonitorTimer()
  document.removeEventListener('visibilitychange', onMonitorVisibility)
})
const finePointer =
  typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: fine)').matches

// Subtle 3D tilt of the building illustration as the pointer crosses the scene.
function onSceneMove(e) {
  if (!finePointer || prefersReducedMotion() || !sceneCardRef.value) return
  const rect = /** @type {HTMLElement} */ (e.currentTarget).getBoundingClientRect()
  const px = (e.clientX - rect.left) / rect.width - 0.5
  const py = (e.clientY - rect.top) / rect.height - 0.5
  sceneCardRef.value.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg)`
}

function onSceneLeave() {
  if (sceneCardRef.value) sceneCardRef.value.style.transform = ''
  startMonitorTimer()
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

.scene-building-wrap {
  position: absolute;
  z-index: 1;
  left: 13%;
  top: -12%;
  width: 68%;
  height: 108%;
  will-change: transform;
}

.scene-building-svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

.bld-main {
  fill: var(--accent);
  stroke: var(--ink);
  stroke-width: 5;
}

.bld-accent {
  fill: var(--accent);
}

.bld-pinkdot {
  fill: #ffbedc;
  stroke: var(--ink);
  stroke-width: 3;
}

.bld-floor {
  fill: #fef8e5;
  stroke: var(--ink);
  stroke-width: 4;
}

.bld-ghost {
  fill: #ffffff;
  stroke: var(--ink);
  stroke-width: 3.5;
}

.bld-eye {
  fill: #11182a;
}

.bld-cheek {
  fill: #ffbedc;
}

.bld-term {
  fill: #141a2e;
  stroke: var(--ink);
  stroke-width: 3;
}

.bld-termbar {
  fill: #232a44;
}

.bld-screen {
  fill: #dbeafe;
  stroke: var(--ink);
  stroke-width: 4;
}

.bld-board {
  fill: #ffffff;
  stroke: var(--accent);
  stroke-width: 6;
}

.bld-shelf {
  fill: var(--accent);
}

.mascot {
  animation: mascotBob 2.6s ease-in-out infinite alternate;
  transform-box: fill-box;
  transform-origin: center;
}

@keyframes mascotBob {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-5px);
  }
}

.term-cursor {
  animation: cursorBlink 1.1s steps(1) infinite;
}

@keyframes cursorBlink {
  0%,
  55% {
    opacity: 1;
  }
  56%,
  100% {
    opacity: 0;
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

@media (prefers-reduced-motion: reduce) {
  .scene-cloud,
  .mascot,
  .term-cursor {
    animation: none;
  }
}
</style>
