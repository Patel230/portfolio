<template>
  <div class="lab-options" role="group" aria-label="Choose case study">
    <router-link
      v-for="item in studies"
      :key="item.id"
      :to="{ path: '/lab', query: { view: 'cases', project: item.id } }"
      :aria-current="item === study ? 'true' : 'false'"
      >{{ item.title }}</router-link
    >
  </div>
  <article :key="study.id">
    <div class="lab-grid">
      <div>
        <span class="lab-label">{{ study.title }} · {{ project?.release ?? study.focus }}</span>
        <h2>{{ study.headline }}</h2>
        <h3>The problem</h3>
        <p>{{ study.question }}</p>
        <a
          class="lab-link"
          :href="project?.link || undefined"
          target="_blank"
          rel="noopener noreferrer"
          >Visit {{ study.title }} <ArrowUpRight :size="18"
        /></a>
      </div>
      <FleetIllustration v-if="study.id === 'monarch'" />
      <img v-else :src="project?.thumb" :alt="study.title + ' project preview'" />
    </div>
    <div class="lab-grid">
      <div>
        <h3>Design decision</h3>
        <p>{{ study.decision }}</p>
      </div>
      <div>
        <h3>Outcome</h3>
        <p>{{ study.outcome }}</p>
      </div>
    </div>
    <div class="example">
      <WorkflowSample :project="study.id" />
    </div>
    <h3>Trade-off</h3>
    <p>{{ study.tradeoff }}</p>
    <h3>Interactive architecture</h3>
    <p>Select a step to follow the workflow.</p>
    <div class="diagram" role="group" aria-label="Architecture steps">
      <button
        v-for="([name], i) in study.nodes"
        :key="name"
        :aria-pressed="selected === i"
        @click="selected = i"
      >
        <component :is="icons[i]" :size="22" aria-hidden="true" />{{ name }}
        <ArrowRight v-if="i < study.nodes.length - 1" class="next" :size="20" />
      </button>
    </div>
    <div class="detail" aria-live="polite">
      <strong
        >{{ selected + 1 }} / {{ study.nodes.length }} · {{ study.nodes[selected][0] }}</strong
      >
      <p>{{ study.nodes[selected][1] }}</p>
    </div>
  </article>
</template>
<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  ArrowUpRight,
  ArrowRight,
  Monitor,
  Network,
  Database,
  Layers,
  Tractor,
  Cloud,
  Bell
} from 'lucide-vue-next'
import FleetIllustration from './FleetIllustration.vue'
import WorkflowSample from './WorkflowSample.vue'
import { studies } from '@/data/lab.js'
import { projects } from '@/data/projects.js'
const route = useRoute()
const study = computed(() => studies.find(item => item.id === route.query.project) ?? studies[0])
const project = computed(() => projects.find(item => item.title === study.value.title))
const selected = ref(0)
const icons = computed(() =>
  study.value.id === 'monarch'
    ? [Tractor, Cloud, Database, Bell]
    : [Monitor, Network, Database, Layers]
)
watch(study, () => {
  selected.value = 0
})
</script>
<style scoped>
article {
  padding-top: 30px;
}
img {
  width: 100%;
  aspect-ratio: 1.94;
  object-fit: cover;
  object-position: top;
  border: var(--card-border);
  border-radius: 16px;
}
.example {
  background: linear-gradient(120deg, #191735, #252151);
  padding: clamp(16px, 3vw, 24px);
  border-radius: 18px;
  margin-top: 24px;
  color: white;
}
.example .sample {
  margin: 0;
  border: 0;
  padding: 0;
}
.diagram {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  margin: 20px 0;
}
button {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 9px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border-hover);
  border-radius: 16px;
  padding: 20px 10px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-weight: 700;
  font-size: 0.97rem;
}
.next {
  position: absolute;
  right: -27px;
  color: var(--text-muted);
}
button:hover {
  border-color: var(--accent);
}
button[aria-pressed='true'] {
  background: var(--accent-fill);
  color: white;
  box-shadow: 0 6px 18px var(--accent-glow);
}
.detail {
  padding: 18px 22px;
  background: var(--bg-secondary);
  border-radius: 16px;
  border-left: 4px solid var(--accent);
}
@media (max-width: 700px) {
  .diagram {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  button {
    flex-direction: row;
    padding: 12px;
  }
  .next {
    right: auto;
    bottom: -23px;
    transform: rotate(90deg);
  }
}
</style>
