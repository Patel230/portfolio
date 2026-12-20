<template>
  <section class="year-card fade-in-up" data-reveal aria-labelledby="year-heading">
    <header>
      <h3 id="year-heading"><Code2 :size="22" aria-hidden="true" /> My year in code</h3>
      <div class="years" role="group" aria-label="Contribution year">
        <button
          v-for="year in years"
          :key="year.year"
          type="button"
          :aria-pressed="summary.year === year.year"
          @click="chooseYear(year)"
        >
          {{ year.year }}
        </button>
      </div>
    </header>

    <div class="year-content">
      <div class="year-summary" aria-live="polite" aria-atomic="true">
        <strong class="total">{{ number.format(total) }}</strong>
        <p>
          GitHub contributions <span>through {{ date.format(new Date(summary.through)) }}</span>
        </p>
        <dl>
          <div>
            <dt>Active days</dt>
            <dd><CalendarCheck :size="17" aria-hidden="true" />{{ summary.activeDays }}</dd>
          </div>
          <div>
            <dt>Longest streak</dt>
            <dd>
              <Flame :size="17" aria-hidden="true" />{{ summary.longestStreak }}
              {{ summary.longestStreak === 1 ? 'day' : 'days' }}
            </dd>
          </div>
        </dl>
      </div>

      <div class="chart">
        <p class="readout">
          <strong>{{ labels[month] }}</strong>
          {{ countLabel(summary.months[month]) }}
          <span v-if="month === peak && maximum" class="peak"
            ><Trophy :size="13" aria-hidden="true" /> Peak</span
          >
        </p>
        <div class="bars" role="group" :aria-label="summary.year + ' monthly contributions'">
          <button
            v-for="(value, i) in summary.months"
            :key="i"
            type="button"
            :aria-label="labels[i] + ', ' + countLabel(value)"
            :aria-pressed="month === i"
            :disabled="i > lastMonth"
            :tabindex="month === i ? 0 : -1"
            :style="{ '--height': (value / (maximum || 1)) * 100 + '%', '--hue': 256 - i * 8 }"
            @click="month = i"
            @keydown.left.prevent="move($event, i - 1)"
            @keydown.right.prevent="move($event, i + 1)"
            @keydown.home.prevent="move($event, 0)"
            @keydown.end.prevent="move($event, lastMonth)"
          >
            <span class="track"><span class="bar"></span></span>
            <span class="month">{{ labels[i].slice(0, 3) }}</span>
          </button>
        </div>
      </div>
    </div>

    <footer>
      <button class="play-year" type="button" @click="story?.open(0)">
        <Play :size="15" /> Play my year
      </button>
      <a
        :href="
          'https://github.com/Patel230?tab=overview&from=' +
          summary.year +
          '-01-01&to=' +
          summary.through
        "
        target="_blank"
        rel="noopener noreferrer"
      >
        <Github :size="15" aria-hidden="true" /> @Patel230
      </a>
      <a href="https://git-wrapped.com/" target="_blank" rel="noopener noreferrer">
        Get your Git Wrapped <ArrowUpRight :size="16" aria-hidden="true" />
      </a>
    </footer>
    <YearStory ref="story" :summary="summary" :labels="labels" />
  </section>
</template>

<script setup>
import { computed, ref, onMounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { Play } from 'lucide-vue-next'
import YearStory from './YearStory.vue'
import { ArrowUpRight, CalendarCheck, Code2, Flame, Github, Trophy } from 'lucide-vue-next'
import years from '@/data/githubYears.json'

const labels = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
]
const number = new Intl.NumberFormat('en-US')
const date = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
})
const summary = ref(years[0])
const total = computed(() => summary.value.months.reduce((a, b) => a + b, 0))
const lastMonth = computed(() => new Date(summary.value.through).getUTCMonth())
const maximum = computed(() => Math.max(...summary.value.months))
const peak = computed(() => summary.value.months.indexOf(maximum.value))
const month = ref(peak.value)
const story = ref(/** @type {InstanceType<typeof YearStory>|null} */ (null))
const route = useRoute()
onMounted(async () => {
  const year = years.find(y => String(y.year) === route.query.year)
  const slide = Number(route.query.story)
  if (!year || route.hash !== '#github' || !Number.isInteger(slide) || slide < 1 || slide > 4)
    return
  chooseYear(year)
  await nextTick()
  story.value?.open(slide - 1, false)
})

function countLabel(value) {
  return number.format(value) + (value === 1 ? ' contribution' : ' contributions')
}
function chooseYear(year) {
  summary.value = year
  month.value = peak.value
}
function move(event, index) {
  if (index < 0 || index > lastMonth.value) return
  month.value = index
  event.currentTarget.parentElement.children[index].focus()
}
</script>

