<template>
  <div class="gallery-page">
    <section class="creations-hero">
      <div class="container">
        <router-link to="/" class="back-link"> ← Back </router-link>
        <h1 class="creations-title">Project Gallery</h1>
        <p class="creations-subtitle">Explore all 30+ projects with detailed image galleries</p>
      </div>
    </section>

    <section class="gallery-section">
      <div class="container">
        <TransitionGroup
          name="gallery-grid"
          tag="div"
          class="gallery-grid"
          role="list"
          aria-label="All gallery projects"
        >
          <button
            v-for="project in galleryProjects"
            :key="project.id"
            v-tilt="6"
            class="gallery-item"
            role="listitem"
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
        </TransitionGroup>
      </div>
    </section>

    <ProjectLightbox ref="lightbox" :projects="galleryProjects" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { galleryProjects } from '@/data/gallery.js'
import { handleImageError, thumbSrc } from '@/utils/galleryImages.js'
import ProjectLightbox from '@/components/gallery/ProjectLightbox.vue'
import { Images as LucideImages } from 'lucide-vue-next'

const lightbox = ref(/** @type {InstanceType<typeof ProjectLightbox> | null} */ (null))
</script>

<style scoped>
.gallery-page {
  min-height: 100vh;
  padding-top: 70px;
  background-color: transparent;
}

.creations-hero {
  padding: 50px 0 60px;
  background-color: var(--bg-secondary);
}

.back-link {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 24px;
  display: inline-block;
  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.back-link:hover {
  color: var(--accent);
  transform: translateX(-4px);
}

.creations-title {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 12px;
  color: var(--text-primary);
}

.creations-subtitle {
  font-size: 0.95rem;
  color: var(--text-muted);
  margin-bottom: 0;
}

.gallery-section {
  background-color: transparent;
  padding: 72px 0 88px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 40px 24px;
}

.gallery-item {
  display: block;
  width: 100%;
  padding: 0;
  background: none;
  border: none;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  color: inherit;
}

.image-wrapper {
  position: relative;
  display: block;
  aspect-ratio: 16 / 9;
  border-radius: var(--card-radius);
  overflow: hidden;
  border: var(--card-border);
  box-shadow: var(--card-shadow);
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
  font-size: 11px;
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
  color: var(--accent);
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
  margin-top: 10px;
}

.tech-tag {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--bg-card);
  border: 1.5px solid var(--ink);
  padding: 3px 9px;
  border-radius: 4px;
}

.gallery-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: var(--card-radius);
}

.gallery-grid-enter-active,
.gallery-grid-leave-active {
  transition:
    opacity 0.35s ease,
    transform 0.35s var(--ease-spring);
}

.gallery-grid-enter-from {
  opacity: 0;
  transform: translateY(14px) scale(0.98);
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
