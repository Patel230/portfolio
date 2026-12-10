<template>
  <section id="projects" class="section projects" aria-labelledby="projects-heading">
    <div class="container">
      <div class="projects-head fade-in-up" data-reveal>
        <div>
          <p class="section-label section-label--orange">
            <LucideAsterisk :size="14" aria-hidden="true" />
            Featured work
          </p>
          <h2 id="projects-heading" class="section-title">
            Things I <span class="text-blue">built.</span>
          </h2>
        </div>
        <div class="projects-head-right">
          <p class="projects-sub">Open source. Copy the code.</p>
          <router-link to="/creations" class="projects-more-link">
            All 30+ creations
            <LucideArrowRight :size="18" aria-hidden="true" />
          </router-link>
        </div>
      </div>

      <ul class="project-rows" :aria-label="`${featuredProjects.length} featured projects`">
        <li
          v-for="(project, index) in featuredProjects"
          :key="project.title"
          data-reveal
          class="fade-in-up"
        >
          <component
            :is="project.link ? 'a' : 'article'"
            v-tilt="4"
            class="project-row"
            :style="{ '--project-color': project.color }"
            :href="project.link || undefined"
            :target="project.link ? '_blank' : undefined"
            :rel="project.link ? 'noopener noreferrer' : undefined"
            :aria-label="project.link ? `View ${project.title}` : undefined"
          >
            <span
              class="row-thumb"
              aria-hidden="true"
              :style="project.thumb ? undefined : { backgroundColor: project.color }"
            >
              <img
                v-for="(src, i) in rowImages(project)"
                :key="src"
                :src="src"
                alt=""
                width="112"
                height="76"
                loading="lazy"
                decoding="async"
                class="row-thumb-img"
                :class="{ 'is-active': i === activeFor(project, index) }"
                @error="handleImageError"
              />
              <Icon v-if="!project.thumb" :name="project.icon" :size="40" />
            </span>
            <span class="row-main">
              <span class="row-title">
                <LucideAsterisk
                  v-if="project.featured"
                  class="row-star"
                  :size="18"
                  aria-hidden="true"
                />
                {{ project.title }}
                <small v-if="project.release" class="row-version">{{ project.release }}</small>
              </span>
              <span class="row-desc">{{ project.description }}</span>
            </span>
            <span class="row-meta">
              <span v-if="project.stars" class="row-stars">
                <Icon name="github" :size="14" aria-hidden="true" />
                {{ project.stars }} stars
              </span>
              <span
                class="row-pill"
                :style="{ backgroundColor: pillBg(index), color: pillFg(index) }"
              >
                {{ project.tech[0] }}
              </span>
            </span>
            <LucideArrowRight v-if="project.link" class="row-arrow" :size="22" aria-hidden="true" />
          </component>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { projects } from '@/data/projects.js'
import { Icon } from '@/components'
import { handleImageError, thumbSrc } from '@/utils/galleryImages.js'
import { prefersReducedMotion } from '@/utils/motion.js'
import { Asterisk as LucideAsterisk, ArrowRight as LucideArrowRight } from 'lucide-vue-next'

const featuredProjects = [...projects].sort(
  (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false)
)

// Rows with a gallery rotate through their first 3 screenshots every 10s
// (staggered by row); icon-only rows stay static. Paused for reduced
// motion and hidden tabs.
const galleryMap = ref(/** @type {Record<string, string[]>} */ ({}))
const tick = ref(0)
let rowTimer = null

function rowImages(project) {
  const fromGallery = project.galleryId ? galleryMap.value[project.galleryId] : null
  if (fromGallery?.length) return fromGallery
  return project.thumb ? [project.thumb] : []
}

function activeFor(project, index) {
  const len = rowImages(project).length
  return len ? (tick.value + index) % len : 0
}

onMounted(async () => {
  try {
    const { galleryProjects } = await import('@/data/gallery.js')
    /** @type {Record<string, string[]>} */
    const map = {}
    for (const p of galleryProjects) {
      map[p.id] = p.images.slice(0, 3).map(im => thumbSrc(im.src))
    }
    galleryMap.value = map
  } catch {
    /* gallery chunk unavailable — rows fall back to single thumbs */
  }
  if (!prefersReducedMotion()) {
    rowTimer = setInterval(() => {
      if (!document.hidden) tick.value++
    }, 10000)
  }
})

onUnmounted(() => {
  if (rowTimer) clearInterval(rowTimer)
})

