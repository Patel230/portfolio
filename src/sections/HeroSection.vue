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
          Full Stack AI Engineer @
          <a href="https://omninode.ai/" target="_blank" rel="noopener noreferrer">OmniNode</a>
        </p>
        <h1 id="hero-title" class="hero-title">
          I build AI agents<br />
          and the tools<br />
          <span class="hero-highlight">they run on.</span>
        </h1>
        <p class="hero-description">
          I’m Lakshman Patel. I built monitoring tools for autonomous tractors at Monarch. Our team
          cut
          <router-link to="/lab?view=cases&project=monarch"
            >incident response time by 40%</router-link
          >.
        </p>
        <div class="hero-links">
          <a href="#projects" class="btn btn-primary">
            See my work
            <LucideArrowDown class="btn-arrow" aria-hidden="true" />
          </a>
          <a href="#contact" class="hero-ghost">Get in touch <span aria-hidden="true">→</span></a>
          <div class="hero-socials">
            <a
              v-for="profile in profiles"
              :key="profile.label"
              :href="profile.href"
              :aria-label="profile.label + ' profile'"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon :name="profile.icon" :size="20" aria-hidden="true" />
            </a>
          </div>
        </div>
        <ul class="hero-stats-line">
          <li>
            <a href="#impact"><strong>100+</strong>tractors supported</a>
          </li>
          <li>
            <router-link to="/creations"
              ><strong>{{ pocs.length }}</strong
              >projects</router-link
            >
          </li>
          <li>
            <a href="#github"
              ><strong>{{ contributions }}</strong
              >GitHub contributions · {{ year.year }}</a
            >
          </li>
        </ul>
      </div>

      <div class="hero-scene fade-in-up" data-reveal>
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
          <!-- Zero-length round strokes stay circular while the graph stretches to fit. -->
          <path class="gn-pulse" d="M340 130h.01" />
          <path class="gn-pulse" d="M240 400h.01" style="animation-delay: 0.8s" />
          <path class="gn-pulse" d="M700 150h.01" style="animation-delay: 1.6s" />
          <g class="graph-nodes">
            <path d="M60 90h.01" stroke="#ec4899" stroke-width="9" />
            <path d="M210 60h.01" stroke="#06b6d4" stroke-width="8" />
            <path d="M340 130h.01" stroke="#8b5cf6" stroke-width="10" />
            <path d="M520 80h.01" stroke="#fdd70d" stroke-width="8" />
            <path d="M700 150h.01" stroke="#ec4899" stroke-width="9" />
            <path d="M80 470h.01" stroke="#22c55e" stroke-width="8" />
            <path d="M240 400h.01" stroke="#045df3" stroke-width="10" />
            <path d="M430 480h.01" stroke="#8b5cf6" stroke-width="9" />
            <path d="M620 410h.01" stroke="#06b6d4" stroke-width="8" />
            <path d="M740 470h.01" stroke="#fdd70d" stroke-width="10" />
          </g>
        </svg>

        <div ref="panel" class="raft-panel">
          <CarouselBot />
          <div class="raft-head">
            <span class="raft-hash" aria-hidden="true"><Layers :size="19" /></span>
            <span class="raft-channel">Featured work</span>
            <div class="raft-window" role="group" aria-label="Select featured projects">
              <button
                v-for="(group, index) in MESSAGE_SETS"
                :key="group[0].name"
                type="button"
                :aria-label="groupLabel(group)"
                :aria-pressed="slideSet === index"
                aria-controls="hero-projects"
                @click="selectProjectSet(index)"
                @keydown.left.prevent="moveByKey($event, index - 1)"
                @keydown.right.prevent="moveByKey($event, index + 1)"
                @keydown.home.prevent="moveByKey($event, 0)"
                @keydown.end.prevent="moveByKey($event, MESSAGE_SETS.length - 1)"
              />
            </div>
            <button
              v-if="rotationAvailable"
              type="button"
              class="raft-pause"
              :aria-label="rotationPaused ? 'Resume featured projects' : 'Pause featured projects'"
              @click="rotationPaused = !rotationPaused"
            >
              <LucidePlay v-if="rotationPaused" :size="16" aria-hidden="true" />
              <LucidePause v-else :size="16" aria-hidden="true" />
            </button>
            <span
              v-if="rotationStart"
              :key="rotationStart"
              class="rotation-progress"
              :style="{ animationDuration: rotationDelay + 'ms' }"
              aria-hidden="true"
            />
          </div>
          <div
            id="hero-projects"
            class="raft-body"
            :aria-live="rotationPaused || !rotationAvailable ? 'polite' : 'off'"
            aria-atomic="true"
            @pointerenter="hovering = $event.pointerType === 'mouse'"
            @pointerleave="hovering = false"
            @focusin="reading = true"
            @focusout="reading = false"
            @touchstart.passive="startSwipe"
            @touchcancel="touchStart = null"
            @touchend="endSwipe"
          >
            <div
              v-for="(group, groupIndex) in MESSAGE_SETS"
              :key="group[0].name"
              :inert="groupIndex !== slideSet"
              class="raft-messages"
              :class="{ 'is-switching': slideDirection !== 0 && groupIndex === slideSet }"
              :style="{ '--project-enter-x': `${slideDirection * 16}px` }"
            >
              <a
                v-for="(msg, index) in group"
                :key="msg.name"
                :href="msg.href ?? undefined"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="msg.name + ' — ' + msg.text"
                class="raft-msg"
                :style="{ '--project-delay': `${index * 55}ms` }"
              >
                <span class="raft-avatar" :class="msg.avatarClass" aria-hidden="true">
                  <component :is="msg.icon" :size="23" />
                </span>
                <span>
                  <span class="raft-meta">
                    <strong>{{ msg.name }}</strong><small>{{ msg.category }}</small>
                  </span>
                  <span class="raft-msgtext">{{ msg.text }}</span>
                </span>
                <ArrowUpRight class="out" :size="17" aria-hidden="true" />
              </a>
            </div>
          </div>
          <router-link class="lab-launch" to="/lab"
            ><FlaskConical :size="17" aria-hidden="true" />Explore the engineering lab<ArrowRight
              :size="17"
              aria-hidden="true"
          /></router-link>
        </div>
      </div>
    </div>
    <div class="founders-strip">
      <div class="hero-affiliations" role="group" aria-label="Founder of">
        <span class="hero-affiliation-label">Founder of</span>
        <a
          v-for="brand in brands"
          :key="brand.name"
          class="brand-chip"
          :href="brand.href"
          target="_blank"
          rel="noopener noreferrer"
          :style="{ '--brand-color': brand.color }"
        >
          <span class="brand-icon" aria-hidden="true"><Icon :name="brand.icon" :size="19" /></span>
          <span>
            <strong>{{ brand.name }}</strong>
            <small>{{ brand.focus }}</small>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import {
  ArrowDown as LucideArrowDown,
  Terminal,
  Network,
  GitBranch,
  Lock,
  History,
  Send,
  GraduationCap,
  Route,
  Briefcase,
  Layers,
  ArrowUpRight,
  ArrowRight,
  FlaskConical,
  Pause as LucidePause,
  Play as LucidePlay
} from 'lucide-vue-next'
import { Icon } from '@/components'

