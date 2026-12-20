<template>
  <section id="opensource" class="section opensource" aria-labelledby="opensource-heading">
    <div class="container">
      <span class="section-label fade-in-up text-violet" data-reveal>Open Source</span>
      <h2 id="opensource-heading" class="section-title fade-in-up" data-reveal>
        Open source <span class="text-violet">contributions.</span>
      </h2>
      <div
        class="opensource-grid"
        role="list"
        :aria-label="`${contributions.length} open source contributions`"
      >
        <article
          v-for="(item, index) in contributions"
          :key="item.title"
          class="opensource-card depth-card fade-in-up"
          :class="[`opensource-${index}`, `stagger-${Math.min(index + 1, 6)}`]"
          role="listitem"
          data-reveal
          :style="{ '--item-color': item.color }"
        >
          <div
            class="opensource-icon"
            aria-hidden="true"
            :style="{
              backgroundColor: `color-mix(in srgb, ${item.color} 14%, var(--bg-card))`,
              color: item.color
            }"
          >
            <Icon :name="item.icon" :size="24" />
          </div>
          <div class="opensource-content">
            <h3 class="opensource-title">
              {{ item.title }}
            </h3>
            <p class="opensource-description">
              {{ item.description }}
            </p>
            <div class="opensource-tags">
              <span
                v-for="tech in item.tech"
                :key="tech"
                class="tag"
                :style="{ '--tag-hover-color': item.color }"
              >
                {{ tech }}
              </span>
            </div>
          </div>
          <a
            :href="item.link"
            target="_blank"
            rel="noopener noreferrer"
            class="opensource-link"
            :style="{ color: item.color }"
            :aria-label="`View ${item.title} on GitHub`"
          >
            <Icon name="github" :size="20" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Icon } from '@/components'
import { contributions } from '@/data/contributions.js'
</script>

<style scoped>
.opensource {
  background-color: color-mix(in srgb, var(--bg-secondary) 72%, transparent);
}

.title-icon {
  color: #ef4444;
  width: 28px;
  height: 28px;
}

.opensource-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.opensource-card {
  --depth-accent: var(--item-color);
  padding: 22px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.2s var(--ease-spring),
    border-color 0.2s ease,
    box-shadow 0.2s ease;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  position: relative;
  overflow: hidden;
}

.opensource-card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--item-color) 40%, var(--border));
  box-shadow: var(--shadow-md);
}

.opensource-card:focus-within {
  border-color: var(--item-color);
  outline: 2px solid var(--item-color);
  outline-offset: 2px;
}

.opensource-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 13px;
  flex-shrink: 0;
  border: 1px solid color-mix(in srgb, var(--item-color) 20%, var(--border));
}

.opensource-content {
  flex: 1;
  min-width: 0;
}

.opensource-title {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.opensource-description {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 12px;
  line-height: 1.5;
}

.opensource-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  padding: 4px 9px;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 7px;
  font-size: 0.75rem;
  color: var(--text-secondary);
  transition: all 0.2s ease;
}

.tag:hover {
  color: var(--text-primary);
  background-color: color-mix(in srgb, var(--tag-hover-color) 8%, var(--bg-card));
  border-color: color-mix(in srgb, var(--tag-hover-color) 35%, var(--border));
}

.opensource-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--border);
  border-radius: 11px;
  background: var(--bg-secondary);
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background-color 0.2s ease;
  flex-shrink: 0;
}

.opensource-link:hover {
  border-color: var(--item-color);
  background-color: color-mix(in srgb, var(--item-color) 10%, var(--bg-card));
}

.opensource-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 8px;
}

/* Tablet (768px - 1023px) */
@media (max-width: 1023px) and (min-width: 768px) {
  .opensource-card {
    padding: 20px;
  }
}

/* Mobile Large (480px - 767px) */
@media (max-width: 767px) and (min-width: 480px) {
  .opensource-grid {
    grid-template-columns: 1fr;
  }

  .opensource-card {
    padding: 16px;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .opensource-icon {
    width: 40px;
    height: 40px;
  }

  .opensource-title {
    font-size: 1rem;
  }

  .opensource-description {
    font-size: 0.85rem;
  }

  .opensource-link {
    width: 36px;
    height: 36px;
    align-self: flex-end;
  }
}

/* Mobile Small (< 480px) */
@media (max-width: 479px) {
  .opensource-grid {
    grid-template-columns: 1fr;
  }

  .opensource-card {
    padding: 12px;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .opensource-icon {
    width: 36px;
    height: 36px;
  }

  .opensource-title {
    font-size: 0.95rem;
  }

  .opensource-description {
    font-size: 0.8rem;
  }

  .opensource-tags .tag {
    padding: 3px 8px;
    font-size: 0.7rem;
  }

  .opensource-link {
    width: 32px;
    height: 32px;
    align-self: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .opensource-card,
  .tag {
    transition: none;
  }
}
</style>
