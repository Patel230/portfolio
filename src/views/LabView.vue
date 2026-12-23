<template>
  <div class="container lab">
    <router-link to="/" class="page-home-link"><ArrowLeft :size="16" />Home</router-link>
    <h1 class="page-title">Engineering <span>lab.</span></h1>
    <nav aria-label="Lab tools">
      <router-link
        v-for="(view, i) in labViews"
        :key="view.id"
        :to="{ path: '/lab', query: { view: view.id } }"
        :aria-current="current === view.id ? 'page' : undefined"
        active-class=""
        exact-active-class=""
        aria-current-value="false"
        :class="{ selected: current === view.id }"
      >
        <component :is="icons[i]" :size="18" aria-hidden="true" />{{ view.label }}</router-link
      >
    </nav>
    <div class="lab-panel">
      <CaseStudies v-if="current === 'cases'" />
      <LabTerminal v-else-if="current === 'terminal'" />
      <DeveloperSetup v-else-if="current === 'setup'" />
      <Playground v-else />
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, Workflow, Terminal, Monitor, Sparkles } from 'lucide-vue-next'
import { labViews } from '@/data/lab.js'
import Playground from '@/components/lab/Playground.vue'
import CaseStudies from '@/components/lab/CaseStudies.vue'
import LabTerminal from '@/components/lab/LabTerminal.vue'
import DeveloperSetup from '@/components/lab/DeveloperSetup.vue'
const route = useRoute()
const icons = [Sparkles, Workflow, Terminal, Monitor]
const current = computed(
  () => labViews.find(view => view.id === route.query.view)?.id ?? 'playground'
)
</script>
<style>
.lab {
  padding-block: 24px 80px;
  max-width: 1110px;
}
.lab h1 span,
.lab-panel a {
  color: var(--accent-hover);
}
.lab nav,
.lab-options {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.lab nav {
  margin: 24px 0;
}
.lab nav a,
.lab-options button,
.lab-options a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 16px;
  border-radius: 14px;
  font-weight: 650;
  font-size: 0.94rem;
  color: var(--text-secondary);
  border: var(--card-border);
  background: var(--bg-card);
  min-height: 44px;
}
.lab nav a:hover,
.lab-options :is(a, button):hover {
  border-color: var(--accent);
  color: var(--accent-hover);
}
.lab nav a.selected,
.lab-options [aria-current='true'] {
  background: var(--accent-fill);
  color: white;
}
.lab-panel {
  background:
    radial-gradient(ellipse at top right, var(--accent-glow), transparent 57%), var(--bg-card);
  padding: clamp(18px, 4vw, 46px);
  border: var(--card-border);
  box-shadow: var(--shadow-md);
  border-radius: var(--radius-lg);
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.lab-panel h2 {
  font-size: clamp(1.5rem, 3vw, 2.2rem);
  line-height: 1.16;
  letter-spacing: -0.04em;
  margin: 0 0 14px;
  text-wrap: balance;
}
.lab-panel h3 {
  font-size: 1.1rem;
  margin: 20px 0 6px;
}
.lab-panel p {
  color: var(--text-secondary);
}
.lab-panel a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.lab-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font: 600 0.8rem var(--font-mono);
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent-hover);
  margin-bottom: 16px;
}
.lab-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(20px, 4vw, 48px);
}
.lab-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-weight: 700;
  margin-top: 5px;
}
@media (max-width: 800px) {
  .lab-grid {
    grid-template-columns: 1fr;
  }
  .lab nav a {
    flex: 1 0 44%;
    padding: 10px 5px;
    font-size: 0.84rem;
  }
}
@media (max-width: 380px) {
  .lab nav a svg {
    display: none;
  }
}
</style>
