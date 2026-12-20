<template>
  <div class="lab-grid">
    <div>
      <span class="lab-label"><Bot :size="20" />Local AI playground</span>
      <h2>What are you trying to build?</h2>
      <p>
        Describe a task to find a case study and try an example. This demo uses TF-IDF to match your
        words to {{ studies.length }} case studies. Everything runs in this tab.
      </p>
      <form @submit.prevent="run">
        <label for="prompt">Your task</label>
        <textarea
          id="prompt"
          v-model="prompt"
          maxlength="350"
          rows="3"
          placeholder="Find the agent that changed a line of code"
          required
          @keydown.ctrl.enter.prevent="run"
        />
        <button type="submit" class="btn btn-primary" :disabled="!prompt.trim()">
          <Play :size="16" />Run workflow
        </button>
      </form>
      <h3>Try an example</h3>
      <div class="lab-options">
        <button v-for="study in studies" :key="study.id" @click="example(study.example)">
          {{ study.example }}
        </button>
      </div>
    </div>
    <div ref="output" class="run" aria-live="polite" tabindex="-1">
      <span class="lab-label"><Workflow :size="19" />Workflow</span>
      <ol :key="runs">
        <li>
          <strong>Read the task</strong>
          <p>{{ task || 'Enter a task or select an example.' }}</p>
        </li>
        <li>
          <strong>Search the project index</strong>
          <p>
            {{
              match
                ? 'Matched ' + match.terms.join(', ')
                : task
                  ? 'No matching terms found.'
                  : studies.map(study => study.title).join(', ')
            }}
          </p>
        </li>
        <li>
          <strong>{{ match?.study.title || 'Find a case study' }}</strong>
          <template v-if="match"
            ><p>{{ match.study.decision }}</p>
            <router-link
              class="lab-link"
              :to="{ path: '/lab', query: { view: 'cases', project: match.study.id } }"
              >Explore {{ match.study.title }}<ArrowRight :size="17"
            /></router-link>
          </template>
          <p v-else>
            {{
              task
                ? 'Try a more specific term like “rewind”, “models” or “dependencies”.'
                : 'Run a task to see the closest match.'
            }}
          </p>
        </li>
      </ol>
      <WorkflowSample v-if="match" :key="runs" :project="match.study.id" />
    </div>
  </div>
</template>
<script setup>
import { ref, computed, nextTick } from 'vue'
import { scrollBehavior } from '@/utils/motion.js'
import { Bot, Workflow, Play, ArrowRight } from 'lucide-vue-next'
import { studies } from '@/data/lab.js'
import { matchProject } from '@/utils/labSearch.js'
import WorkflowSample from './WorkflowSample.vue'
const prompt = ref('')
const task = ref('')
const runs = ref(0)
const output = ref(/** @type {HTMLElement|null} */ (null))
const match = computed(() => matchProject(task.value))
function example(value) {
  prompt.value = value
  run()
}
async function run() {
  if (!prompt.value.trim()) return
  task.value = prompt.value.trim()
  runs.value++
  await nextTick()
  if (window.matchMedia('(max-width:800px)').matches) {
    output.value?.focus({ preventScroll: true })
    output.value?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
  }
}
</script>
<style scoped>
form {
  margin: 24px 0;
}
label {
  font-weight: 650;
}
textarea {
  display: block;
  width: 100%;
  font: inherit;
  color: var(--text-primary);
  background: var(--bg-primary);
  resize: vertical;
  border: 1px solid var(--border-hover);
  border-radius: 16px;
  padding: 14px;
  margin: 8px 0 14px;
}
textarea:focus-visible {
  outline: 2px solid var(--accent);
}
button:disabled {
  opacity: 0.6;
  cursor: default;
}
.run {
  border-radius: 20px;
  padding: clamp(18px, 3vw, 32px);
  color: white;
  background: radial-gradient(ellipse at top right, #3c376f, transparent 64%), #15172f;
}
.run .lab-label,
.run a {
  color: #82f2d9;
}
.run p {
  color: #c8cbe6;
  margin-top: 6px;
}
ol {
  list-style: none;
  counter-reset: step;
  margin: 16px 0;
}
li {
  counter-increment: step;
  position: relative;
  padding: 0 0 30px 44px;
}
li::before {
  content: counter(step);
  position: absolute;
  left: 0;
  top: 0;
  width: 29px;
  height: 29px;
  background: #393962;
  color: #d3d2ff;
  display: grid;
  place-items: center;
  border-radius: 50%;
  font: 600 0.85rem var(--font-mono);
}
li:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 35px;
  bottom: 6px;
  left: 14px;
  border-left: 1px dashed #8277cc;
}
li:last-child {
  padding-bottom: 0;
}
@media (prefers-reduced-motion: no-preference) {
  li {
    animation: enter 0.38s ease-out backwards;
  }
  li:nth-child(2) {
    animation-delay: 0.18s;
  }
  li:nth-child(3) {
    animation-delay: 0.36s;
  }
}
@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}
</style>
