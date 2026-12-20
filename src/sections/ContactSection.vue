<template>
  <section id="contact" class="section contact" aria-labelledby="contact-heading">
    <div class="container">
      <span class="section-label fade-in-up text-violet" data-reveal>Contact</span>
      <h2 id="contact-heading" class="section-title fade-in-up" data-reveal>
        Let's <span class="text-violet">talk.</span>
      </h2>
      <div class="contact-intro">
        <p>Have a question about a project or an idea for a collaboration?</p>
        <div class="contact-actions">
          <a href="/lakshman-patel-resume.pdf" download
            ><Download :size="17" aria-hidden="true" /> Download résumé</a
          >
          <button type="button" @click="copyEmail">
            <Check v-if="copied" :size="17" aria-hidden="true" /><Copy
              v-else
              :size="17"
              aria-hidden="true"
            />
            <span aria-live="polite">{{ copied ? 'Email copied' : 'Copy email address' }}</span>
          </button>
        </div>
        <span v-if="failed" role="status">Copy the selected email address manually.</span>
      </div>
      <ul class="contact-grid" :aria-label="`${contactItems.length} contact methods`">
        <li
          v-for="(item, index) in contactItems"
          :key="item.label"
          class="fade-in-scale"
          :class="`stagger-${Math.min(index + 1, 6)}`"
          data-reveal
        >
          <a
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            class="contact-item depth-card"
            :style="{ '--item-color': item.color }"
          >
            <span class="contact-icon" :data-icon="item.icon" aria-hidden="true">
              <Icon :name="item.icon" :size="20" />
            </span>
            <span class="contact-info">
              <span class="contact-label">{{ item.label }}</span>
              <span class="contact-value">{{ item.value }}</span>
            </span>
            <ArrowUpRight v-if="item.external" class="external" :size="16" aria-hidden="true" />
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { Icon } from '@/components'
import { contactItems } from '@/data/contact.js'
import { ref, onUnmounted } from 'vue'
import { ArrowUpRight, Check, Copy, Download } from 'lucide-vue-next'
const copied = ref(false)
const failed = ref(false)
let timer
async function copyEmail() {
  clearTimeout(timer)
  failed.value = false
  copied.value = false
  const email = contactItems.find(item => item.icon === 'mail')?.value
  if (!email) return
  try {
    await navigator.clipboard.writeText(email)
    copied.value = true
    timer = setTimeout(() => {
      copied.value = false
    }, 2400)
  } catch {
    failed.value = true
    const address = document.querySelector('#contact a[href^="mailto:"] .contact-value')
    if (address) {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(address)
      selection?.removeAllRanges()
      selection?.addRange(range)
    }
  }
}
onUnmounted(() => clearTimeout(timer))
</script>

<style scoped>
.contact {
  background-color: color-mix(in srgb, var(--bg-secondary) 72%, transparent);
}

.contact .section-title {
  margin-bottom: 12px;
}
.contact-intro {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 14px 24px;
  margin-bottom: 28px;
  color: var(--text-secondary);
  line-height: 1.55;
}
.contact-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.contact-actions a,
.contact-intro button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  font-size: 0.95rem;
  font-weight: 650;
  padding: 10px 16px;
  border-radius: 14px;
  color: var(--accent-hover);
  border: 1px solid var(--border-hover);
  background: var(--bg-card);
}
.contact-actions a {
  background: var(--accent-fill);
  color: white;
  border-color: transparent;
}
.contact-actions a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.contact-intro button:hover {
  background: var(--bg-card-hover);
}
.external {
  flex-shrink: 0;
  margin-left: auto;
  color: var(--text-muted);
}

.contact-grid {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.contact-item {
  height: 100%;
  --depth-accent: var(--item-color);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  background-color: color-mix(in srgb, var(--item-color, var(--accent)) 6%, var(--bg-card));
  border: var(--card-border);
  border-radius: var(--card-radius);
  transition: all 0.25s var(--ease-spring);
  position: relative;
  overflow: hidden;
}

.contact-item::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--item-color, var(--accent));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s var(--ease-spring);
}

.contact-item:hover {
  border-color: color-mix(in srgb, var(--item-color, var(--accent)) 40%, transparent);
}

.contact-item:is(:hover, :focus-visible)::after {
  transform: scaleX(1);
}

.contact-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-color: var(--accent);
}

.contact-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 13px;
  flex-shrink: 0;
  background-color: color-mix(in srgb, var(--item-color) 15%, transparent);
  color: color-mix(in srgb, var(--item-color) 65%, var(--text-primary));
}

.contact-icon:is([data-icon='github'], [data-icon='x']) {
  color: var(--text-primary);
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.contact-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}

.contact-value {
  font-size: 0.9rem;
  color: var(--text-primary);
  overflow-wrap: anywhere;
}

/* Tablet (768px - 1023px) */
@media (max-width: 1023px) and (min-width: 768px) {
  .contact-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .contact-item {
    padding: 14px 16px;
  }
}

/* Mobile Large (480px - 767px) */
@media (max-width: 767px) and (min-width: 480px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .contact-item {
    padding: 12px 14px;
  }

  .contact-icon {
    width: 36px;
    height: 36px;
  }

  .contact-value {
    font-size: 0.85rem;
  }
}

/* Mobile Small (< 480px) */
@media (max-width: 479px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .contact-item {
    padding: 10px 12px;
  }

  .contact-icon {
    width: 32px;
    height: 32px;
  }

  .contact-icon svg {
    width: 16px;
    height: 16px;
  }

  .contact-label {
    font-size: 11px;
  }

  .contact-value {
    font-size: 14px;
  }
}

/* Extra Small (< 320px) */
@media (max-width: 319px) {
  .contact-item {
    padding: 8px 10px;
  }

  .contact-value {
    font-size: 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-item {
    transition: none;
  }
}
</style>
