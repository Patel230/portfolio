<template>
  <section id="skills" class="section skills" aria-labelledby="skills-heading">
    <div class="container">
      <span class="section-label fade-in-up text-pink" data-reveal>Skills</span>
      <h2 id="skills-heading" class="section-title fade-in-up" data-reveal>
        Tools I <span class="text-pink">use in production.</span>
      </h2>
      <div class="skills-grid examples">
        <router-link
          v-for="example in examples"
          :key="example.title"
          :to="example.to"
          class="skill-category"
          :style="{ '--category-color': example.color }"
        >
          <h3 class="category-title">
            <span class="category-icon"
              ><component :is="example.icon" :size="19" aria-hidden="true"
            /></span>
            {{ example.title }}
          </h3>
          <p>{{ example.tools.join(' · ') }}</p>
          <span class="example-link"
            >{{ example.project }} <ArrowRight :size="16" aria-hidden="true"
          /></span>
        </router-link>
      </div>
      <details>
        <summary>
          Explore all {{ skillCategories.length }} skill categories
          <ChevronDown :size="17" aria-hidden="true" />
        </summary>
        <div
          class="skills-grid"
          role="list"
          :aria-label="`${skillCategories.length} skill categories`"
        >
          <article
            v-for="(category, index) in skillCategories"
            :key="category.name"
            class="skill-category fade-in-up"
            :class="`stagger-${Math.min(index + 1, 6)}`"
            role="listitem"
            data-reveal
            :style="{ '--category-color': category.color }"
          >
            <h3 class="category-title">
              <span
                class="category-icon"
                aria-hidden="true"
                :style="{
                  backgroundColor: `color-mix(in srgb, ${category.color} 14%, var(--bg-card))`,
                  color: category.color
                }"
              >
                <Icon :name="category.icon" :size="18" />
              </span>
              {{ category.name }}
            </h3>
            <div class="skills-list" role="list" :aria-label="`${category.name} skills`">
              <span
                v-for="skill in category.skills"
                :key="skill"
                class="skill-tag"
                role="listitem"
                :style="{ '--tag-hover-color': category.color }"
              >
                {{ skill }}
              </span>
            </div>
          </article>
        </div>
      </details>
    </div>
  </section>
</template>

<script setup>
import { skillCategories } from '@/data/skills.js'
import { Icon } from '@/components'
import { ArrowRight, ChevronDown, Network, Terminal, Tractor } from 'lucide-vue-next'
const examples = [
  {
    title: 'Robotics & cloud',
    project: 'Monarch Tractor',
    icon: Tractor,
    tools: ['Python', 'AWS', 'MQTT', 'InfluxDB'],
    to: '/#impact',
    color: '#0b9b86'
  },
  {
    title: 'AI developer tools',
    project: 'Reflect',
    icon: Terminal,
    tools: ['Go', 'MCP', 'CLI'],
    to: '/lab?view=cases&project=reflect',
    color: '#db3988'
  },
  {
    title: 'Full-stack apps',
    project: 'GraphDone',
    icon: Network,
    tools: ['React', 'TypeScript', 'GraphQL', 'Cloudflare'],
    to: '/lab?view=cases&project=graphdone',
    color: '#7953ed'
  }
]
</script>

<style scoped>
.skills {
  padding-bottom: 20px;
  background-color: transparent;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.examples .skill-category {
  display: flex;
  flex-direction: column;
  color: var(--text-primary);
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--category-color) 9%, var(--bg-card)),
    var(--bg-card) 75%
  );
}
.examples .category-icon {
  width: 36px;
  height: 36px;
  color: color-mix(in srgb, var(--category-color) 72%, var(--text-primary));
  background: color-mix(in srgb, var(--category-color) 15%, var(--bg-card));
}
.examples p {
  color: var(--text-secondary);
  line-height: 1.6;
  font-size: 0.94rem;
  margin-bottom: 12px;
}
.example-link,
summary {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 650;
  font-size: 0.92rem;
  color: var(--accent-hover);
}
.example-link {
  margin-top: auto;
}
summary {
  cursor: pointer;
  min-height: 48px;
  width: fit-content;
  margin-block: 12px;
}
summary::-webkit-details-marker {
  display: none;
}
details[open] summary svg {
  transform: rotate(180deg);
}
.example-link:hover,
summary:hover {
  text-decoration: underline;
}
.skill-category {
  padding: 20px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.2s var(--ease-spring),
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.skill-category:hover {
  border-color: color-mix(in srgb, var(--category-color) 48%, var(--border));
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.category-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 14px;
}

.category-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.skill-tag {
  padding: 5px 9px;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 0.76rem;
  color: var(--text-secondary);
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.skill-tag:hover {
  color: var(--text-primary);
  border-color: var(--tag-hover-color);
}

@media (max-width: 1100px) and (min-width: 640px) {
  .examples .skill-category:last-child {
    grid-column: 1/-1;
  }
  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 639px) {
  .skills-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .skill-category {
    padding: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .skill-category,
  .skill-tag {
    transition: none;
  }

  .skill-category:hover {
    transform: none;
  }
}
</style>