import { pocs } from '@/data/pocs.js'
import { projects } from '@/data/projects.js'

import CarouselBot from '@/components/CarouselBot.vue'
import { contactItems } from '@/data/contact.js'
import years from '@/data/githubYears.json'
const year = years[0]
const contributions = year.months.reduce((sum, value) => sum + value, 0).toLocaleString('en-US')
const profiles = contactItems.filter(c => ['GitHub', 'LinkedIn'].includes(c.label))

const projectLinks = new Map(projects.map(project => [project.title, project.link]))
const MESSAGE_SETS = [
  [
    {
      name: 'GrayCodeAI',
      href: 'https://graycodeai.com/',
      category: 'AI tools',
      text: 'Build with open-source coding agents.',
      avatarClass: 'av-pink',
      icon: Terminal
    },
    {
      name: 'Relay',
      category: 'LLM runtime',
      text: 'Connect multiple AI providers through one API.',
      avatarClass: 'av-violet',
      icon: Network
    },
    {
      name: 'GraphDone',
      category: 'Collaboration',
      text: 'Plan work with teammates and AI agents.',
      avatarClass: 'av-cyan',
      icon: GitBranch
    }
  ],
  [
    {
      name: 'Vaultly',
      category: 'Security',
      text: 'Give agents access without exposing keys.',
      avatarClass: 'av-yellow',
      icon: Lock
    },
    {
      name: 'Trace',
      category: 'Developer tools',
      text: 'Rewind an edit to the agent turn that made it.',
      avatarClass: 'av-cyan',
      icon: History
    },
    {
      name: 'Postly',
      category: 'Publishing',
      text: 'Schedule posts across social platforms.',
      avatarClass: 'av-pink',
      icon: Send
    }
  ],
  [
    {
      name: 'GATE 2027',
      category: 'Education',
      text: 'Practice daily with 54 full mock exams.',
      avatarClass: 'av-yellow',
      icon: GraduationCap
    },
    {
      name: 'Miles',
      category: 'Finance',
      text: 'Track trips, tolls and earnings together.',
      avatarClass: 'av-violet',
      icon: Route
    },
    {
      name: 'Tracker',
      category: 'Careers',
      text: 'Organize applications and interview reminders.',
      avatarClass: 'av-cyan',
      icon: Briefcase
    }
  ]
].map(group =>
  group.map(message => ({ ...message, href: message.href ?? projectLinks.get(message.name) }))
)
const brands = [
  {
    name: 'RiverRaftLabs',
    focus: 'AI product lab',
    href: 'https://riverraftlabs.com/',
    icon: 'sparkles',
    color: '#625be7'
  },
  {
    name: 'GrayCodeAI',
    focus: 'Coding agents',
    href: 'https://graycodeai.com/',
    icon: 'bot',
    color: '#df6090'
  },
  {
    name: 'GATEAndTech',
    focus: 'Exam prep',
    href: 'https://gateandtech.in/',
    icon: 'graduation-cap',
    color: '#d49a0c'
  },
  {
    name: 'Trace',
    focus: 'Agent history',
    href: 'https://usetrace.si/',
    icon: 'activity',
    color: '#d65b3f'
  },
  {
    name: 'Postly',
    focus: 'Social publishing',
    href: 'https://postlysocial.net/',
    icon: 'send',
    color: '#138ea8'
  },
  {
    name: 'Vaultly',
    focus: 'Agent credentials',
    href: 'https://usevaultly.dev/',
    icon: 'lock',
    color: '#8d83eb'
  },
  {
    name: 'Lean Prover',
    focus: 'Lean 4 proofs',
    href: 'https://lean-prover.org/',
    icon: 'square-check',
    color: '#dd8a28'
  }
]

