<template>
  <footer class="footer" role="contentinfo">
    <div class="container">
      <div class="footer-content fade-in" data-reveal>
        <div class="footer-brand">
          <span class="footer-logo" aria-hidden="true">{LP}</span>
          <div class="footer-legal">
            <p class="footer-copyright">© {{ currentYear }} Lakshman Patel. All rights reserved.</p>
            <p class="footer-built">
              Built with
              <span class="heart-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path
                    d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                  />
                </svg>
              </span>
              using
              <a
                href="https://kilo.ai/"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link"
                >Kilocode</a
              >
              &
              <a
                href="https://opencode.ai/"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link"
                >Opencode</a
              >
            </p>
            <p v-if="visitorCount !== null" class="footer-visitors" aria-live="polite">
              <span class="eye-icon" aria-hidden="true">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              {{ visitorCount }} visitors
            </p>
            <p class="footer-version">v{{ APP_VERSION }} · built {{ BUILD_DATE }}</p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { APP_VERSION, BUILD_DATE } from '@/version.js'

const currentYear = new Date().getFullYear()
const visitorCount = ref(/** @type {string | null} */ (null))

onMounted(async () => {
  try {
    const res = await fetch('/api/visit')
    if (!res.ok) return
    const text = (await res.text()).trim()
    if (/^\d+$/.test(text)) {
      visitorCount.value = Number(text).toLocaleString()
    }
  } catch {
    visitorCount.value = null
  }
})
</script>

<style scoped>
.footer {
  padding: 40px 0;
  background-color: var(--bg-secondary);
  border-top: none;
  position: relative;
}

.footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.4), transparent);
}

.footer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.footer-logo {
  font-family: 'SF Mono', 'Fira Code', Consolas, monospace;
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: -0.05em;
}

.footer-legal {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-copyright {
  font-size: 0.9rem;
  color: var(--text-secondary);
  font-weight: 500;
  letter-spacing: 0.02em;
}

.footer-built {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 400;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-wrap: wrap;
}

.heart-icon {
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  animation: heartbeat 1.5s ease-in-out infinite;
}

@keyframes heartbeat {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.footer-link {
  color: var(--accent);
  text-decoration: none;
  transition: opacity 0.2s ease;
  font-weight: 500;
}

.footer-link:hover {
  opacity: 0.8;
  text-decoration: underline;
}

.footer-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 2px;
}

/* Tablet (768px - 1023px) */
@media (max-width: 1023px) and (min-width: 768px) {
  .footer {
    padding: 35px 0;
  }
}

/* Mobile Large (480px - 767px) */
@media (max-width: 767px) and (min-width: 480px) {
  .footer {
    padding: 30px 0;
  }

  .footer-logo {
    font-size: 1.5rem;
  }

  .footer-copyright {
    font-size: 0.85rem;
  }

  .footer-built {
    font-size: 0.8rem;
    flex-direction: column;
    gap: 4px;
  }
}

/* Mobile Small (< 480px) */
@media (max-width: 479px) {
  .footer {
    padding: 24px 0;
  }

  .footer-brand {
    gap: 12px;
  }

  .footer-logo {
    font-size: 1.25rem;
  }

  .footer-legal {
    gap: 6px;
  }

  .footer-copyright {
    font-size: 0.8rem;
  }

  .footer-built {
    font-size: 0.75rem;
    flex-direction: column;
    gap: 4px;
  }

  .heart-icon svg {
    width: 12px;
    height: 12px;
  }
}

.footer-visitors {
  font-size: 0.8rem;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 4px;
}

.eye-icon {
  display: inline-flex;
  align-items: center;
  opacity: 0.6;
}

.footer-version {
  font-size: 0.7rem;
  color: var(--text-muted);
  opacity: 0.7;
  margin: 6px 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .heart-icon {
    animation: none;
  }
}
</style>
