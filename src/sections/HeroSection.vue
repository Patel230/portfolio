<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="sr-only">
          Lakshman Patel — Full Stack AI Engineer, AI Agent Systems Builder, Open Source
          Contributor.
        </p>
        <a class="status" href="https://omninode.ai/" target="_blank" rel="noopener noreferrer">
          Currently at <strong>OmniNode</strong> <ArrowUpRight :size="14" aria-hidden="true" />
        </a>
        <h1 id="hero-title">
          I build real things<br />with AI. <span>And ship<br />them end to end.</span>
        </h1>
        <p class="intro">
          I build apps, AI agents, and developer tools with Python, TypeScript, Go, AWS, and
          Cloudflare.
        </p>
        <div class="actions">
          <a href="#projects" class="btn btn-primary"
            >See my work <ArrowDown :size="18" aria-hidden="true"
          /></a>
          <a href="#contact" class="btn contact"
            >Get in touch <ArrowUpRight :size="18" aria-hidden="true"
          /></a>
        </div>
        <div class="brands" role="group" aria-label="Founder of">
          <p>Founder of</p>
          <a
            v-for="brand in brands"
            :key="brand.name"
            :href="brand.href"
            target="_blank"
            rel="noopener noreferrer"
            :style="{ '--tone': brand.color }"
          >
            <span class="badge"><Icon :name="brand.icon" :size="15" aria-hidden="true" /></span
            >{{ brand.name }}
          </a>
        </div>
      </div>
      <div class="showcase">
        <section class="panel" aria-labelledby="featured-title">
          <header>
            <h2 id="featured-title"><Layers :size="19" aria-hidden="true" />Featured work</h2>
            <div role="group" aria-label="Select featured projects">
              <button
                v-for="(group, index) in groups"
                :key="index"
                :aria-label="'Show ' + group.map(item => item.title).join(', ')"
                :aria-pressed="index === active"
                aria-controls="hero-projects"
                @click="select(index)"
              ></button>
            </div>
            <button
              v-if="!reduced"
              class="pause"
              :aria-label="paused ? 'Resume featured projects' : 'Pause featured projects'"
              @click="paused = !paused"
            >
              <component :is="paused ? Play : Pause" :size="16" aria-hidden="true" />
            </button>
          </header>
          <div
            id="hero-projects"
            @mouseenter="hovering = true"
            @mouseleave="hovering = false"
            @focusin="focused = true"
            @focusout="focused = false"
          >
            <a
              v-for="item in groups[active]"
              :key="item.title"
              :href="item.link"
              target="_blank"
              rel="noopener noreferrer"
              :style="{ '--tone': item.color }"
            >
              <span class="badge"><Icon :name="item.icon" :size="21" aria-hidden="true" /></span>
              <span
                ><strong>{{ item.title }}</strong
                ><span class="summary">{{ item.summary }}</span></span
              >
              <ArrowUpRight class="arrow" :size="18" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
    <ul class="stats">
      <li><strong>3+</strong> years of experience</li>
      <li><strong>30+</strong> projects shipped</li>
      <li><strong>17K+</strong> GitHub contributions in 2026</li>
    </ul>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { ArrowDown, ArrowUpRight, Layers, Pause, Play } from 'lucide-vue-next'
import { Icon } from '@/components'
import { projects } from '@/data/projects.js'

const brands = [
  { name: 'RiverRaftLabs', href: 'https://riverraftlabs.com/', icon: 'sparkles', color: '#625be7' },
  { name: 'GrayCodeAI', href: 'https://graycodeai.com/', icon: 'bot', color: '#df6090' },
  {
    name: 'GATEAndTech',
    href: 'https://gateandtech.in/',
    icon: 'graduation-cap',
    color: '#d49a0c'
  },
  { name: 'Trace', href: 'https://usetrace.si/', icon: 'activity', color: '#d65b3f' },
  { name: 'Postly', href: 'https://postlysocial.net/', icon: 'send', color: '#138ea8' },
  { name: 'Vaultly', href: 'https://usevaultly.dev/', icon: 'lock', color: '#8d83eb' }
]