const slideSet = ref(0)
const slideDirection = ref(0)
const panel = ref(null)
const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
const rotationAvailable = ref(!motion.matches)
const rotationPaused = ref(false)
const reading = ref(false)
const hovering = ref(false)
const visible = ref(false)
let observer
let rotationTimer
const rotationDelay = 10000
const rotationStart = ref(0)
let cycle = 0
let touchStart = null

function wrapIndex(index) {
  return (index + MESSAGE_SETS.length) % MESSAGE_SETS.length
}

function moveByKey(event, index) {
  const next = wrapIndex(index)
  event.currentTarget.parentElement.children[next].focus()
  selectProjectSet(next)
}

function startSwipe(event) {
  touchStart = event.touches.length === 1 ? event.touches[0] : null
}

function endSwipe(event) {
  const start = touchStart
  touchStart = null
  if (!start || event.touches.length) return
  const end = event.changedTouches[0]
  const dx = end.clientX - start.clientX
  const dy = end.clientY - start.clientY
  if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return
  if (event.cancelable) event.preventDefault()
  selectProjectSet(wrapIndex(slideSet.value - Math.sign(dx)))
}

function scheduleRotation() {
  clearTimeout(rotationTimer)
  rotationStart.value = 0
  if (
    !visible.value ||
    document.hidden ||
    rotationPaused.value ||
    !rotationAvailable.value ||
    reading.value ||
    hovering.value
  )
    return
  rotationStart.value = ++cycle
  rotationTimer = setTimeout(() => {
    selectProjectSet((slideSet.value + 1) % MESSAGE_SETS.length)
  }, rotationDelay)
}

function selectProjectSet(index) {
  if (index !== slideSet.value) {
    slideDirection.value = Math.sign(index - slideSet.value)
    slideSet.value = index
  }
  scheduleRotation()
}

function syncMotion() {
  rotationAvailable.value = !motion.matches
}

const groupLabel = group => 'Show ' + group.map(project => project.name).join(', ')
watch([rotationAvailable, rotationPaused, visible, reading, hovering], scheduleRotation)

onMounted(() => {
  document.addEventListener('visibilitychange', scheduleRotation)
  motion.addEventListener('change', syncMotion)
  if ('IntersectionObserver' in window && panel.value) {
    observer = new IntersectionObserver(([entry]) => {
      visible.value = entry.isIntersecting
    })
    observer.observe(panel.value)
  } else visible.value = true
})

