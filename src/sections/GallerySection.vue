<template>
  <section id="gallery" class="gallery-section" aria-labelledby="gallery-heading">
    <div class="container">
      <div class="gallery-head fade-in-up" data-reveal>
        <div>
          <p class="section-label"><Images :size="15" aria-hidden="true" /> Screenshots</p>
          <h2 id="gallery-heading" class="section-title">
            Project <span class="text-blue">gallery.</span>
          </h2>
        </div>
        <router-link to="/gallery" class="gallery-more-link">
          Full gallery
          <ArrowRight :size="18" aria-hidden="true" />
        </router-link>
      </div>

      <template v-if="active">
        <div class="gallery-toolbar">
          <div class="filters" role="group" aria-label="Gallery technology">
            <button
              v-for="tech in filters"
              :key="tech"
              type="button"
              :aria-pressed="technology === tech"
              @click="chooseFilter(tech)"
            >
              {{ tech || 'All' }}
            </button>
          </div>
          <div class="controls">
            <button aria-label="Previous project" :disabled="matches.length < 2" @click="step(-1)">
              <ChevronLeft :size="19" />
            </button>
            <span role="status" aria-atomic="true">
              <span class="sr-only">{{ active.name }} project </span>{{ position + 1 }} /
              {{ matches.length }}
            </span>
            <button aria-label="Next project" :disabled="matches.length < 2" @click="step(1)">
              <ChevronRight :size="19" />
            </button>
          </div>
        </div>

        <div class="showcase" :style="{ '--project-color': active.color }">
          <button
            class="feature"
            type="button"
            :aria-label="`Open ${active.name} gallery (${active.images.length} images)`"
            @click="lightbox?.open(active, $event.currentTarget)"
          >
            <span class="cover">
              <img
                :key="active.id"
                :src="active.thumbnail"
                :srcset="carouselSrcset(active.thumbnail)"
                sizes="(min-width: 1200px) 740px, (min-width: 800px) 62vw, 96vw"
                alt=""
                loading="lazy"
                decoding="async"
                @error="handleImageError"
              />
              <span class="expand"><Maximize2 :size="18" aria-hidden="true" /></span>
            </span>
            <span class="caption">
              <strong>{{ active.name }}</strong>
              <span class="count"
                ><Images :size="15" /> {{ active.images.length }}
                {{ active.images.length === 1 ? 'image' : 'images' }}</span
              >
              <span class="description">{{ active.description }}</span>
            </span>
          </button>

          <div class="choices" role="group" aria-label="Choose project preview">
            <button
              v-for="project in choices"
              :key="project.id"
              type="button"
              :aria-label="'Preview ' + project.name"
              :aria-pressed="project === active"
              @click="position = matches.indexOf(project)"
            >
              <img
                :src="thumbSrc(project.thumbnail)"
                alt=""
                loading="lazy"
                decoding="async"
                @error="handleImageError"
              />
              <span>
                <strong>{{ project.name }}</strong>
                <small>{{ project.tech.slice(0, 2).join(' · ') }}</small>
              </span>
            </button>
          </div>
        </div>
        <ProjectLightbox ref="lightbox" :projects="matches" />
      </template>
    </div>
  </section>
</template>

<script>
import { shallowRef } from 'vue'

