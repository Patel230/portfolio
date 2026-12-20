<template>
  <section id="gallery" class="gallery-section" aria-labelledby="gallery-heading">
    <div class="container">
      <div class="gallery-head fade-in-up" data-reveal>
        <div>
          <p class="section-label">Gallery</p>
          <h2 id="gallery-heading" class="section-title">
            Latest <span class="text-blue">builds.</span>
          </h2>
        </div>
        <router-link to="/gallery" class="gallery-more-link">
          Full gallery
          <LucideArrowRight :size="18" aria-hidden="true" />
        </router-link>
      </div>

      <TransitionGroup
        name="gallery-grid"
        tag="ul"
        class="gallery-grid"
        role="list"
        :aria-label="`${featuredProjects.length} gallery projects`"
      >
        <li v-for="project in featuredProjects" :key="project.id" class="fade-in-up" data-reveal>
          <button
            class="gallery-item depth-card"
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
            </span>
            <span class="gallery-name"
              >{{ project.name }}
              <span class="image-count" aria-hidden="true">
                <Images :size="15" />{{ project.images.length }}
              </span>
            </span>
          </button>
        </li>
      </TransitionGroup>

      <ProjectLightbox ref="lightbox" :projects="featuredProjects" />
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { handleImageError, thumbSrc } from '@/utils/galleryImages.js'
import ProjectLightbox from '@/components/gallery/ProjectLightbox.vue'
import { ArrowRight as LucideArrowRight, Images } from 'lucide-vue-next'

// Home shows only the first 9 gallery projects. Load the full dataset
// lazily so its 38 projects / 428 captions don't bloat the initial Home
// bundle; Rollup emits it as a separate chunk shared with /gallery.
const featuredProjects = ref(/** @type {any[]} */ ([]))

onMounted(async () => {
  const { galleryProjects } = await import('@/data/gallery.js')
  featuredProjects.value = galleryProjects.slice(0, 9)
})

const lightbox = ref(/** @type {InstanceType<typeof ProjectLightbox> | null} */ (null))
</script>

<style scoped>
.gallery-section {
  padding: 88px 0 96px;
  background-color: transparent;
}

.gallery-head {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
}

.gallery-section .section-title {
  margin-bottom: 0;
}

.gallery-more-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 700;
  color: var(--accent);
  padding-bottom: 6px;
}

.gallery-more-link svg {
  transition: transform 0.2s var(--ease-spring);
}

.gallery-more-link:hover {
  color: var(--accent-hover);
}

.gallery-more-link:hover svg {
  transform: translateX(4px);
}

@media (min-width: 640px) {
  .gallery-head {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 32px;
  }
}

.gallery-grid {
  display: grid;
  list-style: none;
  grid-template-columns: 1fr;
  gap: 36px 24px;
}

@media (min-width: 640px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .gallery-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.gallery-item {
  display: block;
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
  transition: transform 0.5s var(--ease-out-expo);
}

.gallery-item:hover .gallery-image {
  transform: scale(1.04);
}

.gallery-name {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 4px 0;
  font-size: 17px;
  line-height: 24px;
  font-weight: 600;
  color: var(--text-primary);
  transition: color 0.15s ease-out;
}

.image-count {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--text-secondary);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.gallery-item:is(:hover, :focus-visible) .gallery-name {
  color: var(--accent-hover);
}

.gallery-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: var(--card-radius);
}

.gallery-grid-enter-active,
.gallery-grid-leave-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s var(--ease-spring);
}

.gallery-grid-enter-from {
  opacity: 0;
  transform: translateY(16px) scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .gallery-image,
  .gallery-more-link svg {
    transition: none;
  }

  .gallery-item:hover .gallery-image {
    transform: none;
  }
}
</style>
