<template>
  <span class="lab-label"><Laptop :size="18" />Developer setup</span>
  <h2>From an idea to a release.</h2>
  <div class="lab-grid">
    <div>
      <div v-for="row in setup" :key="row.name" class="row">
        <component :is="row.icon" :size="22" aria-hidden="true" />
        <div>
          <strong>{{ row.name }}</strong>
          <p>{{ row.tools }}</p>
        </div>
      </div>
    </div>
    <div class="workflow">
      <h3>An example AI workflow</h3>
      <ol>
        <li>
          <strong>Scope the change</strong>
          <p>Start with one behavior, a reproducible example and a way to check the result.</p>
        </li>
        <li>
          <strong>Pair with an agent</strong>
          <p>
            Ask Reflect or Codex to trace the relevant code and propose a small patch. Review the
            diff before expanding the scope.
          </p>
        </li>
        <li>
          <strong>Verify in a browser</strong>
          <p>
            Run type checks and tests, then check the production build in Chrome with Playwright.
            Include mobile widths and reduced motion.
          </p>
        </li>
      </ol>
      <router-link to="/#portfolio-stack" class="lab-link"
        >See the portfolio stack <ArrowRight :size="16"
      /></router-link>
    </div>
  </div>
</template>
<script setup>
import { Laptop, Code2, Bot, Layers, CheckCircle, ArrowRight } from 'lucide-vue-next'
const setup = [
  { name: 'Machine', tools: 'MacBook Air · Apple M1 · 8 GB · macOS', icon: Laptop },
  { name: 'Editor and shell', tools: 'VS Code · PyCharm · zsh · Git', icon: Code2 },
  { name: 'Coding agents', tools: 'Reflect · Codex · Copilot', icon: Bot },
  { name: 'Development', tools: 'Python · Go · TypeScript · Docker', icon: Layers },
  { name: 'Portfolio checks', tools: 'Vitest · Playwright · ESLint · vue-tsc', icon: CheckCircle }
]
</script>
<style scoped>
.row {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 16px 0;
  border-bottom: var(--card-border);
}
.row svg,
li::marker {
  color: var(--accent-hover);
  flex-shrink: 0;
  font-weight: 700;
}
.workflow {
  background: var(--bg-secondary);
  border-radius: 18px;
  padding: 24px;
}
.workflow h3 {
  margin-top: 0;
}
ol {
  padding-left: 20px;
}
li {
  margin-top: 14px;
}
</style>
