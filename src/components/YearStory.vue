<template>
  <Teleport to="body">
    <dialog
      ref="modal"
      aria-label="My GitHub year"
      class="portfolio-modal story"
      @close="playing = false"
      @click.self="modal?.close()"
      @keydown.left.prevent="step(-1)"
      @keydown.right.prevent="step(1)"
    >
      <div>
        <header>
          <strong>GitHub · {{ summary.year }}</strong>
          <button :aria-label="playing ? 'Pause stories' : 'Play stories'" @click="togglePlayback">
            <Pause v-if="playing" :size="18" /><Play v-else :size="18" />
          </button>
          <button aria-label="Close stories" @click="modal?.close()"><X :size="20" /></button>
        </header>
        <div class="segments" aria-hidden="true">
          <i v-for="(_, i) in cards" :key="i" :class="{ filled: i <= slide }" />
        </div>
        <div aria-live="polite">
          <canvas
            :key="slide"
            ref="canvas"
            width="1080"
            height="1080"
            role="img"
            :aria-label="cards[slide].join(' ') + ' through ' + summary.through"
          />
        </div>
        <footer>
          <button aria-label="Previous story" @click="step(-1)"><ChevronLeft /></button>
          <button @click="share"><Link :size="16" />Copy link</button>
          <button @click="save"><Download :size="16" />PNG</button>
          <button aria-label="Next story" @click="step(1)"><ChevronRight /></button>
        </footer>
        <p v-if="message" role="status">{{ message }}</p>
      </div>
    </dialog>
  </Teleport>
</template>
<script setup>
import { computed, ref, watch, onUnmounted, nextTick } from 'vue'
import { X, Play, Pause, ChevronLeft, ChevronRight, Download, Link } from 'lucide-vue-next'
import { prefersReducedMotion } from '@/utils/motion.js'
const props = defineProps({
  summary: { type: Object, required: true },
  labels: { type: Array, required: true }
})
const modal = ref(/** @type {HTMLDialogElement|null} */ (null))
const canvas = ref(/** @type {HTMLCanvasElement|null} */ (null))
const slide = ref(0)
const playing = ref(false)
const message = ref('')
const cards = computed(() => {
  const { months, longestStreak, activeDays } = props.summary
  const peak = Math.max(...months)
  return [
    [months.reduce((a, b) => a + b, 0).toLocaleString('en-US'), 'GitHub contributions'],
    [String(activeDays), 'Active days'],
    [String(longestStreak) + ' days', 'Longest streak'],
    [peak.toLocaleString('en-US'), 'Contributions in ' + props.labels[months.indexOf(peak)]]
  ]
})
let timer
function schedule() {
  clearTimeout(timer)
  if (playing.value)
    timer = setTimeout(() => {
      if (slide.value === cards.value.length - 1) playing.value = false
      else slide.value++
    }, 5000)
}
function draw() {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx) return
  const hue = [258, 169, 334, 204][slide.value]
  const gradient = ctx.createLinearGradient(120, 0, 960, 1080)
  gradient.addColorStop(0, '#12132e')
  gradient.addColorStop(1, 'hsl(' + hue + ' 55% 30%)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 1080, 1080)
  const tint = 'hsl(' + hue + ' 98% 81%)'
  const line = (text, y, size, color = '#ffffff', weight = 700) => {
    ctx.fillStyle = color
    ctx.font = weight + ' ' + size + 'px Geist, system-ui, sans-serif'
    ctx.fillText(text, 82, y, 916)
  }
  line('LAKSHMAN PATEL   /   ' + props.summary.year, 120, 36, tint)
  line(cards.value[slide.value][0], 357, 172)
  line(cards.value[slide.value][1], 437, 58)
  const months = props.summary.months
  const peak = Math.max(1, ...months)
  months.forEach((count, i) => {
    const height = Math.max(6, (count / peak) * 275)
    ctx.fillStyle = count === peak ? '#ffffff' : tint
    ctx.beginPath()
    ctx.roundRect(82 + i * 77, 806 - height, 55, height, 12)
    ctx.fill()
  })
  line('@Patel230    ·    GitHub through ' + props.summary.through, 910, 34, '#eeeeff', 550)
  line('lakshmanp.com', 985, 38, tint)
}
async function open(index, auto = true) {
  slide.value = index
  playing.value = auto && !prefersReducedMotion()
  message.value = ''
  await nextTick()
  modal.value?.showModal()
  draw()
}
defineExpose({ open })
function togglePlayback() {
  if (!playing.value && slide.value === cards.value.length - 1) slide.value = 0
  playing.value = !playing.value
}
function step(delta) {
  playing.value = false
  slide.value = (slide.value + delta + cards.value.length) % cards.value.length
}
watch(playing, schedule)
watch(
  slide,
  () => {
    message.value = ''
    draw()
    schedule()
  },
  { flush: 'post' }
)
onUnmounted(() => clearTimeout(timer))
async function share() {
  playing.value = false
  const url = new URL('/', location.origin)
  url.searchParams.set('year', props.summary.year)
  url.searchParams.set('story', String(slide.value + 1))
  url.hash = 'github'
  try {
    await navigator.clipboard.writeText(url.href)
    message.value = 'Story link copied'
  } catch {
    message.value = url.href
  }
}
function save() {
  playing.value = false
  const anchor = document.createElement('a')
  anchor.download = 'lakshman-' + props.summary.year + '-story-' + (slide.value + 1) + '.png'
  anchor.href = canvas.value?.toDataURL('image/png') ?? ''
  anchor.click()
}
</script>
<style scoped>
dialog.story {
  width: min(94vw, 500px);
  padding: 10px 16px;
}
canvas {
  display: block;
  width: min(100%, 58dvh);
  margin: auto;
  border-radius: 16px;
}
header,
footer,
.segments {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}
header strong {
  margin-right: auto;
}
footer {
  padding-top: 8px;
}
.segments {
  margin: 6px 0 12px;
}
i {
  height: 4px;
  border-radius: 4px;
  flex: 1;
  background: var(--bg-tertiary);
}
i.filled {
  background: var(--accent);
}
p {
  text-align: center;
  font-size: 0.88rem;
  color: var(--text-secondary);
  overflow-wrap: anywhere;
}
@media (prefers-reduced-motion: no-preference) {
  canvas {
    animation: show 0.32s ease-out;
  }
}
@keyframes show {
  from {
    opacity: 0.3;
    transform: scale(0.96);
  }
}
</style>
