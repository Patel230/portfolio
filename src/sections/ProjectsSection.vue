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
          <p class="projects-sub">A selection of products and open-source work.</p>
          <router-link to="/creations" class="projects-more-link">
            All 30+ creations
            <LucideArrowRight :size="18" aria-hidden="true" />
          </router-link>
        </div>
      </div>

      <ul class="project-rows" :aria-label="`${featuredProjects.length} featured projects`">
        <li v-for="project in featuredProjects" :key="project.title" data-reveal class="fade-in-up">
          <component
            :is="project.link ? 'a' : 'article'"
            class="project-row"
            :style="{ '--project-color': project.color }"
            :href="project.link || undefined"
            :target="project.link ? '_blank' : undefined"
            :rel="project.link ? 'noopener noreferrer' : undefined"
            :aria-label="project.link ? `View ${project.title}` : undefined"
          >
            <span class="row-thumb" aria-hidden="true" :style="{ '--thumb-color': project.color }">
              <img
                v-if="project.thumb"
                :src="project.thumb"
                alt=""
                width="112"
                height="76"
                loading="lazy"
                decoding="async"
                class="row-thumb-img is-active"
                @error="handleImageError"
              />
              <Icon v-if="!project.thumb" :name="project.icon" :size="40" />
            </span>
            <span class="row-main">
              <span class="row-title">
                {{ project.title }}
                <small v-if="project.release" class="row-version">{{ project.release }}</small>
              </span>
              <span class="row-desc">{{ project.description }}</span>
            </span>
            <span class="row-meta">
              <span v-if="project.stars" class="row-stars">
                <Icon name="github" :size="14" aria-hidden="true" />
                {{ project.stars }} {{ project.stars === 1 ? 'star' : 'stars' }}
              </span>
              <span class="row-pill" :style="{ '--tag-color': project.color }">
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
import { projects } from '@/data/projects.js'
import { Icon } from '@/components'
import { handleImageError } from '@/utils/galleryImages.js'
import { Asterisk as LucideAsterisk, ArrowRight as LucideArrowRight } from 'lucide-vue-next'

const featuredProjects = projects.filter(project => project.featured).slice(0, 6)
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
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
}

.project-row {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-height: 100%;
  padding: 0;
  overflow: hidden;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-sm);
  color: inherit;
  transition:
    transform 0.2s var(--ease-spring),
    box-shadow 0.2s var(--ease-spring),
    border-color 0.2s ease;
}

a.project-row:hover {
  color: inherit;
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--project-color) 35%, var(--border));
  box-shadow: var(--shadow-md);
}

.project-row:focus-visible {
  outline: 2px solid var(--project-color);
  outline-offset: 3px;
}

.row-thumb {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid var(--border);
  border-radius: 0;
  overflow: hidden;
  color: #ffffff;
  background-color: color-mix(in srgb, var(--thumb-color) 24%, var(--bg-tertiary));
  isolation: isolate;
}

.row-thumb::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    0deg,
    color-mix(in srgb, var(--thumb-color) 12%, transparent),
    transparent 68%
  );
  pointer-events: none;
}

.row-thumb > .icon {
  position: relative;
  z-index: 2;
  filter: drop-shadow(0 5px 10px rgba(32, 32, 51, 0.15));
}

.row-thumb-img {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transition:
    opacity 0.4s ease,
    transform 0.45s var(--ease-spring);
}
a.project-row:hover .row-thumb-img {
  transform: scale(1.04);
}

.row-thumb-img.is-active {
  opacity: 1;
}

.row-main {
  min-width: 0;
  flex: 1;
  padding: 20px 20px 10px;
}

.row-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-family: var(--font-display);
  font-size: 20px;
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

.row-desc {
  display: block;
  margin-top: 5px;
  font-size: 15px;
  line-height: 1.55;
  font-weight: 500;
  color: var(--text-secondary);
}

.row-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: auto 20px 0;
  padding: 12px 36px 18px 0;
  border-top: 1px solid var(--border);
}

.row-arrow {
  position: absolute;
  right: 20px;
  bottom: 18px;
  color: var(--text-muted);
  transition: transform 0.2s var(--ease-spring);
}

.project-row:hover .row-arrow {
  color: var(--project-color);
  transform: translateX(4px);
}

@media (min-width: 640px) {
  .project-rows {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
}

@media (min-width: 1024px) {
  .project-rows {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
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
  letter-spacing: 0.01em;
  padding: 5px 9px;
  color: color-mix(in srgb, var(--tag-color) 78%, var(--text-primary));
  background: color-mix(in srgb, var(--tag-color) 9%, var(--bg-secondary));
  border: 1px solid color-mix(in srgb, var(--tag-color) 16%, var(--border));
  border-radius: 8px;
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
