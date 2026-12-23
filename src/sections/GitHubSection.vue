<template>
  <section id="github" class="section github" aria-labelledby="github-heading">
    <div class="container">
      <span class="section-label fade-in-up text-cyan" data-reveal>GitHub</span>
      <h2 id="github-heading" class="section-title fade-in-up" data-reveal>
        Releases &amp; <span class="text-cyan">activity.</span>
      </h2>

      <div class="release-list" aria-label="Selected GitHub releases" role="group">
        <a
          v-for="project in releases"
          :key="project.title"
          :href="project.link + '/releases/tag/' + project.release"
          target="_blank"
          rel="noopener noreferrer"
          :style="{ '--tint': project.color }"
        >
          <span class="release-title"
            ><GitBranch :size="18" aria-hidden="true" />{{ project.title }}
            <small>{{ project.release }}</small><LucideArrowUpRight
              class="out"
              :size="17"
              aria-hidden="true"
          /></span>
          <span>{{ project.note }}</span>
        </a>
      </div>
      <GitHubYear />
      <div class="github-grid">
        <!-- Stats Card -->
        <div class="gh-card depth-card stats-card fade-in-up stagger-1" data-reveal>
          <div class="card-header">
            <span class="card-icon">
              <LucideBarChart2 :size="18" aria-hidden="true" />
            </span>
            <span class="card-title">GitHub Stats</span>
            <a
              href="https://github.com/Patel230"
              target="_blank"
              rel="noopener noreferrer"
              class="card-action"
              aria-label="View GitHub profile"
            >
              <LucideExternalLink :size="14" aria-hidden="true" />
            </a>
          </div>
          <a
            href="https://github.com/Patel230"
            target="_blank"
            rel="noopener noreferrer"
            class="stats-img-link"
          >
            <div v-if="!statsLoaded && !statsError" class="img-shimmer" aria-hidden="true" />
            <img
              v-if="!statsError"
              v-show="statsLoaded"
              :src="`/github/stats.svg?v=${updated}`"
              alt="Public repositories, followers, following, and repository stars for Patel230"
              class="stats-img"
              decoding="async"
              @load="handleStatsLoad"
              @error="handleStatsError"
            />
            <p v-if="statsError" class="fallback-msg">View GitHub profile for stats</p>
          </a>
        </div>

        <!-- Streak Card -->
        <div class="gh-card depth-card streak-card fade-in-up stagger-2" data-reveal>
          <div class="card-header">
            <span class="card-icon">
              <LucideFlame :size="18" aria-hidden="true" />
            </span>
            <span class="card-title">Contribution Streak</span>
          </div>
          <a
            href="https://github.com/Patel230"
            target="_blank"
            rel="noopener noreferrer"
            class="stats-img-link"
          >
            <div v-if="!streakLoaded && !streakError" class="img-shimmer" aria-hidden="true" />
            <img
              v-if="!streakError"
              v-show="streakLoaded"
              :src="`/github/streak.svg?v=${updated}`"
              alt="GitHub streak for Patel230"
              class="stats-img"
              decoding="async"
              @load="streakLoaded = true"
              @error="streakError = true"
            />
            <p v-if="streakError" class="fallback-msg">View contributions on GitHub</p>
          </a>
        </div>

        <!-- Organizations Card -->
        <div class="gh-card depth-card orgs-card fade-in-up stagger-4" data-reveal>
          <div class="card-header">
            <span class="card-icon">
              <LucideBuilding2 :size="18" aria-hidden="true" />
            </span>
            <span class="card-title"
              >Organizations &amp; collaborators ({{ githubOrgs.length }})</span
            >
            <a
              href="https://github.com/Patel230?tab=overview"
              target="_blank"
              rel="noopener noreferrer"
              class="card-action"
              aria-label="View GitHub profile"
            >
              <LucideExternalLink :size="14" aria-hidden="true" />
            </a>
          </div>
          <div class="orgs-list">
            <a
              v-for="org in githubOrgs"
              :key="org.login"
              :href="org.url"
              target="_blank"
              rel="noopener noreferrer"
              class="org-item depth-card depth-card--compact"
              :style="{ '--depth-accent': org.color }"
            >
              <img
                :src="org.avatar"
                :alt="org.login"
                class="org-avatar"
                width="36"
                height="36"
                decoding="async"
              />
              <div class="org-info">
                <span class="org-name">{{ org.login }}</span>
                <span class="org-desc">{{ org.description }}</span>
              </div>
              <LucideArrowUpRight :size="14" class="org-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>

        <!-- Quick Links Card -->
        <div class="gh-card depth-card links-card fade-in-up stagger-5" data-reveal>
          <div class="card-header">
            <span class="card-icon">
              <LucideLink :size="18" aria-hidden="true" />
            </span>
            <span class="card-title">Quick Links</span>
          </div>
          <div class="quick-links">
            <a
              v-for="link in githubLinks"
              :key="link.label"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="quick-link depth-card depth-card--compact"
              :style="{ '--link-color': link.color }"
            >
              <span class="ql-icon">
                <component :is="linkIcons[link.icon]" :size="16" aria-hidden="true" />
              </span>
              <span class="ql-text">{{ link.label }}</span>
              <LucideArrowUpRight :size="14" class="ql-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>

        <!-- Top Languages Card -->
        <div class="gh-card depth-card langs-card fade-in-up stagger-3" data-reveal>
          <div class="card-header">
            <span class="card-icon">
              <LucideCode2 :size="18" aria-hidden="true" />
            </span>
            <span class="card-title">Top Languages</span>
          </div>
          <a
            href="https://github.com/Patel230?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            class="stats-img-link"
          >
            <div v-if="!langsLoaded && !langsError" class="img-shimmer" aria-hidden="true" />
            <img
              v-if="!langsError"
              v-show="langsLoaded"
              :src="`/github/top-langs.svg?v=${updated}`"
              alt="Primary languages across original public repositories for Patel230"
              class="stats-img"
              decoding="async"
              @load="langsLoaded = true"
              @error="langsError = true"
            />
            <p v-if="langsError" class="fallback-msg">View repositories on GitHub</p>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import GitHubYear from '@/components/GitHubYear.vue'
