<template>
  <div class="project-search" role="search" :aria-label="label">
    <div class="search-controls">
      <LucideSearch :size="18" aria-hidden="true" />
      <input
        :id="id"
        ref="input"
        v-model="query"
        type="search"
        :aria-label="label"
        :placeholder="label"
        autocomplete="off"
        :aria-controls="resultsId"
      />
    </div>
    <div class="search-controls select-controls">
      <Layers :size="18" aria-hidden="true" />
      <select v-model="technology" aria-label="Filter by technology" :aria-controls="resultsId">
        <option value="">All technologies</option>
        <option v-for="tech in technologies" :key="tech" :value="tech">{{ tech }}</option>
      </select>
      <ChevronDown :size="16" aria-hidden="true" />
    </div>
    <div class="results">
      <span role="status">{{ count }} {{ count === 1 ? 'project' : 'projects' }}</span>
      <button :disabled="!query && !technology && !hasStatus" type="button" @click="reset">
        <RotateCcw :size="14" aria-hidden="true" /> Reset filters
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Search as LucideSearch, Layers, ChevronDown, RotateCcw } from 'lucide-vue-next'

defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  resultsId: { type: String, required: true },
  technologies: { type: /** @type {import("vue").PropType<string[]>} */ (Array), required: true },
  hasStatus: Boolean,
  count: { type: Number, required: true }
})

const query = defineModel({ type: String, required: true })
const technology = defineModel('technology', { type: String, required: true })
const emit = defineEmits(['reset'])
const input = ref(/** @type {HTMLInputElement | null} */ (null))

function reset() {
  emit('reset')
  input.value?.focus()
}
</script>

<style scoped>
.project-search {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 16rem auto;
  gap: 12px;
  margin-bottom: 20px;
}

.search-controls {
  display: flex;
  align-items: center;
  position: relative;
  background: var(--bg-card);
  border: var(--card-border);
  border-radius: 14px;
  box-shadow: var(--shadow-sm);
}

.search-controls:focus-within {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.search-controls svg {
  position: absolute;
  left: 15px;
  color: var(--accent);
  pointer-events: none;
}

.select-controls svg:last-child {
  left: auto;
  right: 14px;
}

.search-controls input,
.search-controls select {
  width: 100%;
  min-width: 0;
  min-height: 48px;
  padding: 8px 12px 8px 44px;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--text-primary);
  font: inherit;
  font-size: 1rem;
}

.search-controls select {
  appearance: none;
  cursor: pointer;
  padding-right: 36px;
}

.search-controls option {
  background: var(--bg-card);
}

.search-controls input::placeholder {
  color: var(--text-muted);
  opacity: 1;
}

.results,
.results button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.875rem;
}

.results {
  min-width: min(100%, 13.25rem);
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
  padding-inline: 6px;
  min-height: 44px;
}

.results button {
  min-height: 44px;
  padding-inline: 6px;
  background: none;
  color: var(--accent-hover);
  font-weight: 600;
}

.results button:disabled {
  color: var(--text-muted);
  cursor: default;
}

.results button:enabled:hover {
  text-decoration: underline;
}

@media (max-width: 850px) {
  .project-search {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-bottom: 12px;
  }
  .results {
    grid-column: 1 / -1;
  }
}

@media (max-width: 570px) {
  .project-search {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
