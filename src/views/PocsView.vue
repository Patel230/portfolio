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
            class="poc-card depth-card"
            role="listitem"
            :style="{ '--poc-color': poc.color }"
          >
            <div class="poc-header">
              <div class="poc-icon" aria-hidden="true">
                <Icon :name="poc.icon" :size="20" />
              </div>
              <span
                class="poc-status"
                :class="poc.status === 'Live' ? 'status-live' : 'status-dev'"
              >
                <span class="status-dot" aria-hidden="true" />
                {{ poc.status }}
              </span>
            </div>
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
  padding: 36px 0 96px;
}

.filter-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}

.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 42px;
  padding: 8px 15px;
  background: color-mix(in srgb, var(--bg-card) 90%, transparent);
  border: var(--card-border);
  border-radius: 999px;
  box-shadow: var(--shadow-sm);
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast),
    transform var(--transition-fast);
  font-family: inherit;
}

.filter-btn:hover {
  color: var(--text-primary);
  transform: translateY(-1px);
  border-color: var(--border-hover);
}

.filter-btn.active {
  background: var(--accent-fill);
  color: #ffffff;
  border-color: transparent;
  box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 20%, transparent);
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
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 18px;
}

.poc-card {
  --depth-accent: var(--poc-color);
  position: relative;
  min-height: 290px;
  padding: 22px;
  background:
    radial-gradient(
      circle at 100% 0%,
      color-mix(in srgb, var(--poc-color) 8%, transparent),
      transparent 56%
    ),
    color-mix(in srgb, var(--bg-card) 94%, transparent);
  border: var(--card-border);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.22s var(--ease-out-expo),
    border-color 0.22s ease,
    box-shadow 0.22s ease;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.poc-card::after {
  content: '';
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
  background: var(--poc-color);
  transform: scaleY(0.32);
  transform-origin: center;
  transition: transform 0.25s var(--ease-out-expo);
  border-radius: 0 3px 3px 0;
}

.poc-card:hover {
  border-color: color-mix(in srgb, var(--poc-color) 40%, transparent);
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.poc-card:hover::after {
  transform: scaleY(1);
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
  justify-content: space-between;
  margin-bottom: 17px;
}

.poc-icon {
  background-color: color-mix(in srgb, var(--poc-color) 24%, var(--bg-card));
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--poc-color) 18%, var(--border));
  transition: transform 0.25s var(--ease-out-expo);
}

.poc-card:hover .poc-icon {
  transform: translateY(-2px);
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
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 4px 10px;
  border: 1px solid var(--border);
  border-radius: 999px;
}

.status-live {
  background-color: color-mix(in srgb, #2a9c71 12%, var(--bg-card));
  color: color-mix(in srgb, #168356 86%, var(--text-primary));
}

.status-dev {
  background-color: color-mix(in srgb, #db9a27 13%, var(--bg-card));
  color: color-mix(in srgb, #9c6612 90%, var(--text-primary));
}

.status-dot {
  width: 6px;
  height: 6px;
  flex: 0 0 auto;
  border-radius: 50%;
  background-color: currentColor;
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
  border: 1px solid var(--border);
  border-radius: 999px;
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
  transition: all 0.2s ease;
}

.poc-tags .tag:hover {
  color: var(--text-primary);
  background-color: var(--bg-card-hover);
  border-color: color-mix(in srgb, var(--poc-color) 30%, var(--border));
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