import {
  BarChart2 as LucideBarChart2,
  Flame as LucideFlame,
  GitBranch,
  Code2 as LucideCode2,
  Link as LucideLink,
  ExternalLink as LucideExternalLink,
  ArrowUpRight as LucideArrowUpRight,
  User as LucideUser,
  FolderOpen as LucideFolderOpen,
  GitPullRequest as LucideGitPullRequest,
  Star as LucideStar,
  Building2 as LucideBuilding2
} from 'lucide-vue-next'
import { githubOrgs, githubLinks } from '@/data/github.js'
import years from '@/data/githubYears.json'

import { projects } from '@/data/projects.js'

// Cloudflare and browsers keep each picture for a day. A new date makes them fetch the new one.
const updated = years[0].through

const notes = new Map([
  ['Reflect', 'Configure plugin profiles and manage running services from the terminal.'],
  ['Relay', 'Connect model providers through one API for routing, streaming and retries.']
])
const releases = projects
  .filter(p => notes.has(p.title) && p.release && p.link?.startsWith('https://github.com/'))
  .map(p => ({ ...p, note: notes.get(p.title) }))

const statsLoaded = ref(false)
const statsError = ref(false)
const streakLoaded = ref(false)
const streakError = ref(false)
const langsLoaded = ref(false)
const langsError = ref(false)

const handleStatsLoad = () => {
  statsLoaded.value = true
}
const handleStatsError = () => {
  statsError.value = true
}

const linkIcons = {
  user: LucideUser,
  'folder-open': LucideFolderOpen,
  'git-pull-request': LucideGitPullRequest,
  star: LucideStar
}
</script>

<style scoped>
.github {
  background-color: transparent;
}

.release-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 16px;
  margin-bottom: 22px;
}
.release-list a {
  background: linear-gradient(
    120deg,
    color-mix(in srgb, var(--tint) 8%, var(--bg-card)),
    var(--bg-card)
  );
  border: var(--card-border);
  border-radius: var(--card-radius);
  padding: 20px;
  font-size: 0.94rem;
  line-height: 1.5;
  color: var(--text-secondary);
}
.release-list a:is(:hover, :focus-visible) {
  border-color: var(--tint);
}
.release-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  color: var(--text-primary);
  font-size: 1.1rem;
  font-weight: 700;
}
.release-title small {
  font: 600 0.78rem var(--font-mono);
  padding: 5px 8px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--tint) 15%, var(--bg-card));
}
.release-title svg:first-child {
  color: color-mix(in srgb, var(--tint) 72%, var(--text-primary));
}
.release-title .out {
  margin-left: auto;
}

/* ── Grid layout ── */
.github-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.stats-card {
  --depth-accent: #045df3;
  grid-column: span 1;
}
.streak-card {
  --depth-accent: #ea580c;
  grid-column: span 1;
}
.orgs-card {
  --depth-accent: #0e7490;
  grid-column: span 2;
}
.links-card {
  --depth-accent: #16a34a;
  display: flex;
  flex-direction: column;
}
.langs-card {
  --depth-accent: #7c3aed;
}

