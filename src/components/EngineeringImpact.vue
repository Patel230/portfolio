<template>
  <div id="impact" ref="panel" class="impact">
    <header>
      <h3>Engineering impact <span>at Monarch Tractor</span></h3>
      <div class="actions">
        <router-link to="/lab?view=cases&project=monarch"
          ><BookOpen :size="17" aria-hidden="true" />Fleet monitoring case study</router-link
        >
        <a href="/lakshman-patel-resume.pdf" download
          ><Download :size="17" />Download résumé <small>PDF</small></a
        >
      </div>
    </header>
    <dl>
      <div v-for="m in metrics" :key="m.label">
        <dt>{{ m.label }}</dt>
        <dd :aria-label="m.value + m.suffix">
          <span aria-hidden="true"
            >{{ (m.value * progress).toFixed(m.value % 1 ? 1 : 0) }}{{ m.suffix }}</span
          >
        </dd>
      </div>
    </dl>
  </div>
</template>
<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { Download, BookOpen } from 'lucide-vue-next'
import { prefersReducedMotion } from '@/utils/motion.js'
const metrics = [
  { value: 100, suffix: '+', label: 'Autonomous tractors supported' },
  { value: 99.5, suffix: '%+', label: 'Fleet uptime' },
  { value: 40, suffix: '%', label: 'Less time to respond to incidents' },
  { value: 10, suffix: '+', label: 'Production REST APIs built' }
]
const panel = ref(null)
const progress = ref(1)
let observer, frame
onMounted(() => {
  if (prefersReducedMotion() || !window.IntersectionObserver) return
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    observer.disconnect()
    const start = performance.now()
    function tick(time) {
      const t = Math.min(1, Math.max(0, (time - start) / 950))
      progress.value = prefersReducedMotion() ? 1 : 1 - (1 - t) ** 3
      if (progress.value < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  })
  progress.value = 0
  if (panel.value) observer.observe(panel.value)
})
onUnmounted(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
</script>
<style scoped>
.impact {
  margin-bottom: 32px;
}
header,
.actions,
a {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.actions {
  column-gap: 22px;
}
header {
  justify-content: space-between;
  margin-bottom: 15px;
}
h3 span,
dt {
  color: var(--text-secondary);
  font-weight: 500;
}
a {
  color: var(--accent-hover);
  font-weight: 700;
  min-height: 44px;
}
a:hover {
  text-decoration: underline;
}
small {
  font: 0.75rem var(--font-mono);
  padding: 4px 7px;
  background: var(--bg-tertiary);
  border-radius: 6px;
}
dl {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: var(--bg-card);
  border: var(--card-border);
  border-radius: var(--card-radius);
  overflow: hidden;
}
dl div {
  padding: clamp(16px, 2vw, 28px);
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 8px;
  --tint: #806afa;
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--tint) 12%, transparent),
    transparent
  );
}
dl div:nth-child(2) {
  --tint: #00c7a7;
}
dl div:nth-child(3) {
  --tint: #fc7394;
}
dl div:nth-child(4) {
  --tint: #568cff;
}
dd {
  font-size: clamp(1.7rem, 3.3vw, 3.2rem);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 1.15;
  color: color-mix(in srgb, var(--tint) 55%, var(--text-primary));
}
dt {
  font-size: 0.92rem;
  line-height: 1.4;
}
@media (max-width: 740px) {
  dl {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
