<template>
  <div class="blog">
    <section class="page-intro">
      <div class="container">
        <router-link to="/" class="page-home-link"
          ><span aria-hidden="true">←</span> Home</router-link
        >
        <h1 class="page-title">Journey</h1>
        <p class="page-subtitle">
          A poor boy from a farming village. A folk singing dream. And a very long road to
          Bengaluru.
        </p>
      </div>
    </section>

    <section class="blog-content section">
      <div class="container blog-layout">
        <aside class="journey-sidebar" aria-label="Journey chapters">
          <details class="journey-index">
            <summary>
              Chapters <span>{{ posts.length }}</span>
            </summary>
            <ol>
              <li v-for="post in posts" :key="post.id">
                <a :href="`#chapter-${post.id}`">{{ post.title }}</a>
              </li>
            </ol>
          </details>
        </aside>
        <div class="posts-list">
          <article
            v-for="post in posts"
            :key="post.id"
            class="post-card depth-card"
            :style="{ '--depth-accent': post.color }"
          >
            <div class="post-meta">
              <span class="post-tag">{{ post.tag }}</span>
              <time :datetime="post.dateISO" class="post-date">{{ post.date }}</time>
            </div>
            <h2 :id="`chapter-${post.id}`" class="post-title" tabindex="-1">
              {{ post.title }}
            </h2>
            <!-- eslint-disable-next-line vue/no-v-html -- safeBody is sanitized with DOMPurify below -->
            <div class="post-body" v-html="post.safeBody" />
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import DOMPurify from 'dompurify'
import { posts as rawPosts } from '@/data/posts.js'

const posts = [...rawPosts].reverse().map(post => ({
  ...post,
  safeBody: DOMPurify.sanitize(post.body, { USE_PROFILES: { html: true } })
}))
</script>

<style scoped>
.blog {
  min-height: 100vh;
}

.blog-content {
  background-color: transparent;
  padding: 40px 0 72px;
}

.posts-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
}

.blog-layout {
  display: grid;
  grid-template-columns: minmax(190px, 0.72fr) minmax(0, 2fr);
  gap: clamp(24px, 5vw, 64px);
  align-items: start;
}

.journey-sidebar {
  position: sticky;
  top: calc(var(--header-height) + 24px);
}

.journey-index {
  padding: 16px 18px;
  background: color-mix(in srgb, var(--bg-card) 92%, transparent);
  border: var(--card-border);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-sm);
}

.journey-index summary {
  /* Fills the card's padding, so the whole header can be tapped */
  margin: -16px -18px;
  padding: 16px 18px;
  cursor: pointer;
  font-weight: 600;
  color: var(--text-primary);
}

.journey-index summary span {
  float: right;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.8rem;
}

.journey-index ol {
  margin: 12px 0 0;
  padding-inline-start: 24px;
}

.journey-index a {
  /* A block, so the number lines up with the first line of a long title */
  display: block;
  width: fit-content;
  padding-block: 5px;
  color: var(--accent-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.post-card {
  background-color: color-mix(in srgb, var(--depth-accent) 5%, var(--bg-card));
  border: var(--card-border);
  border-radius: var(--card-radius);
  padding: clamp(20px, 3vw, 34px);
  box-shadow: var(--shadow-sm);
}

.post-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.post-tag {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 4px 12px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--depth-accent) 15%, transparent);
  color: var(--text-primary);
  border: 1px solid var(--border);
}

.post-date {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 500;
}

.post-title {
  scroll-margin-top: 16px;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 1rem + 2.4vw, 2.5rem);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
  line-height: 1.25;
  text-wrap: balance;
}

.post-body :deep(p) {
  font-size: clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem);
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 16px;
}

.post-body :deep(p:last-child) {
  margin-bottom: 0;
}

.post-body :deep(strong) {
  color: var(--text-primary);
  font-weight: 600;
}

.post-body :deep(em) {
  color: var(--text-primary);
  font-style: italic;
}

.post-body :deep(a) {
  color: color-mix(in srgb, var(--accent) 70%, var(--text-primary));
  text-decoration: underline;
  text-underline-offset: 2px;
}

.post-body :deep(a:hover) {
  color: var(--accent-hover);
}

/* Stagger entrance animation for timeline posts */
.post-card {
  animation: fadeInUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  opacity: 0;
}

.post-card:nth-child(1) {
  animation-delay: 0.04s;
}
.post-card:nth-child(2) {
  animation-delay: 0.08s;
}
.post-card:nth-child(3) {
  animation-delay: 0.12s;
}
.post-card:nth-child(4) {
  animation-delay: 0.16s;
}
.post-card:nth-child(5) {
  animation-delay: 0.2s;
}
.post-card:nth-child(6) {
  animation-delay: 0.24s;
}
.post-card:nth-child(7) {
  animation-delay: 0.28s;
}
.post-card:nth-child(8) {
  animation-delay: 0.32s;
}
.post-card:nth-child(9) {
  animation-delay: 0.36s;
}
.post-card:nth-child(10) {
  animation-delay: 0.4s;
}
.post-card:nth-child(11) {
  animation-delay: 0.44s;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile */
@media (max-width: 767px) {
  .blog-content {
    padding: 50px 0;
  }

  .posts-list {
    gap: 24px;
  }

  .blog-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }

  .journey-sidebar {
    position: static;
  }

  .post-card {
    padding: 20px;
  }
}

@media (max-width: 479px) {
  .blog-content {
    padding: 40px 0;
  }

  .posts-list {
    gap: 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .post-card {
    animation: none;
    opacity: 1;
  }
}
</style>