<style scoped>
button.play-year {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 14px;
  color: var(--accent-hover);
  font-weight: 700;
  border-radius: 12px;
  background: var(--accent-glow);
  font-size: 0.9rem;
}
button.play-year:hover {
  background: var(--bg-tertiary);
}
.year-card {
  position: relative;
  padding: clamp(18px, 3vw, 34px) clamp(16px, 3vw, 36px) 12px;
  margin-bottom: 20px;
  border: var(--card-border);
  border-radius: var(--card-radius);
  background:
    radial-gradient(
      ellipse at 0 0,
      color-mix(in srgb, var(--accent) 12%, transparent),
      transparent 58%
    ),
    var(--bg-card);
  box-shadow: var(--card-shadow);
  font-variant-numeric: tabular-nums;
}
header,
footer,
h3,
.years,
dd,
.readout,
.peak,
a {
  display: flex;
  align-items: center;
}
header,
footer {
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
h3 {
  gap: 9px;
  font-size: clamp(17px, 2vw, 22px);
  letter-spacing: -0.035em;
}
h3 svg,
footer a:last-child {
  color: var(--accent);
}
.years {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  padding: 3px;
  border-radius: 12px;
}
button {
  color: var(--text-secondary);
  background: transparent;
  font: inherit;
}
.years button {
  padding: 6px 14px;
  border-radius: 9px;
  font-size: 14px;
  min-height: 36px;
  font-weight: 700;
}
.years button[aria-pressed='true'] {
  background: var(--accent-fill);
  color: white;
  box-shadow: var(--shadow-sm);
}
.year-content {
  display: grid;
  grid-template-columns: minmax(255px, 0.76fr) 1.4fr;
  align-items: center;
  gap: clamp(24px, 4vw, 64px);
  padding: 24px 0;
}
.total {
  display: block;
  font-size: clamp(48px, 5.8vw, 80px);
  line-height: 1.1;
  letter-spacing: -0.065em;
}
.year-summary p {
  font-size: 15px;
  margin-top: 6px;
  color: var(--text-secondary);
}
.year-summary p span {
  display: block;
  font-size: 13px;
  color: var(--text-muted);
}
dl {
  display: flex;
  gap: clamp(22px, 4vw, 44px);
  margin-top: 16px;
}
dt {
  font-size: 13px;
  color: var(--text-secondary);
}
dd {
  gap: 6px;
  font-size: 19px;
  font-weight: 700;
}
dd svg {
  color: var(--accent);
}
dl div + div svg {
  color: var(--orange);
}
.readout {
  gap: 8px;
  min-height: 30px;
  font-size: 14px;
  color: var(--text-secondary);
}
.readout strong {
  color: var(--text-primary);
}
.peak {
  gap: 5px;
  margin-left: auto;
  padding: 3px 8px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--yellow) 20%, transparent);
  font-weight: 700;
  font-size: 12px;
  color: var(--text-primary);
}
.bars {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  margin-top: 12px;
}
.bars button {
  display: grid;
  gap: 8px;
  padding: 0 9%;
  font-size: 12px;
  font-weight: 600;
  min-width: 0;
}
.track {
  display: flex;
  align-items: flex-end;
  height: 142px;
  background: var(--bg-secondary);
  border-radius: 6px;
  overflow: hidden;
}
.bar {
  width: 100%;
  height: var(--height);
  background: hsl(var(--hue) 75% 60%);
  opacity: 0.72;
  border-radius: 5px 5px 0 0;
  transition:
    height 0.48s var(--ease-spring),
    opacity 0.2s;
}
.bars button:is(:hover, :focus-visible, [aria-pressed='true']) .bar {
  opacity: 1;
}
.bars button[aria-pressed='true'] .track {
  box-shadow:
    0 0 0 2px var(--bg-card),
    0 0 0 4px var(--accent);
}
.bars button[aria-pressed='true'] .month {
  color: var(--accent);
  font-weight: 800;
}
.bars button:disabled {
  opacity: 0.4;
  cursor: default;
}
.bars button:focus-visible {
  outline-offset: 4px;
}
footer {
  border-top: 1px solid var(--border);
  padding-top: 9px;
}
a {
  font-size: 14px;
  gap: 5px;
  min-height: 40px;
  font-weight: 650;
  color: var(--text-secondary);
}
a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
@media (max-width: 899px) {
  .year-content {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
  .track {
    height: 110px;
  }
}
@media (max-width: 540px) {
  h3 svg {
    display: none;
  }
  .years button {
    padding: 5px 9px;
    font-size: 13px;
  }
  .bars button {
    font-size: 11px;
    padding: 0 12%;
  }
  .month {
    font-size: 0;
  }
  .month::first-letter {
    font-size: 12px;
  }
  .readout,
  a {
    font-size: 12px;
  }
  .peak {
    font-size: 11px;
  }
}
@media (max-width: 359px) {
  .peak svg {
    display: none;
  }
  .readout {
    gap: 5px;
  }
  footer {
    gap: 2px;
  }
}
</style>