onUnmounted(() => {
  document.removeEventListener('visibilitychange', scheduleRotation)
  motion.removeEventListener('change', syncMotion)
  observer?.disconnect()
  clearTimeout(rotationTimer)
})
</script>

<style scoped>
.hero {
  background:
    radial-gradient(ellipse at 78% 42%, var(--accent-glow), transparent 45%),
    linear-gradient(90deg, color-mix(in srgb, var(--bg-primary) 86%, transparent), transparent 80%);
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

@media (min-width: 1024px) {
  .hero-inner {
    flex-direction: row;
    align-items: center;
    max-width: 1350px;
    margin: auto;
    gap: clamp(30px, 5vw, 80px);
    padding: clamp(46px, 4.7vw, 74px) 48px;
  }

  .hero-text {
    width: 48%;
    flex-shrink: 0;
    padding: 0;
  }
}

.hero-sticker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: color-mix(in srgb, var(--accent) 12%, var(--bg-card));
  border: 1px solid var(--border-hover);
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  padding: 7px 13px;
  border-radius: 999px;
  margin-bottom: 24px;
}
.hero-sticker a {
  color: var(--accent-hover);
}
.hero-sticker-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #34c997;
  box-shadow: 0 0 0 4px #34c99730;
  flex: 0 0 auto;
}

