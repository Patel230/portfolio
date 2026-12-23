<template>
  <div class="gallery-page">
    <section class="page-intro">
      <div class="container">
        <router-link to="/" class="page-home-link"
          ><span aria-hidden="true">←</span> Home</router-link
        >
        <h1 class="page-title">Project Gallery</h1>
        <p class="page-subtitle">Screenshots from {{ galleryProjects.length }} projects.</p>
      </div>
    </section>

    <section class="gallery-section">
      <div class="container">
        <ProjectSearch
          id="gallery-search"
          v-model="query"
          v-model:technology="technology"
          :technologies="technologies"
          label="Search the gallery"
          results-id="gallery-results"
          :count="filteredProjects.length"
          @reset="reset"
        />
        <p v-if="!filteredProjects.length" class="project-empty">
          No projects match your search. Try a different name or technology.
        </p>
        <ul id="gallery-results" class="gallery-grid" role="list" aria-label="Gallery projects">
          <li v-for="project in filteredProjects" :key="project.id">
            <button
              class="gallery-item depth-card"
              :data-project="project.id"
              :style="{ '--depth-accent': project.color }"
              :aria-label="`Open ${project.name} gallery (${project.images.length} images)`"
              @click="lightbox?.open(project, $event.currentTarget)"
            >
              <span class="image-wrapper">
                <img
                  :src="thumbSrc(project.thumbnail)"
                  :alt="`${project.name} project screenshot`"
                  loading="lazy"
                  decoding="async"
                  class="gallery-image"
                  @error="handleImageError"
                />
                <span class="image-count-badge">
                  <LucideImages :size="13" aria-hidden="true" />
                  {{ project.images.length }}
                </span>
              </span>
              <span class="gallery-name">{{ project.name }}</span>
              <span class="gallery-desc">{{ project.description }}</span>
              <span class="gallery-tech">
                <span v-for="tech in project.tech.slice(0, 3)" :key="tech" class="tech-tag">
                  {{ tech }}
                </span>
              </span>
            </button>
          </li>
        </ul>
      </div>
    </section>

    <ProjectLightbox
      ref="lightbox"
      :projects="galleryProjects"
      @change="updateSelection"
      @close="clearSelection"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { galleryProjects } from '@/data/gallery.js'
import { handleImageError, thumbSrc } from '@/utils/galleryImages.js'
import { useProjectFilters } from '@/composables/useProjectFilters.js'
import ProjectSearch from '@/components/ui/ProjectSearch.vue'
import ProjectLightbox from '@/components/gallery/ProjectLightbox.vue'
import { Images as LucideImages } from 'lucide-vue-next'

const {
  query,
  technology,
  technologies,
  matches: filteredProjects,
  reset
} = useProjectFilters(galleryProjects)
const lightbox = ref(/** @type {InstanceType<typeof ProjectLightbox> | null} */ (null))
const route = useRoute()
const router = useRouter()

// Also handle command palette navigation while this view is already mounted.
watch(
  [lightbox, () => route.query.project],
  () => {
    if (!lightbox.value || lightbox.value.isOpen) return
    const { project, image = '1' } = route.query
    const selected = filteredProjects.value.find(item => item.id === project)
    if (!selected || typeof image !== 'string' || !/^[1-9]\d*$/.test(image)) return
    const trigger = document.querySelector(`[data-project="${CSS.escape(selected.id)}"]`)
    lightbox.value?.open(selected, trigger, Number(image) - 1)
  },
  { flush: 'post' }
)

function updateSelection(project, image) {
  if (route.query.project === project && route.query.image === String(image)) return
  router.replace({ query: { ...route.query, project, image: String(image) } })
}

function clearSelection() {
  if (route.query.project !== undefined) {
    router.replace({ query: { ...route.query, project: undefined, image: undefined } })
  }
}
</script>

<style scoped>
.gallery-page {
  min-height: 100vh;
  background-color: transparent;
}

.gallery-section {
  background-color: transparent;
  padding: 40px 0 72px;
}

.gallery-grid {
  display: grid;
  list-style: none;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 24px;
}

.gallery-item {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  padding: 10px 10px 12px;
  background-color: color-mix(in srgb, var(--depth-accent) 5%, var(--bg-card));
  border: var(--card-border);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-sm);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  color: inherit;
}

.image-wrapper {
  width: 100%;
  position: relative;
  display: block;
  aspect-ratio: 16 / 9;
  border-radius: calc(var(--card-radius) - 6px);
  overflow: hidden;
  border: var(--card-border);
  background: var(--bg-tertiary);
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s var(--ease-spring);
}

.gallery-item:hover .gallery-image {
  transform: scale(1.04);
}

.image-count-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #11182a;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 4px;
}

.gallery-name {
  display: block;
  padding-top: 12px;
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
  color: var(--text-primary);
  transition: color 0.15s ease-out;
}

.gallery-item:hover .gallery-name {
  color: var(--accent-hover);
}

.gallery-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 4px;
  font-size: 15px;
  line-height: 22px;
  font-weight: 500;
  color: var(--text-secondary);
}

.gallery-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 12px;
}

.tech-tag {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 3px 9px;
  border-radius: 999px;
}

.gallery-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: var(--card-radius);
}

@media (prefers-reduced-motion: reduce) {
  .gallery-image {
    transition: none;
  }

  .gallery-item:hover .gallery-image {
    transform: none;
  }
}
</style>
