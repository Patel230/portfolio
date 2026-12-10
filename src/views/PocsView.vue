<template>
  <div class="pocs">
    <section class="page-intro">
      <div class="container">
        <router-link to="/" class="page-home-link"
          ><span aria-hidden="true">←</span> Home</router-link
        >
        <h1 class="page-title">Projects & Creations</h1>
        <p class="page-subtitle">Open source projects and proof-of-concept implementations.</p>
      </div>
    </section>
    <section class="section pocs-grid-section">
      <div class="container">
        <ProjectSearch
          id="creations-search"
          v-model="query"
          label="Search creations"
          results-id="creations-results"
          :count="filteredPocs.length"
        />
        <!-- Toggle-button group, not ARIA tabs: no tabpanel/arrow-key semantics needed -->
        <div class="filter-tabs" role="group" aria-label="Filter projects by status">
          <button
            :aria-pressed="activeFilter === 'all'"
            :class="['filter-btn', { active: activeFilter === 'all' }]"
            @click="activeFilter = 'all'"
          >
            All <span class="filter-count">{{ pocs.length }}</span>
          </button>
          <button
            :aria-pressed="activeFilter === 'live'"
            :class="['filter-btn', { active: activeFilter === 'live' }]"
            @click="activeFilter = 'live'"
          >
            Live <span class="filter-count">{{ liveCount }}</span>
          </button>
          <button
            :aria-pressed="activeFilter === 'dev'"
            :class="['filter-btn', { active: activeFilter === 'dev' }]"
            @click="activeFilter = 'dev'"
          >
            In Development <span class="filter-count">{{ devCount }}</span>
          </button>
        </div>
        <p v-if="!filteredPocs.length" class="project-empty">
          No projects match. Try a different search or status.
        </p>
        <div id="creations-results" class="pocs-grid" role="list" aria-label="Creations">
          <article
            v-for="poc in filteredPocs"
            :key="poc.name"
            v-tilt="7"
            class="poc-card depth-card"
            role="listitem"
            :style="{ '--poc-color': poc.color }"
          >
            <div class="poc-header">
              <div class="poc-icon" aria-hidden="true">
                <Icon :name="poc.icon" :size="20" />
              </div>
            </div>
            <span class="poc-status" :class="poc.status === 'Live' ? 'status-live' : 'status-dev'">
              {{ poc.status }}
            </span>
            <h2 class="poc-name">
              {{ poc.name }}
            </h2>
            <p class="poc-description">
              {{ poc.description }}
            </p>
            <div class="poc-tags">
              <span v-for="tech in poc.tech" :key="tech" class="tag">
                {{ tech }}
              </span>
            </div>
            <a
              v-if="poc.link"
              :href="poc.link"
              target="_blank"
              rel="noopener noreferrer"
              class="poc-link"
              :aria-label="`View project: ${poc.name}`"
            >
              View Project
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { pocs } from '@/data/pocs.js'
import Icon from '@/components/Icon.vue'
import ProjectSearch from '@/components/ui/ProjectSearch.vue'
import { filterProjects } from '@/utils/projectSearch.js'

const activeFilter = ref('all')
const query = ref('')
const liveCount = computed(() => pocs.filter(p => p.status === 'Live').length)
const devCount = computed(() => pocs.filter(p => p.status === 'In Development').length)

const filteredPocs = computed(() => {
  const status = { live: 'Live', dev: 'In Development' }[activeFilter.value]
  const projects = status ? pocs.filter(project => project.status === status) : pocs
  return filterProjects(projects, query.value)
})
</script>

<style scoped>
.pocs {
  min-height: 100vh;
}

.pocs-grid-section {
  background-color: transparent;
  padding: 40px 0 72px;
}

.filter-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: var(--bg-card);
  border: var(--card-border);
  border-radius: 4px;
  box-shadow: 3px 3px 0 var(--shadow-hard);
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
  font-family: inherit;
}

.filter-btn:hover {
  color: var(--text-primary);
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0 var(--shadow-hard);
}

.filter-btn.active {
  background: var(--accent-fill);
  color: #ffffff;
  box-shadow: 0 0 0 var(--shadow-hard);
  transform: translate(2px, 2px);
}

.filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 18px;
  padding: 0 5px;
  background: var(--bg-tertiary);
  border-radius: 9px;
  font-size: 0.7rem;
  font-weight: 700;
}

.filter-btn.active .filter-count {
  background: rgba(0, 0, 0, 0.18);
  color: #ffffff;
}

.pocs-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.poc-card {
  --depth-accent: var(--poc-color);
  position: relative;
  padding: 24px;
  background-color: color-mix(in srgb, var(--poc-color) 12%, var(--bg-card));
  border: var(--card-border);
  border-radius: var(--card-radius);
  transition: all 0.25s var(--ease-spring);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.poc-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--poc-color);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s var(--ease-spring);
}

.poc-card:hover {
  border-color: color-mix(in srgb, var(--poc-color) 40%, transparent);
  transform: translate(-2px, -2px);
}

.poc-card:hover::after {
  transform: scaleX(1);
}

.poc-card:focus-within {
  border-color: var(--poc-color);
  outline: 2px solid var(--poc-color);
  outline-offset: 2px;
}

.poc-header {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-bottom: 12px;
}

.poc-icon {
  background-color: color-mix(in srgb, var(--poc-color) 24%, var(--bg-card));
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 1.5px solid var(--ink);
  box-shadow: 3px 3px 0 var(--shadow-hard);
  transform: rotate(-3deg);
  transition: transform 0.25s var(--ease-spring);
}

.poc-card:hover .poc-icon {
  transform: scale(1.08) rotate(4deg);
}

.poc-name {
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 1.25;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.poc-status {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 4px 10px;
  border: 1.5px solid var(--ink);
  border-radius: 4px;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.status-live {
  background-color: rgba(34, 197, 94, 0.2);
  color: var(--text-primary);
}

.status-dev {
  background-color: rgba(251, 191, 36, 0.2);
  color: var(--text-primary);
}

.poc-description {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 16px;
  line-height: 1.6;
  flex-grow: 1;
}

.poc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
}

.poc-tags .tag {
  padding: 4px 12px;
  background-color: color-mix(in srgb, var(--poc-color) 14%, var(--bg-card));
  border: 1.5px solid var(--ink);
  border-radius: 4px;
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
  transition: all 0.2s ease;
}

.poc-tags .tag:hover {
  color: var(--text-primary);
  background-color: var(--bg-card-hover);
  box-shadow: 2px 2px 0 var(--shadow-hard);
}

.poc-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  color: color-mix(in srgb, var(--accent) 70%, var(--text-primary));
  width: fit-content;
  transition: color 0.2s ease;
}

.poc-link:hover {
  color: var(--accent-hover);
  text-decoration: underline;
}

.poc-link:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
  border-radius: 4px;
}

/* TransitionGroup animations */
/* Tablet (768px - 1023px) */
@media (max-width: 1023px) and (min-width: 768px) {
  .pocs-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .poc-card {
    padding: 20px;
  }
}

/* Mobile Large (480px - 767px) */
@media (max-width: 767px) and (min-width: 480px) {
  .pocs-grid {
    grid-template-columns: 1fr;
  }

  .poc-card {
    padding: 18px;
  }

  .poc-name {
    font-size: 1rem;
  }

  .poc-description {
    font-size: 0.875rem;
  }
}

/* Mobile Small (< 480px) */
@media (max-width: 479px) {
  .pocs-grid-section {
    padding: 32px 0 50px;
  }

  .pocs-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .poc-card {
    padding: 14px;
  }

  .poc-icon {
    width: 32px;
    height: 32px;
  }

  .poc-name {
    font-size: 0.95rem;
  }

  .poc-description {
    font-size: 0.875rem;
  }

  .poc-tags .tag {
    padding: 3px 10px;
    font-size: 0.7rem;
  }

  .poc-status {
    font-size: 0.6rem;
    padding: 3px 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .poc-card {
    transition: none;
  }

  .poc-card:hover {
    transform: none;
  }

  .poc-card:hover .poc-icon {
    transform: none;
  }
}
</style>
