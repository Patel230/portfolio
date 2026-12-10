<template>
  <div class="project-search" role="search" :aria-label="label">
    <label :for="id">{{ label }}</label>
    <div class="search-controls">
      <LucideSearch class="search-icon" :size="18" aria-hidden="true" />
      <input
        :id="id"
        ref="input"
        v-model="query"
        type="search"
        placeholder="Name, keyword, or technology"
        autocomplete="off"
        :aria-controls="resultsId"
      />
      <button v-if="query" type="button" @click="clearSearch">Clear</button>
    </div>
    <p role="status">{{ count }} {{ count === 1 ? 'project' : 'projects' }} shown</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Search as LucideSearch } from 'lucide-vue-next'

defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  resultsId: { type: String, required: true },
  count: { type: Number, required: true }
})

const query = defineModel({ type: String, required: true })
const input = ref(/** @type {HTMLInputElement | null} */ (null))

function clearSearch() {
  query.value = ''
  input.value?.focus()
}
</script>

<style scoped>
.project-search {
  max-width: 32rem;
  margin-bottom: 24px;
}

.project-search label {
  display: block;
  margin-bottom: 6px;
  color: var(--text-primary);
  font-weight: 600;
}

.search-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
  background: var(--bg-card);
  border: var(--card-border);
  border-radius: var(--card-radius);
}

.search-controls:focus-within {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.search-icon {
  margin-left: 12px;
  color: var(--text-muted);
  flex: none;
}

.search-controls input {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 8px 10px 8px 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--text-primary);
  font: inherit;
}

.search-controls input::placeholder {
  color: var(--text-muted);
  opacity: 1;
}

.search-controls input::-webkit-search-cancel-button {
  appearance: none;
}

.search-controls button {
  min-height: 44px;
  padding: 0 12px;
  background: none;
  color: var(--accent-hover);
  font-weight: 600;
}

.project-search p {
  margin: 6px 0 0;
  color: var(--text-secondary);
  font-size: 0.875rem;
}
</style>
