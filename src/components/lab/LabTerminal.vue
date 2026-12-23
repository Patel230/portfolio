<template>
  <span class="lab-label"><Terminal :size="18" />Interactive terminal</span>
  <h2>Take a shortcut.</h2>
  <p>
    Type a command or choose one below. Use ↑ and ↓ for history. This terminal only reads portfolio
    data.
  </p>
  <div class="shell">
    <div class="shell-head"><span aria-hidden="true" />lakshman@portfolio</div>
    <div ref="log" class="log" role="log" aria-label="Command output">
      <p>Welcome! Type help for commands.</p>
      <div v-for="(row, i) in rows" :key="i">
        <b>~ $ {{ row.command }}</b>
        <p>{{ row.message }}</p>
        <router-link v-if="row.to" :to="row.to">{{ row.label }} →</router-link>
        <a v-if="row.href" :href="row.href" :download="row.download">{{ row.label }} ↗</a>
      </div>
    </div>
    <form @submit.prevent="submit(input)">
      <label for="command">~ $</label>
      <input
        id="command"
        ref="field"
        v-model="input"
        aria-label="Terminal command"
        autocapitalize="none"
        autocomplete="off"
        spellcheck="false"
        maxlength="100"
        @keydown.up.prevent="recall(-1)"
        @keydown.down.prevent="recall(1)"
      />
      <button aria-label="Run command"><CornerDownLeft :size="20" /></button>
    </form>
  </div>
  <div class="lab-options">
    <button v-for="key in names" :key="key" @click="submit(key)">{{ key }}</button>
  </div>
</template>
<script setup>
import { nextTick, ref } from 'vue'
import { Terminal, CornerDownLeft } from 'lucide-vue-next'
import { projects } from '@/data/projects.js'
import { skillCategories } from '@/data/skills.js'
import { contactItems } from '@/data/contact.js'
import { studies } from '@/data/lab.js'
const email = contactItems.find(item => item.label === 'Email')
const commands = {
  about: {
    message: 'Lakshman Patel · Full Stack AI Engineer · Bengaluru, India',
    to: '/#about',
    label: 'About me'
  },
  projects: {
    message: projects
      .filter(p => p.featured)
      .map(p => p.title)
      .join(' · '),
    to: '/creations',
    label: 'All creations'
  },
  skills: {
    message: skillCategories.map(c => c.name + ' — ' + c.skills.slice(0, 4).join(', ')).join('\n'),
    to: '/#skills',
    label: 'All skills'
  },
  contact: { message: email?.value, href: email?.href, label: 'Send email' },
  cases: {
    message: studies.map(study => study.title).join(' · '),
    to: '/lab?view=cases',
    label: 'Read case studies'
  },
  resume: {
    message: 'Lakshman Patel · PDF',
    href: '/lakshman-patel-resume.pdf',
    label: 'Download résumé',
    download: true
  }
}
const names = ['help', ...Object.keys(commands), 'clear']
const rows = ref(
  /** @type {Array<{command:string,message:string,to?:string,href?:string,label?:string,download?:boolean}>} */ ([])
)
const field = ref(/** @type {HTMLInputElement|null} */ (null))
const log = ref(/** @type {HTMLElement|null} */ (null))
const input = ref('')
const history = []
let index = 0
function recall(delta) {
  index = Math.min(history.length, Math.max(0, index + delta))
  input.value = history[index] ?? ''
}
async function submit(value) {
  const command = value.trim().toLowerCase()
  if (!command) return
  history.push(command)
  index = history.length
  if (command === 'clear') rows.value = []
  else {
    const result = Object.hasOwn(commands, command)
      ? commands[command]
      : { message: command === 'help' ? names.join(' · ') : 'Unknown command. Try help.' }
    rows.value.push({ command, ...result })
  }
  input.value = ''
  await nextTick()
  if (log.value) log.value.scrollTop = log.value.scrollHeight
  field.value?.focus({ preventScroll: true })
}
</script>
<style scoped>
.shell {
  font: 0.95rem/1.75 var(--font-mono);
  background: #101329;
  border-radius: 18px;
  color: #edf1ff;
  padding: 0 20px;
  margin: 22px 0;
}
.shell-head,
form {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 10px 0;
  color: #b5b5e1;
}
.shell-head span {
  width: 10px;
  height: 10px;
  background: #fd819d;
  border-radius: 50%;
  box-shadow:
    16px 0 #ffd783,
    32px 0 #6af6c6;
  margin-right: 32px;
}
.log {
  height: clamp(170px, 32vh, 340px);
  overflow: auto;
  overscroll-behavior: contain;
  white-space: pre-wrap;
  border-block: 1px solid #343858;
  padding-block: 14px;
}
.log div {
  margin-top: 12px;
}
.log p {
  color: inherit;
}
.log a,
b,
label {
  color: #75edcb;
}
input {
  border: none;
  min-width: 0;
  flex: 1;
  background: transparent;
  color: white;
  font: inherit;
  font-size: 16px;
}
form button {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  color: white;
  background: #413990;
}
</style>