// Kept between visits. The section then opens at its full height, so going Back to the
// homepage finds everything below it where the visitor left it.
const gallery = shallowRef(/** @type {typeof import('@/data/gallery.js').galleryProjects} */ ([]))
</script>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { carouselSrcset, handleImageError, thumbSrc } from '@/utils/galleryImages.js'
import { filterProjects, technologyLabel } from '@/utils/projectSearch.js'
import ProjectLightbox from '@/components/gallery/ProjectLightbox.vue'
import { ArrowRight, Images, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-vue-next'

const lightbox = ref(/** @type {InstanceType<typeof ProjectLightbox> | null} */ (null))
const technology = ref('')
const position = ref(0)
const filters = computed(() => {
  const tags = new Set(gallery.value.flatMap(project => project.tech.map(technologyLabel)))
  return ['', ...['React', 'Next.js', 'Vue.js', 'Go', 'AI'].filter(tag => tags.has(tag))]
})
const matches = computed(() => filterProjects(gallery.value, '', technology.value))
const active = computed(() => matches.value[position.value])
const choices = computed(() => {
  const size = 4
  const start = Math.min(
    Math.floor(position.value / size) * size,
    Math.max(0, matches.value.length - size)
  )
  return matches.value.slice(start, start + size)
})

function chooseFilter(tech) {
  if (technology.value === tech) return
  technology.value = tech
  position.value = 0
}

function step(delta) {
  const total = matches.value.length
  position.value = (position.value + delta + total) % total
}

onMounted(async () => {
  const { galleryProjects } = await import('@/data/gallery.js')
  gallery.value = galleryProjects
})
</script>

<style scoped>
.gallery-section {
  padding: clamp(52px, 7vw, 92px) 0;
}
.gallery-head,
.gallery-toolbar,
.controls,
.filters,
.caption,
.count,
.gallery-more-link {
  display: flex;
  align-items: center;
  gap: 8px;
}
.gallery-head,
.gallery-toolbar {
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 22px;
}
.gallery-head {
  align-items: flex-end;
}
.section-title {
  margin-bottom: 0;
}
.gallery-more-link {
  font-weight: 700;
  min-height: 44px;
  color: var(--accent-hover);
}
.gallery-more-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.filters {
  flex-wrap: wrap;
  gap: 6px;
}
button {
  font: inherit;
  color: var(--text-primary);
  background: var(--bg-card);
  border: var(--card-border);
  border-radius: 14px;
}
button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
.filters button,
.controls button {
  display: grid;
  place-items: center;
  min-height: 44px;
  min-width: 44px;
}
.filters button {
  padding: 0 16px;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 600;
}
.filters button[aria-pressed='true'] {
  background: var(--accent-fill);
  border-color: transparent;
  color: white;
}
.controls {
  font: 600 0.84rem var(--font-mono);
  color: var(--text-secondary);
  gap: 12px;
}
.controls [role='status'] {
  min-width: 7ch;
  text-align: center;
}
.showcase {
  display: grid;
  grid-template-columns: minmax(0, 1.88fr) minmax(0, 1fr);
  gap: 20px;
}
.feature {
  padding: 10px;
  text-align: left;
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-sm);
  background: linear-gradient(
    140deg,
    color-mix(in srgb, var(--project-color) 13%, var(--bg-card)),
    var(--bg-card) 70%
  );
}
.cover {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border: var(--card-border);
  border-radius: calc(var(--card-radius) - 7px);
  background: var(--bg-tertiary);
}
.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}
.expand {
  position: absolute;
  inset: 12px 12px auto auto;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  background: #11182add;
  color: white;
  border: 1px solid #ffffff33;
  border-radius: 12px;
}
.caption {
  flex-wrap: wrap;
  padding: 18px 12px 10px;
  gap: 5px 12px;
}
.caption strong {
  font: 700 clamp(1.18rem, 2vw, 1.5rem) var(--font-display);
  letter-spacing: -0.025em;
}
.count {
  margin-left: auto;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--accent-hover);
}
.description {
  width: 100%;
  color: var(--text-secondary);
  font-size: 0.94rem;
  line-height: 1.5;
}
.choices {
  display: grid;
  grid-auto-rows: 1fr;
  gap: 12px;
}
.choices button {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  text-align: left;
  min-width: 0;
  box-shadow: var(--shadow-sm);
}
.choices img {
  width: 36%;
  aspect-ratio: 1.6;
  object-fit: cover;
  object-position: top;
  border-radius: 8px;
  border: var(--card-border);
}
.choices span {
  min-width: 0;
}
.choices strong,
.choices small {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.choices small {
  color: var(--text-secondary);
  margin-top: 4px;
}
.choices [aria-pressed='true'] {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent);
  background: color-mix(in srgb, var(--accent) 9%, var(--bg-card));
}
button:hover {
  border-color: var(--accent);
}
@media (prefers-reduced-motion: no-preference) {
  .cover img {
    animation: preview-in 280ms var(--ease-out-expo);
  }
  button {
    transition:
      border-color 180ms,
      background-color 180ms;
  }
  .expand {
    transition: transform 180ms;
  }
  .feature:hover .expand {
    transform: scale(1.1);
  }
}
@keyframes preview-in {
  from {
    opacity: 0.4;
    transform: scale(1.035);
  }
}
@media (max-width: 799px) {
  .showcase {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  .choices {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  .choices button {
    padding: 4px;
    min-height: 48px;
    border-radius: 10px;
  }
  .choices img {
    width: 100%;
    border-radius: 6px;
  }
  .choices span {
    display: none;
  }
  .filters button {
    padding-inline: 11px;
    font-size: 0.82rem;
  }
  .caption {
    padding: 12px 4px 6px;
  }
}
@media (max-width: 620px) {
  .gallery-toolbar {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
    margin-bottom: 12px;
  }
  .filters {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
  .controls {
    justify-self: center;
  }
}
</style>