/* ── Shared card base ── */
.gh-card {
  background-color: color-mix(in srgb, var(--depth-accent) 5%, var(--bg-card));
  border: var(--card-border);
  border-radius: var(--card-radius);
  padding: 24px;
  transition:
    border-color 0.25s ease,
    translate 0.25s var(--ease-spring),
    box-shadow 0.25s ease;
  position: relative;
  overflow: hidden;
}

.gh-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--depth-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s var(--ease-spring);
}

.gh-card:hover::after {
  transform: scaleX(1);
}

/* ── Card header ── */
.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
}

.card-icon {
  background-color: color-mix(in srgb, var(--depth-accent) 24%, var(--bg-card));
  color: var(--text-primary);
  border: 1px solid color-mix(in srgb, var(--depth-accent) 20%, var(--border));
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  flex-shrink: 0;
}

.card-title {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: 0.01em;
  flex: 1;
}

.card-action {
  color: var(--text-muted);
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  /* A full-size target that doesn't make the card header taller */
  margin: -8px -14px -8px 0;
  border-radius: 12px;
  transition: color 0.2s ease;
}

.card-action:hover {
  color: var(--accent);
}

/* ── Stats images ── */
/* GitHub snapshots use the dark theme's card colour for contrast in both themes. */
.stats-img-link {
  display: block;
  background: #171528;
  border-radius: 12px;
  padding: 10px;
}

.stats-img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 6px;
}

.img-shimmer {
  width: 100%;
  /* Match the stat SVGs' ~495x195 intrinsic ratio so the swap doesn't jump */
  aspect-ratio: 495 / 195;
  border-radius: 6px;
  background: linear-gradient(
    90deg,
    var(--bg-card) 25%,
    var(--bg-tertiary) 50%,
    var(--bg-card) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.fallback-msg {
  padding: 20px;
  text-align: center;
  color: #e5e7eb;
  font-size: 0.875rem;
  margin: 0;
}

/* ── Quick links ── */
.quick-links {
  display: grid;
  flex: 1;
  gap: 10px;
}

.quick-link {
  --depth-accent: var(--link-color);
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background-color: color-mix(in srgb, var(--depth-accent) 5%, var(--bg-card));
  border: var(--card-border);
  border-radius: 12px;
  transition:
    translate 0.2s var(--ease-spring),
    box-shadow 0.2s ease-out,
    background-color 0.2s ease,
    border-color 0.2s ease;
  color: var(--text-primary);
}

.quick-link:hover {
  background-color: var(--bg-card-hover);
  border-color: var(--link-color);
}

.ql-icon {
  background-color: color-mix(in srgb, var(--depth-accent) 16%, var(--bg-card));
  color: var(--text-primary);
  border: 1px solid color-mix(in srgb, var(--depth-accent) 20%, var(--border));
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  flex-shrink: 0;
}

.ql-text {
  flex: 1;
  font-size: 0.95rem;
  font-weight: 500;
}

.ql-arrow {
  color: var(--text-muted);
  transition: color 0.2s ease;
}

.quick-link:hover .ql-arrow {
  color: var(--link-color);
}

/* ── Org card styles ── */
.orgs-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.org-item {
  background-color: color-mix(in srgb, var(--depth-accent) 5%, var(--bg-card));
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: var(--card-border);
  border-radius: 12px;
  transition:
    translate 0.2s var(--ease-spring),
    box-shadow 0.2s ease-out,
    background-color 0.2s ease;
  color: var(--text-primary);
}

.org-item:hover {
  background-color: var(--bg-card-hover);
}

.org-avatar {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid var(--border);
  flex-shrink: 0;
  object-fit: cover;
}

.org-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.org-name {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 700;
  color: var(--text-primary);
}

.org-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 13px;
  line-height: 1.4;
  color: var(--text-secondary);
}

.org-arrow {
  color: var(--text-muted);
  flex-shrink: 0;
  transition: color 0.2s ease;
}

.org-item:hover .org-arrow {
  color: var(--accent);
  transform: translate(2px, -2px);
}

/* ── Responsive ── */
@media (max-width: 767px) {
  .github-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .stats-card,
  .streak-card,
  .orgs-card {
    grid-column: span 1;
  }

  .orgs-list {
    grid-template-columns: 1fr;
  }

  .gh-card {
    padding: 18px;
  }
}

@media (max-width: 479px) {
  .github-grid {
    gap: 12px;
  }

  .gh-card {
    padding: 14px;
  }

  .card-title {
    font-size: 1rem;
  }

  .card-action {
    margin-right: -6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gh-card,
  .gh-card::after,
  .quick-link,
  .org-item,
  .img-shimmer {
    transition: none;
    animation: none;
  }
}
</style>