function feature(title, summary) {
  const project = projects.find(item => item.title === title)
  if (!project?.link) throw new Error('Missing featured link for ' + title)
  return { ...project, link: project.link, summary }
}
const groups = [
  [
    {
      title: 'GrayCodeAI',
      link: 'https://graycodeai.com/',
      icon: 'bot',
      color: '#e94f94',
      summary: 'Open-source tools for coding agents'
    },
    feature('Relay', 'One API for multiple AI providers'),
    feature('GraphDone', 'Shared tasks for people and AI agents')
  ],
  [
    feature('Vaultly', 'Secure credentials for AI agents'),
    feature('Trace', 'Replay changes from coding agents'),
    feature('Postly', 'Schedule posts across social platforms')
  ],
  [
    feature('GATE 2027', 'Daily practice and 54 full tests'),
    feature('Miles', 'Track trips, tolls, and income'),
    feature('Tracker', 'Manage applications and interviews')
  ]
]
const active = ref(0)
const paused = ref(false)
const focused = ref(false)
const hovering = ref(false)
const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
const reduced = ref(motion.matches)
let timer
function select(index) {
  active.value = index
  schedule()
}
function schedule() {
  clearTimeout(timer)
  if (paused.value || focused.value || hovering.value || reduced.value || document.hidden) return
  timer = setTimeout(() => select((active.value + 1) % groups.length), 10000)
}
function syncMotion() {
  reduced.value = motion.matches
}
watch([paused, focused, hovering, reduced], schedule)
onMounted(() => {
  document.addEventListener('visibilitychange', schedule)
  motion.addEventListener('change', syncMotion)
  schedule()
})
onUnmounted(() => {
  clearTimeout(timer)
  motion.removeEventListener('change', syncMotion)
  document.removeEventListener('visibilitychange', schedule)
})
</script>