.hero-title {
  font-size: clamp(34px, 10.9vw, 68px);
  font-weight: 720;
  line-height: 1.08;
  letter-spacing: -0.045em;
  color: var(--ink);
}
.hero-highlight {
  background: linear-gradient(107deg, #5852dc 4%, #943fc4 55%, #c43874);
  background-clip: text;
  color: transparent;
}
[data-theme='dark'] .hero-highlight {
  background-image: linear-gradient(108deg, #9999ff, #c6a4ff 50%, #ff92b9);
}
@media (forced-colors: active) {
  .hero-highlight {
    color: CanvasText;
  }
}
@media (min-width: 1024px) {
  .hero-title {
    font-size: clamp(50px, 5.25vw, 72px);
  }
}
.hero-description a {
  font-weight: 600;
  color: var(--accent-hover);
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, currentColor 45%, transparent);
  text-underline-offset: 4px;
}
.hero-description a:hover {
  text-decoration-color: currentColor;
}

.hero-description {
  max-width: 50ch;
  text-wrap: balance;
  padding-top: 24px;
  font-size: 18px;
  line-height: 1.65;
  color: var(--text-secondary);
}

@media (min-width: 640px) {
  .hero-description {
    padding-top: 22px;
    font-size: clamp(17px, 1.38vw, 19px);
  }
}

.founders-strip {
  background: var(--glass-bg);
  border-block: 1px solid var(--border);
}
/* The label takes the first cell, so with seven names it fills 2 × 4, 4 × 2 and 8 × 1
   grids exactly. Rebalance the columns when the number of names changes. */
.hero-affiliations {
  max-width: 1350px;
  padding: 14px 16px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 12px;
}
.hero-affiliation-label {
  display: flex;
  align-items: center;
  font: 650 0.75rem var(--font-mono);
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--text-muted);
}
.brand-chip {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  color: var(--text-primary);
}
.brand-chip strong,
.brand-chip small {
  display: block;
  line-height: 1.35;
}
.brand-chip strong {
  font-size: clamp(13px, 3.85vw, 15px);
  letter-spacing: -0.025em;
}
.brand-chip small {
  font-size: 12px;
  color: var(--text-muted);
}
.brand-chip:hover strong {
  color: var(--accent-hover);
}
.brand-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--brand-color) 17%, transparent);
  color: var(--brand-color);
  transition: transform 0.25s var(--ease-spring);
}
.brand-chip:hover .brand-icon {
  transform: translateY(-2px);
}
@media (min-width: 640px) {
  .hero-affiliations {
    padding-inline: 40px;
  }
}
@media (min-width: 760px) {
  .hero-affiliations {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: 20px;
  }
}
@media (min-width: 1024px) {
  .hero-affiliations {
    padding-inline: 48px;
  }
}
@media (min-width: 1240px) {
  .hero-affiliations {
    grid-template-columns: repeat(8, auto);
    justify-content: space-between;
    column-gap: 12px;
  }
}
[data-theme='dark'] .brand-icon {
  color: color-mix(in srgb, var(--brand-color) 75%, white);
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
  color: var(--text-secondary);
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

.hero-socials {
  display: flex;
  align-items: center;
  gap: 4px;
}
.hero-socials a {
  display: grid;
  place-items: center;
  color: var(--text-secondary);
  height: 42px;
  width: 42px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  border-radius: 50%;
}
.hero-socials a:hover {
  color: var(--accent-hover);
  border-color: var(--border-hover);
}
.hero-stats-line {
  list-style: none;
  display: flex;
  gap: clamp(16px, 2.5vw, 40px);
  margin-top: 32px;
  border-top: 1px solid var(--border);
  padding-top: 21px;
}
.hero-stats-line a {
  display: block;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  text-wrap: balance;
}
.hero-stats-line strong {
  font-family: var(--font-mono);
  display: block;
  font-size: clamp(22px, 2vw, 29px);
  letter-spacing: -0.04em;
  line-height: 1.2;
  margin-bottom: 5px;
  color: var(--ink);
}
.hero-stats-line a:hover strong {
  color: var(--accent-hover);
}
@media (max-width: 1120px) {
  .hero-links {
    gap: 12px;
  }
  .hero-ghost,
  .hero-links .btn {
    font-size: 16px;
  }
}
@media (max-width: 639px) {
  .hero-inner {
    padding-top: 34px;
  }
  .hero-stats-line {
    display: grid;
    grid-template-columns: 1fr 0.75fr 1.5fr;
    gap: 8px;
    margin-top: 24px;
    padding-top: 18px;
  }
  .hero-stats-line a {
    font-size: 12px;
  }
  .hero-sticker {
    font-size: 12px;
    margin-bottom: 18px;
  }
  .hero-description {
    font-size: 16px;
    line-height: 1.55;
    padding-top: 16px;
  }
  .hero-links {
    padding-top: 20px;
    gap: 10px 8px;
  }
  .hero-socials {
    gap: 2px;
  }
  .hero-links .btn,
  .hero-ghost {
    font-size: 14px;
    min-height: 44px;
  }
  .hero-links .btn {
    padding-inline: 14px;
  }
  .hero-ghost {
    padding-inline: 0;
  }
}

@media (max-width: 379px) {
  .hero-socials {
    display: none;
  }
}
.hero-scene {
  position: relative;
  width: 100%;
  max-width: 650px;
  min-width: 0;
  padding: 96px 0 64px;
  margin: 28px auto 0;
}
@media (min-width: 1024px) {
  .hero-scene {
    margin: 0;
  }
}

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
  inset: -10% -12%;
  mask-image: radial-gradient(ellipse, #000 35%, transparent 75%);
  background-image:
    radial-gradient(var(--grid-dot) 1.2px, transparent 1.3px),
    linear-gradient(var(--grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
  background-size:
    26px 26px,
    64px 64px,
    64px 64px;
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
  stroke-width: 1.5;
  stroke-dasharray: 6 6;
  vector-effect: non-scaling-stroke;
  opacity: 0.45;
  animation: dashMove 1.1s linear infinite;
}

@keyframes dashMove {
  to {
    stroke-dashoffset: -12;
  }
}

.graph-nodes path,
.gn-pulse {
  fill: none;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}

.gn-pulse {
  stroke: var(--accent);
  stroke-width: 22;
  opacity: 0.2;
  animation: gnPulse 2.4s ease-out infinite;
}

@keyframes gnPulse {
  0% {
    stroke-width: 8;
    opacity: 0.5;
  }
  100% {
    stroke-width: 34;
    opacity: 0;
  }
}

.raft-panel {
  position: relative;
  z-index: 2;
  background: var(--bg-card);
  border: 1px solid var(--border-hover);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-lg);
}

.raft-head {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
}

.rotation-progress {
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, var(--accent), #c379ec, #27c6b5);
  transform-origin: left;
  animation: rotation-progress linear forwards;
  pointer-events: none;
}
@keyframes rotation-progress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.raft-hash {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  background: var(--accent-glow);
  border-radius: 10px;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--accent-hover);
  flex: 0 0 auto;
}

.raft-channel {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 700;
  color: var(--text-primary);
}

.raft-pause {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 9%, transparent);
  color: var(--accent);
}

.raft-window {
  margin-left: auto;
  display: flex;
  align-items: center;
}

.raft-window button {
  display: grid;
  place-items: center;
  width: 30px;
  height: 32px;
  border-radius: 9px;
  color: var(--text-muted);
  background: transparent;
}

.raft-window button::before {
  content: '';
  width: 9px;
  height: 9px;
  border-radius: 100%;
  border: 1.5px solid currentColor;
}

.raft-window button:hover,
.raft-pause:hover {
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 14%, transparent);
}

.raft-window button[aria-pressed='true'] {
  color: var(--accent);
}

