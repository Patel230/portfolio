<template>
  <section id="building" class="building" aria-labelledby="building-heading">
    <div class="now">
      <h3 id="building-heading"><span class="pulse" />Currently building</h3>
      <div class="products" role="group" aria-label="Current projects">
        <button
          v-for="item in work"
          :key="item.name"
          type="button"
          :aria-pressed="active.name === item.name"
          @click="active = item"
        >
          <component :is="item.icon" :size="17" aria-hidden="true" />{{ item.name }}
        </button>
      </div>
      <div class="update" aria-live="polite">
        <p>{{ active.description }}</p>
        <a :href="active.link || undefined" target="_blank" rel="noopener noreferrer"
          >Visit {{ active.name }} <ArrowUpRight :size="17"
        /></a>
      </div>
    </div>
    <router-link class="lab-entry" to="/lab">
      <FlaskConical :size="32" aria-hidden="true" />
      <strong>Engineering lab <ArrowRight :size="22" /></strong>
      <span>Try the AI playground, explore architecture diagrams or launch the terminal.</span>
    </router-link>
  </section>
</template>
<script setup>
import { shallowRef } from 'vue'
import {
  Activity,
  Send,
  Lock,
  Bot,
  GraduationCap,
  ArrowUpRight,
  ArrowRight,
  FlaskConical
} from 'lucide-vue-next'
import { pocs } from '@/data/pocs.js'
import { projects } from '@/data/projects.js'
const version = projects.find(p => p.title === 'Trace')?.release
const work = [
  {
    name: 'Trace',
    icon: Activity,
    description:
      'Rewind a coding agent’s edits, inspect each turn and fork a new path locally.' +
      (version ? ' Release ' + version + '.' : '')
  },
  {
    name: 'Postly',
    icon: Send,
    description: 'Schedule a post once and publish it across multiple social platforms.'
  },
  {
    name: 'Vaultly',
    icon: Lock,
    description: 'Let approved tools use credentials while keeping the keys out of agent prompts.'
  },
  {
    name: 'GrayCodeAI',
    icon: Bot,
    description: 'Build with Reflect in the terminal and connect model providers through Relay.'
  },
  {
    name: 'GATEAndTech',
    icon: GraduationCap,
    description: 'Practice for GATE and PGEE with question sets and timed mock exams.'
  }
].map(item => ({ ...item, link: pocs.find(p => p.name.replaceAll(' ', '') === item.name)?.link }))
const active = shallowRef(work[0])
</script>
<style scoped>
.building {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 18px;
  margin-top: 32px;
}
.now,
.lab-entry {
  border: var(--card-border);
  border-radius: var(--card-radius);
  padding: clamp(20px, 2.5vw, 32px);
  box-shadow: var(--shadow-sm);
  background: var(--bg-card);
}
h3,
strong,
.update a,
button {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}
h3,
strong {
  font-size: 1.3rem;
  letter-spacing: -0.035em;
}
.pulse {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #13bd87;
  box-shadow: 0 0 0 5px #13bd8720;
  margin: 0 5px;
}
.products {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin: 20px 0 16px;
}
button {
  color: var(--text-secondary);
  background: var(--bg-secondary);
  font-size: 0.86rem;
  font-weight: 650;
  min-height: 44px;
  padding: 10px 14px;
  border-radius: 24px;
}
button:hover {
  color: var(--accent-hover);
}
button[aria-pressed='true'] {
  background: var(--accent-fill);
  color: white;
}
.update {
  color: var(--text-secondary);
  line-height: 1.6;
}
.update a {
  color: var(--accent-hover);
  font-weight: 700;
  min-height: 44px;
  margin: 2px 0 -8px;
}
.lab-entry {
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: center;
  gap: 14px;
  background:
    radial-gradient(ellipse at top right, #30dbc344, transparent 62%),
    linear-gradient(125deg, #211d52, #4532a3);
  color: white;
}
.lab-entry span {
  color: #eeebff;
  line-height: 1.55;
}
.lab-entry > svg {
  color: #8dffe6;
}
.lab-entry:hover strong,
.update a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
@media (max-width: 880px) {
  .building {
    grid-template-columns: 1fr;
  }
}
</style>