<style scoped>
.hero {
  width: min(90%, 1220px);
  margin: auto;
  padding-top: clamp(22px, 4vh, 56px);
}
.hero-inner {
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  gap: 5%;
  align-items: center;
}
.hero-copy {
  padding: 18px 0;
}
.status,
.brands a,
h2,
header,
[role='group']:not(.brands),
#hero-projects a,
.actions,
.stats,
.stats li {
  display: flex;
  align-items: center;
}
.status {
  width: fit-content;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
}
.status strong,
.status svg,
h2 svg {
  color: var(--accent);
}
.status:hover strong {
  text-decoration: underline;
}
.status::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #20be8a;
  box-shadow: 0 0 0 5px #20be8a22;
  margin: 0 7px 0 4px;
}
h1 {
  font: 750 clamp(40px, 5.15vw, 70px)/1.06 var(--font-display);
  letter-spacing: -0.057em;
  margin: 24px 0 20px;
}
h1 span {
  background: linear-gradient(105deg, #4946d9, #9141d6 55%, #c62c76);
  color: transparent;
  background-clip: text;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
[data-theme='dark'] h1 span {
  background-image: linear-gradient(105deg, #88a9ff, #bd92ff 56%, #ff98c5);
}
.intro {
  color: var(--text-secondary);
  font-size: clamp(16px, 1.37vw, 19px);
  max-width: 48ch;
  line-height: 1.65;
}
.actions {
  gap: 12px;
  margin: 26px 0 32px;
}
.actions .btn {
  font-size: 16px;
  padding: 12px 20px;
}
.contact {
  border: 1px solid var(--border);
  color: var(--text-primary);
  background: var(--glass-bg);
}
.contact:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-2px);
}
.brands {
  display: grid;
  grid-template-columns: repeat(3, max-content);
  gap: 9px clamp(16px, 2.5vw, 39px);
}
.brands p {
  grid-column: 1/-1;
  font-size: 11px;
  text-transform: uppercase;
  font-weight: 700;
  letter-spacing: 0.13em;
  color: var(--text-muted);
  margin-bottom: 3px;
}
.brands a {
  gap: 8px;
  font-weight: 650;
  font-size: 14px;
  color: var(--text-secondary);
  min-height: 32px;
}
.brands a:hover {
  color: var(--text-primary);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.badge {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--tone) 14%, var(--bg-card));
  color: color-mix(in srgb, var(--tone) 75%, var(--text-primary));
}
.showcase {
  min-width: 0;
}
.panel {
  position: relative;
  background: linear-gradient(
    130deg,
    color-mix(in srgb, var(--accent) 6%, var(--bg-card)),
    var(--bg-card) 55%
  );
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-md);
  border-radius: 24px;
  padding: 0 12px 10px;
}
header {
  padding: 11px 9px 10px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 5px;
}
h2 {
  font-size: 17px;
  gap: 9px;
  margin-right: auto;
  letter-spacing: -0.025em;
}
button {
  display: grid;
  place-items: center;
  background: none;
  width: 32px;
  height: 36px;
  border-radius: 10px;
  color: var(--text-secondary);
}
button:hover {
  background: var(--bg-tertiary);
  color: var(--accent);
}
button[aria-pressed]::after {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 99px;
  background: var(--text-muted);
  opacity: 0.6;
  transition: width 0.25s;
}
button[aria-pressed='true']::after {
  background: var(--accent);
  opacity: 1;
  width: 23px;
}
.pause {
  margin-left: 4px;
}
#hero-projects a {
  gap: 14px;
  min-height: 70px;
  padding: 10px 12px;
  line-height: 1.45;
  border-radius: 14px;
  color: var(--text-primary);
  transition: background 0.2s;
  animation: enter 0.38s var(--ease-spring) both;
}
#hero-projects a:nth-child(2) {
  animation-delay: 0.05s;
}
#hero-projects a:nth-child(3) {
  animation-delay: 0.1s;
}
#hero-projects a:hover,
#hero-projects a:focus-visible {
  background: color-mix(in srgb, var(--tone) 9%, transparent);
}
#hero-projects .badge {
  width: 42px;
  height: 42px;
  border-radius: 14px;
}
.summary {
  font-size: 14px;
  display: block;
  color: var(--text-secondary);
}
.arrow {
  margin-left: auto;
  color: var(--text-muted);
  flex: none;
  transition: transform 0.25s;
}
a:hover .arrow {
  transform: translate(2px, -2px);
  color: var(--accent);
}
.stats {
  list-style: none;
  justify-content: space-around;
  border-block: 1px solid var(--border);
  margin-top: clamp(36px, 6vh, 72px);
  padding: 22px 0;
  color: var(--text-secondary);
  font-size: 14px;
}
.stats strong {
  font-size: 26px;
  letter-spacing: -0.05em;
  color: var(--text-primary);
}
.stats li {
  gap: 12px;
}
@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}
@media (max-width: 1080px) {
  .brands {
    column-gap: 14px;
  }
  .brands a {
    font-size: 13px;
  }
  .summary {
    font-size: 13px;
  }
}
@media (max-width: 960px) {
  .hero {
    max-width: 600px;
  }
  .hero-inner {
    display: block;
  }
  h1 {
    font-size: clamp(32px, 10.3vw, 69px);
  }
  .brands {
    column-gap: 5vw;
  }
  .brands a {
    font-size: 14px;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    align-items: start;
  }
  .stats li {
    text-align: center;
    flex-direction: column;
    gap: 4px;
    line-height: 1.4;
    font-size: 13px;
    padding: 0 6px;
  }
}
@media (max-width: 520px) {
  .hero-copy {
    padding-bottom: 6px;
  }
  .brands {
    grid-template-columns: 1fr 1fr;
    column-gap: 12px;
  }
  .actions {
    gap: 8px;
  }
  .actions .btn {
    font-size: 14px;
    gap: 6px;
    padding: 12px 13px;
    flex: 1;
  }
  .panel {
    padding-inline: 6px;
    border-radius: 19px;
  }
  header {
    padding-inline: 8px;
  }
  h2 {
    font-size: 15px;
    gap: 6px;
  }
  #hero-projects a {
    padding-inline: 8px;
    gap: 10px;
  }
  #hero-projects .badge {
    width: 36px;
    height: 36px;
    border-radius: 11px;
  }
  .summary {
    font-size: 12px;
  }
}
@media (max-width: 375px) {
  h2 svg {
    display: none;
  }
  .actions .btn {
    padding-inline: 6px;
  }
  button {
    width: 28px;
  }
  .brands a {
    font-size: 12px;
    gap: 5px;
  }
}
@media (forced-colors: active) {
  h1 span {
    color: CanvasText;
  }
}
</style>