.raft-window button[aria-pressed='true']::before {
  background: currentColor;
  transform: scale(1.18);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent);
}

.raft-window button:focus-visible {
  outline-offset: 0;
}

@media (pointer: coarse) {
  .raft-window button,
  .raft-pause {
    width: 40px;
    height: 44px;
  }
}

.raft-body {
  touch-action: pan-y pinch-zoom;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding: 22px 24px 26px;
  overflow: hidden;
}

.raft-messages {
  grid-area: 1 / 1;
  justify-content: space-between;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Reserve the tallest slide's space without exposing its links while hidden. */
.raft-messages[inert] {
  visibility: hidden;
}

.raft-msg {
  display: flex;
  gap: 14px;
  align-items: center;
  text-align: left;
  padding: 8px;
  margin: -8px;
  border-radius: 14px;
  transition: background-color 0.18s ease;
}
.raft-msg:is(:hover, :focus-visible) {
  background: color-mix(in srgb, var(--accent) 7%, transparent);
}
.raft-msg:is(:hover, :focus-visible) strong {
  color: var(--accent);
}
.raft-avatar {
  transition: transform 0.25s var(--ease-spring);
}
@media (prefers-reduced-motion: no-preference) {
  .raft-msg:is(:hover, :focus-visible) .raft-avatar {
    transform: translateY(-2px) rotate(-5deg);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .raft-window button {
    transition: color 160ms ease;
  }

  .raft-window button::before {
    transition:
      background-color 160ms ease,
      transform 260ms var(--ease-spring);
  }

  .raft-window button:active::before {
    transform: scale(0.8);
  }

  .raft-messages.is-switching .raft-msg {
    animation: project-in 320ms var(--ease-out-expo) var(--project-delay) backwards;
  }
}

@keyframes project-in {
  from {
    opacity: 0;
    transform: translateX(var(--project-enter-x));
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.raft-avatar {
  flex: 0 0 auto;
  width: 46px;
  height: 46px;
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: var(--shadow-sm);
  display: grid;
  place-items: center;
}

.raft-avatar {
  color: #191b39;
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
  display: block;
  margin: 0;
  font-size: 16px;
  line-height: 1.3;
  color: var(--text-primary);
}

.raft-meta strong {
  font-weight: 700;
}

.raft-meta small {
  margin-left: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
  letter-spacing: 0.02em;
}

.raft-msgtext {
  display: block;
  margin: 3px 0 0;
  font-size: 15.5px;
  line-height: 1.45;
  color: var(--text-secondary);
}

.out {
  flex-shrink: 0;
  margin-left: auto;
  color: var(--text-muted);
}
.raft-msg:hover .out {
  color: var(--accent);
}
.lab-launch {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 52px;
  color: var(--accent-hover);
  border-top: var(--card-border);
  font-size: 14px;
  font-weight: 700;
  background: color-mix(in srgb, var(--accent) 6%, transparent);
  border-radius: 0 0 var(--card-radius) var(--card-radius);
}
.lab-launch:hover {
  background: color-mix(in srgb, var(--accent) 11%, transparent);
}
@media (max-width: 767px) {
  .hero-scene {
    padding: 62px 0 40px;
    margin-top: 30px;
  }
  .out {
    display: none;
  }
  .raft-window button,
  .raft-pause {
    width: 34px;
    height: 40px;
  }
  .raft-hash {
    width: 28px;
    height: 28px;
  }
  .raft-body {
    padding: 16px 16px 20px;
  }

  .raft-messages {
    gap: 16px;
  }

  .raft-msgtext {
    font-size: 15px;
  }

  .raft-head {
    gap: 6px;
    padding: 9px 10px;
  }

  .raft-channel {
    font-size: 17px;
  }
}
@media (max-width: 379px) {
  .brand-chip {
    gap: 8px;
  }
  .brand-icon {
    width: 30px;
    height: 30px;
  }
  .raft-hash {
    display: none;
  }
  .raft-msg {
    gap: 10px;
  }
  .raft-avatar {
    width: 38px;
    height: 38px;
    border-radius: 12px;
  }
  .raft-meta small {
    display: none;
  }
  .raft-body {
    padding-inline: 12px;
  }
  .raft-window button,
  .raft-pause {
    width: 31px;
  }
  .raft-head {
    gap: 3px;
  }
  .raft-channel {
    font-size: 15px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .graph-edges line,
  .graph-edges polyline,
  .gn-pulse {
    animation: none;
  }
}
</style>
