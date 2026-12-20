<template>
  <section class="sample" aria-label="Interactive workflow example">
    <h3>{{ project === 'monarch' ? 'When should the alert fire?' : 'Try a local example' }}</h3>
    <template v-if="project === 'graphdone'">
      <p>The release depends on two checks. Mark each one complete.</p>
      <label v-for="check in checks" :key="check">
        <input v-model="completed" type="checkbox" :value="check" /> {{ check }}
      </label>
      <output>{{
        blockers.length ? 'Blocked by ' + blockers.join(' and ') : 'Ready to release'
      }}</output>
    </template>
    <template v-else-if="project === 'trace'">
      <p>Inspect a timeout change across three agent turns.</p>
      <output>Turn {{ turn + 1 }} · timeout = {{ timeouts[turn] }} ms</output>
      <div>
        <button :disabled="turn === 0" @click="turn--"><Undo2 :size="16" />Rewind</button>
        <button :disabled="turn === timeouts.length - 1" @click="turn++">
          Next turn <Redo2 :size="16" />
        </button>
      </div>
    </template>
    <TelemetrySample v-else-if="project === 'monarch'" />
    <template v-else>
      <p>Switch the model while keeping the same tool permissions.</p>
      <label
        >Model
        <select v-model="model">
          <option>Model A</option>
          <option>Model B</option>
        </select>
      </label>
      <label><input v-model="edit" type="checkbox" /> Allow edits</label>
      <output>{{ model }} · {{ edit ? 'Read and edit' : 'Read only' }}</output>
    </template>
  </section>
</template>
<script setup>
import { computed, ref } from 'vue'
import TelemetrySample from './TelemetrySample.vue'
import { Undo2, Redo2 } from 'lucide-vue-next'
defineProps({ project: { type: String, required: true } })
const checks = ['API tests', 'Code review']
const completed = ref(/** @type {string[]} */ ([]))
const blockers = computed(() => checks.filter(check => !completed.value.includes(check)))
const timeouts = [500, 1000, 5000]
const turn = ref(timeouts.length - 1)
const model = ref('Model A')
const edit = ref(false)
</script>
<style scoped>
.sample {
  border-top: 1px solid #ffffff36;
  padding-top: 18px;
  margin-top: 20px;
}
.sample h3 {
  margin: 0;
}
.sample p {
  color: #c8cbe6;
  margin-bottom: 10px;
  font-size: 0.94rem;
}
output {
  display: block;
  margin-top: 10px;
  font: 0.87rem/1.5 var(--font-mono);
  color: #82f2d9;
}
button,
label,
select {
  color: white;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font: inherit;
  font-weight: 600;
  font-size: 0.88rem;
  min-height: 40px;
}
label {
  margin-right: 14px;
}
button,
select {
  background: #3f3b71;
  padding: 6px 9px;
  border-radius: 9px;
  border: 1px solid #9992d0;
}
input {
  accent-color: #82f2d9;
  width: 18px;
  height: 18px;
}
button {
  margin: 12px 6px 0 0;
}
button:disabled {
  opacity: 0.55;
  cursor: default;
}
</style>