const PILLS = [
  { bg: '#f9a8d4', fg: '#11182a' },
  { bg: '#c4b5fd', fg: '#11182a' },
  { bg: '#67e8f9', fg: '#11182a' },
  { bg: '#fdd70d', fg: '#11182a' },
  { bg: '#b45309', fg: '#ffffff' },
  { bg: '#93c5fd', fg: '#11182a' }
]
const pillBg = index => PILLS[index % PILLS.length].bg
const pillFg = index => PILLS[index % PILLS.length].fg
</script>

<style scoped>
.projects {
  background-color: transparent;
}

.projects-head {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}

.projects .section-title {
  margin-bottom: 0;
}

.projects-head-right {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.projects-sub {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-secondary);
}

.projects-more-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 700;
  color: var(--accent);
}

.projects-more-link svg {
  transition: transform 0.2s var(--ease-spring);
}

.projects-more-link:hover {
  color: var(--accent-hover);
}

.projects-more-link:hover svg {
  transform: translateX(4px);
}

@media (min-width: 640px) {
  .projects-head {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 32px;
  }

  .projects-head-right {
    align-items: flex-end;
    text-align: right;
    padding-bottom: 6px;
  }
}

.project-rows {
  list-style: none;
  border-bottom: 1px solid var(--border);
}

.project-row {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) auto;
  grid-template-areas: 'preview details action';
  align-items: center;
  column-gap: 16px;
  padding: 20px 12px;
  background-color: color-mix(in srgb, var(--project-color) 9%, var(--bg-card));
  box-shadow: inset 4px 0 var(--project-color);
  border-top: 1px solid var(--border);
  color: inherit;
}

a.project-row:hover {
  color: inherit;
}

.row-thumb {
  grid-area: preview;
  position: relative;
  width: 64px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--ink);
  border-radius: 4px;
  overflow: hidden;
  color: #ffffff;
  transform: rotate(-3deg);
  box-shadow: 4px 4px 0 var(--shadow-hard);
  transition: transform 0.2s var(--ease-spring);
}

.project-rows li:nth-child(even) .row-thumb {
  transform: rotate(2deg);
}

.project-row:hover .row-thumb {
  transform: rotate(0deg);
}

.row-thumb-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transition: opacity 0.7s ease;
}

.row-thumb-img.is-active {
  opacity: 1;
}

.row-main {
  grid-area: details;
  min-width: 0;
}

.row-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-family: var(--font-display);
  font-size: 21px;
  line-height: 1.2;
  font-weight: 700;
  color: var(--text-primary);
  transition: color 0.15s ease-out;
}

.row-version {
  color: var(--text-secondary);
  font: 600 0.68em var(--font-mono);
}

.project-row:hover .row-title {
  color: var(--accent);
}

.row-star {
  color: var(--accent);
  flex: 0 0 auto;
}

.row-desc {
  display: block;
  margin-top: 5px;
  font-size: 15px;
  line-height: 22px;
  font-weight: 500;
  color: var(--text-secondary);
}

.row-meta {
  grid-area: metadata;
  display: none;
}

.row-arrow {
  grid-area: action;
  color: var(--accent);
  transition: transform 0.2s var(--ease-spring);
}

.project-row:hover .row-arrow {
  transform: translateX(4px);
}

@media (min-width: 640px) {
  .project-row {
    grid-template-columns: 112px minmax(0, 1fr) auto;
    grid-template-areas:
      'preview details action'
      'preview metadata action';
    column-gap: 24px;
    row-gap: 10px;
    padding: 24px 16px;
  }

  .row-thumb {
    width: 112px;
    height: 76px;
  }

  .row-title {
    font-size: 26px;
  }

  .row-desc {
    font-size: 16px;
    line-height: 24px;
  }

  .row-meta {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 12px;
  }
}

@media (min-width: 1024px) {
  .project-row {
    grid-template-columns: 112px minmax(0, 1fr) max-content auto;
    grid-template-areas: 'preview details metadata action';
  }

  .row-meta {
    justify-content: flex-end;
  }
}

.row-stars {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
  white-space: nowrap;
}

.row-pill {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 6px 10px;
  border-radius: 2px;
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .row-thumb,
  .row-arrow,
  .projects-more-link svg {
    transition: none;
  }

  .project-row:hover .row-arrow,
  .projects-more-link:hover svg {
    transform: none;
  }
}
</style>
