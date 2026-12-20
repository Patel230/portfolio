<template>
  <section id="projects" class="section projects" aria-labelledby="projects-heading">
    <div class="container">
      <div class="projects-head fade-in-up" data-reveal>
        <div>
          <p class="section-label section-label--orange">
            <LucideAsterisk :size="14" aria-hidden="true" />
            Selected projects
          </p>
          <h2 id="projects-heading" class="section-title">
            Behind the <span class="text-blue">builds.</span>
          </h2>
        </div>
        <div class="projects-head-right">
          <router-link to="/creations" class="projects-more-link">
            All 30+ creations
            <LucideArrowRight :size="18" aria-hidden="true" />
          </router-link>
        </div>
      </div>

      <ul class="project-rows" :aria-label="`${featuredProjects.length} featured projects`">
        <li v-for="project in featuredProjects" :key="project.title" data-reveal class="fade-in-up">
          <article class="project-row" :style="{ '--project-color': project.color }">
            <div class="row-thumb">
              <img
                :src="project.thumb"
                alt=""
                width="640"
                height="400"
                loading="lazy"
                decoding="async"
                class="row-thumb-img"
                @error="handleImageError"
              />
            </div>
            <div class="row-main">
              <div class="stack">
                <span v-for="tag in project.tech.slice(0, 2)" :key="tag">{{ tag }}</span>
              </div>
              <h3 class="row-title">
                <a :href="project.link || undefined" target="_blank" rel="noopener noreferrer">{{
                  project.title
                }}</a>
                <small v-if="project.release">{{ project.release }}</small>
              </h3>
              <p class="row-desc">{{ project.description }}</p>
            </div>
            <div class="row-meta">
              <router-link
                v-if="project.study"
                :to="{ path: '/lab', query: { view: 'cases', project: project.study.id } }"
                :aria-label="'Read ' + project.title + ' case study'"
              >
                <BookOpen :size="16" aria-hidden="true" />Case study
              </router-link>
              <button
                v-else-if="project.galleryId && galleries.has(project.galleryId)"
                type="button"
                :aria-label="'View ' + project.title + ' screenshots'"
                @click="lightbox?.open(galleries.get(project.galleryId), $event.currentTarget)"
              >
                <Images :size="16" aria-hidden="true" />Screenshots
              </button>
              <a
                :href="project.link || undefined"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="'Open ' + project.title + (project.isRepo ? ' on GitHub' : ' website')"
              >
                {{ project.isRepo ? 'GitHub' : 'Visit site' }}
                <ArrowUpRight :size="16" aria-hidden="true" />
              </a>
            </div>
          </article>
        </li>
      </ul>
      <ProjectLightbox ref="lightbox" :projects="[...galleries.values()]" />
      <BuildUpdates />
    </div>
  </section>
</template>

<script setup>
import BuildUpdates from '@/components/BuildUpdates.vue'
import { projects } from '@/data/projects.js'
import { onMounted, shallowRef, ref } from 'vue'
import { studies } from '@/data/lab.js'
import ProjectLightbox from '@/components/gallery/ProjectLightbox.vue'
import { handleImageError } from '@/utils/galleryImages.js'
import {
  Asterisk as LucideAsterisk,
  ArrowRight as LucideArrowRight,
  ArrowUpRight,
  BookOpen,
  Images
} from 'lucide-vue-next'

const featuredProjects = projects
  .filter(project => project.featured)
  .map(project => ({
    ...project,
    study: studies.find(s => s.title === project.title),
    isRepo: project.link?.startsWith('https://github.com/')
  }))
  .sort((a, b) => Number(!!b.study) - Number(!!a.study))
const lightbox = ref(/** @type {InstanceType<typeof ProjectLightbox>|null} */ (null))
const galleries = shallowRef(new Map())
onMounted(async () => {
  const { galleryProjects } = await import('@/data/gallery.js')
  galleries.value = new Map(
    galleryProjects
      .filter(g => featuredProjects.some(p => !p.study && p.galleryId === g.id))
      .map(g => [g.id, g])
  )
})
</script>

<style scoped>
.projects {
  background-color: transparent;
}

.projects-head {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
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

.project-row:is(:hover, :focus-within) {
  border-color: color-mix(in srgb, var(--project-color) 52%, var(--border));
  box-shadow: var(--shadow-md);
}
.row-thumb {
  position: relative;
  aspect-ratio: 1.84;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 85% 115%, var(--project-color), transparent 70%),
    linear-gradient(
      135deg,
      color-mix(in srgb, var(--project-color) 22%, white),
      color-mix(in srgb, var(--project-color) 66%, white)
    );
}
[data-theme='dark'] .row-thumb {
  background:
    radial-gradient(ellipse at 80% 110%, var(--project-color), transparent 75%),
    linear-gradient(
      135deg,
      color-mix(in srgb, var(--project-color) 30%, #262044),
      color-mix(in srgb, var(--project-color) 67%, #252243)
    );
}
.row-thumb-img {
  position: absolute;
  top: 13%;
  left: 6%;
  width: 88%;
  height: auto;
  aspect-ratio: 1.6;
  object-fit: cover;
  object-position: top;
  border: 1px solid #ffffff50;
  border-radius: 12px 12px 0 0;
  box-shadow: 0 12px 30px #14113557;
}
.row-main {
  flex: 1;
  padding: 20px;
}
.stack,
.row-title,
.row-meta,
.row-meta a,
.row-meta button {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}
.stack span {
  font-size: 0.74rem;
  font-weight: 650;
  padding: 4px 8px;
  color: color-mix(in srgb, var(--project-color) 42%, var(--text-primary));
  background: color-mix(in srgb, var(--project-color) 10%, var(--bg-secondary));
  border-radius: 7px;
}
.row-title {
  font-size: 1.45rem;
  letter-spacing: -0.035em;
  margin: 12px 0 8px;
  line-height: 1.25;
  gap: 10px;
}
.row-title a {
  color: var(--text-primary);
}
.row-title a::after {
  content: '';
  position: absolute;
  inset: 0;
}
.row-title small {
  font: 500 0.75rem var(--font-mono);
  color: var(--text-muted);
  letter-spacing: 0;
}
.row-desc {
  font-size: 0.96rem;
  line-height: 1.55;
  color: var(--text-secondary);
  text-wrap: pretty;
}
.row-meta {
  justify-content: space-between;
  border-top: var(--card-border);
  margin: 0 20px;
  padding-block: 6px;
  position: relative;
}
.row-meta a,
.row-meta button {
  font-size: 0.89rem;
  font-weight: 700;
  color: var(--accent-hover);
  min-height: 44px;
  background: none;
}
.row-meta a:last-child {
  color: var(--text-secondary);
  margin-left: auto;
}
.row-meta :is(a, button):hover,
.row-title a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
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
    gap: 24px;
  }
}
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .row-thumb-img {
    transition: transform 0.45s var(--ease-out-expo);
  }
  .project-row:hover {
    transform: translateY(-4px);
  }
  .project-row:hover .row-thumb-img {
    transform: translateY(-4px) scale(1.025);
  }
}
</style>
