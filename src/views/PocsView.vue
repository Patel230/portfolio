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
          v-model:technology="technology"
          :technologies="technologies"
          :has-status="activeFilter !== 'all'"
          label="Search creations"
          results-id="creations-results"
          :count="filteredPocs.length"
          @reset="reset"
        />
        <!-- Toggle-button group, not ARIA tabs: no tabpanel/arrow-key semantics needed -->
        <div class="filter-tabs" role="group" aria-label="Filter projects by status">
          <button
            :aria-pressed="activeFilter === 'all'"
            :class="['filter-btn', { active: activeFilter === 'all' }]"
            @click="activeFilter = 'all'"
          >
            All <span class="filter-count">{{ matches.length }}</span>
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
          No projects match. Try a different search, technology, or status.
        </p>
        <div id="creations-results" class="pocs-grid" role="list" aria-label="Creations">
          <article
            v-for="poc in filteredPocs"
            :key="poc.name"
            class="poc-card depth-card"
            role="listitem"
            :style="{ '--poc-color': poc.color }"
          >
            <button
              v-if="poc.gallery"
              type="button"
              class="preview"
              :aria-label="`Open ${poc.name} gallery (${poc.gallery.images.length} images)`"
              @click="lightbox?.open(poc.gallery, $event.currentTarget)"
            >
              <img
                :src="poc.cover"
                alt=""
                loading="lazy"
                decoding="async"
                @error="handleImageError"
              />
              <span><Images :size="14" aria-hidden="true" /> {{ poc.gallery.images.length }}</span>
            </button>
            <div v-else-if="poc.cover" class="preview">
              <img
                :src="poc.cover"
                alt=""
                loading="lazy"
                decoding="async"
                @error="handleImageError"
              />
            </div>
            <div class="poc-header">
              <div class="poc-icon" aria-hidden="true">
                <Icon :name="poc.icon" :size="20" />
              </div>
              <h2 class="poc-name">{{ poc.name }}</h2>
            </div>
            <p class="poc-description">
              {{ poc.description }}
            </p>
            <div class="poc-tags">
              <span v-for="tech in poc.tech" :key="tech" class="tag">
                {{ tech }}
              </span>
            </div>
            <div class="poc-actions">
              <span
                class="poc-status"
                :class="poc.status === 'Live' ? 'status-live' : 'status-dev'"
              >
                <span class="status-dot" aria-hidden="true" />
                {{ poc.status }}
              </span>
              <a
                v-if="poc.link"
                :href="poc.link"
                target="_blank"
                rel="noopener noreferrer"
                class="poc-link"
                :aria-label="`View project: ${poc.name}`"
              >
                Visit site <ArrowUpRight :size="16" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
    <ProjectLightbox ref="lightbox" :projects="galleryProjects" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { pocs } from '@/data/pocs.js'
import Icon from '@/components/Icon.vue'
import ProjectSearch from '@/components/ui/ProjectSearch.vue'
import { Images, ArrowUpRight } from 'lucide-vue-next'
import { projects } from '@/data/projects.js'
import { galleryProjects } from '@/data/gallery.js'
import { handleImageError, thumbSrc } from '@/utils/galleryImages.js'
import ProjectLightbox from '@/components/gallery/ProjectLightbox.vue'
import { useProjectFilters } from '@/composables/useProjectFilters.js'

const lightbox = ref(/** @type {InstanceType<typeof ProjectLightbox> | null} */ (null))
const creations = pocs.map(poc => {
  const gallery = galleryProjects.find(item => item.name === poc.name)
  const cover = gallery
    ? thumbSrc(gallery.thumbnail)
    : projects.find(item => item.title === poc.name)?.thumb
  return { ...poc, gallery, cover }
})
const {
  query,
  technology,
  technologies,
  matches,
  status: activeFilter,
  reset
} = useProjectFilters(creations)
const liveCount = computed(() => matches.value.filter(p => p.status === 'Live').length)
const devCount = computed(() => matches.value.filter(p => p.status === 'In Development').length)

const filteredPocs = computed(() => {
  const status = { live: 'Live', dev: 'In Development' }[activeFilter.value]
  return status ? matches.value.filter(project => project.status === status) : matches.value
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
  margin-bottom: 22px;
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
  font-size: 0.75rem;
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
  padding: 16px;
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

.preview {
  position: relative;
  display: block;
  width: calc(100% + 12px);
  margin: -6px -6px 16px;
  aspect-ratio: 16/9;
  border: var(--card-border);
  border-radius: calc(var(--card-radius) - 7px);
  overflow: hidden;
  background: var(--bg-tertiary);
}

.preview img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

.preview span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  position: absolute;
  top: 10px;
  right: 10px;
  background: #11182a;
  color: white;
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 0.75rem;
  font-weight: 600;
}

@media (prefers-reduced-motion: no-preference) {
  .preview img {
    transition: transform 0.35s var(--ease-out-expo);
  }
  button.preview:hover img {
    transform: scale(1.045);
  }
}

.poc-header,
.poc-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.poc-header {
  margin-bottom: 12px;
}

.poc-actions {
  justify-content: space-between;
  flex-wrap: wrap;
  border-top: 1px solid var(--border);
  padding-top: 8px;
  min-height: 53px;
}

.poc-icon {
  background-color: color-mix(in srgb, var(--poc-color) 24%, var(--bg-card));
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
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
  margin: 0;
}

.poc-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.75rem;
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

[data-theme='dark'] .status-live {
  color: color-mix(in srgb, #2a9c71 55%, white);
}

[data-theme='dark'] .status-dev {
  color: color-mix(in srgb, #db9a27 65%, white);
}

.status-dot {
  width: 6px;
  height: 6px;
  flex: 0 0 auto;
  border-radius: 50%;
  background-color: currentColor;
}

.poc-description {
  font-size: 0.9rem;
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
  min-height: 44px;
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
  .filter-tabs {
    gap: 6px;
  }
  .filter-btn {
    padding: 7px 9px;
    font-size: 0.78rem;
    gap: 4px;
  }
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
