<template>
  <footer class="footer" role="contentinfo">
    <div class="container footer-grid fade-in-up" data-reveal>
      <div class="footer-brandcol">
        <p class="footer-wordmark">Lakshman Patel</p>
        <p class="footer-tagline">I build real things with AI — and ship them end to end.</p>
        <p class="footer-legal">© {{ currentYear }} Lakshman Patel. All rights reserved.</p>
        <p class="footer-built">
          Built with
          <span class="heart-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
              <path
                d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
              />
            </svg>
          </span>
          love &amp; AI, using
          <a href="https://kilo.ai/" target="_blank" rel="noopener noreferrer" class="footer-link"
            >Kilocode</a
          >
          &amp;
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
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </span>
          {{ visitorCount }} visitors
        </p>
        <p class="footer-version">v{{ APP_VERSION }} · built {{ BUILD_DATE }}</p>
      </div>

      <nav class="footer-links-col" aria-label="Site">
        <h3 class="footer-col-title">Site</h3>
        <a href="#projects">Projects</a>
        <a href="#gallery">Gallery</a>
        <a href="#about">About</a>
        <router-link to="/creations">Creations</router-link>
        <router-link to="/blog">Journey</router-link>
      </nav>

      <nav class="footer-links-col" aria-label="Follow">
        <h3 class="footer-col-title">Follow</h3>
        <a href="https://github.com/Patel230" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a
          href="https://www.linkedin.com/in/lakshman-patel"
          target="_blank"
          rel="noopener noreferrer"
          >LinkedIn</a
        >
        <a href="https://x.com/Lakshman2302" target="_blank" rel="noopener noreferrer"
          >X / Twitter</a
        >
        <a
          href="https://www.youtube.com/@gateandtechofficial"
          target="_blank"
          rel="noopener noreferrer"
          >YouTube</a
        >
      </nav>
    </div>

    <div class="footer-hills" aria-hidden="true">
      <svg viewBox="0 0 1440 170" preserveAspectRatio="none" focusable="false">
        <path
          class="hills-shape"
          d="M0 170 L0 118 L130 118 L130 92 L310 92 L310 114 L490 114 L490 78 L670 78 L670 104 L850 104 L850 66 L1030 66 L1030 98 L1210 98 L1210 82 L1440 82 L1440 170 Z"
        />
        <rect
          x="1246"
          y="8"
          width="44"
          height="44"
          fill="#fdd70d"
          stroke="#e17e1b"
          stroke-width="5"
        />
        <rect
          x="1259"
          y="21"
          width="18"
          height="18"
          fill="#e17e1b"
          transform="rotate(45 1268 30)"
        />
        <rect x="1226" y="26" width="12" height="6" fill="#fdd70d" />
        <rect x="1298" y="26" width="12" height="6" fill="#fdd70d" />
        <g>
          <rect x="180" y="62" width="46" height="54" rx="22" fill="#ffffff" />
          <circle cx="196" cy="84" r="3.5" fill="#11182a" />
          <circle cx="212" cy="84" r="3.5" fill="#11182a" />
          <circle cx="189" cy="93" r="4" fill="#ffbedc" />
          <circle cx="219" cy="93" r="4" fill="#ffbedc" />
        </g>
        <g>
          <rect x="760" y="56" width="40" height="48" rx="19" fill="#ffffff" />
          <circle cx="774" cy="76" r="3" fill="#11182a" />
          <circle cx="788" cy="76" r="3" fill="#11182a" />
          <circle cx="768" cy="84" r="3.5" fill="#ffbedc" />
          <circle cx="794" cy="84" r="3.5" fill="#ffbedc" />
        </g>
        <rect x="420" y="46" width="10" height="10" fill="#fdd70d" />
        <rect x="1080" y="30" width="10" height="10" fill="#ffbedc" />
        <rect x="560" y="58" width="8" height="8" fill="#ffffff" />
        <rect x="980" y="44" width="8" height="8" fill="#ffffff" />
      </svg>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { APP_VERSION, BUILD_DATE } from '@/version.js'
import { fetchVisitorCount } from '@/utils/visitorCount.js'

const currentYear = new Date().getFullYear()
const visitorCount = ref(/** @type {string | null} */ (null))

onMounted(async () => {
  visitorCount.value = await fetchVisitorCount()
})
</script>

<style scoped>
.footer {
  position: relative;
  z-index: 1;
  background-color: transparent;
  padding-top: 72px;
  position: relative;
  overflow: hidden;
}

.footer-grid {
  display: flex;
  flex-direction: column;
  gap: 48px;
  padding-bottom: 56px;
}

@media (min-width: 768px) {
  .footer-grid {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
}

.footer-brandcol {
  max-width: 460px;
}

.footer-wordmark {
  font-family: var(--font-display);
  font-size: 44px;
  line-height: 48px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 0.01em;
}

.footer-tagline {
  margin-top: 18px;
  font-size: 18px;
  line-height: 29px;
  font-weight: 500;
  color: var(--text-secondary);
}

.footer-legal {
  margin-top: 34px;
  font-size: 13px;
  color: var(--text-muted);
}

.footer-built {
  margin-top: 6px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 13px;
  color: var(--text-muted);
}

.heart-icon {
  color: #f43f5e;
  display: inline-flex;
  align-items: center;
}

.footer-link {
  color: var(--accent);
  font-weight: 600;
}

.footer-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.footer-visitors {
  margin-top: 10px;
  width: fit-content;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: var(--bg-card);
  border: 1.5px solid var(--ink);
  border-radius: 4px;
  box-shadow: 3px 3px 0 var(--shadow-hard);
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.eye-icon {
  display: inline-flex;
  align-items: center;
  opacity: 0.7;
}

.footer-version {
  margin-top: 4px;
  font-size: 12px;
  color: var(--text-muted);
  opacity: 0.8;
}

.footer-links-col {
  display: flex;
  flex-direction: column;
  gap: 11px;
  min-width: 140px;
}

.footer-col-title {
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.footer-links-col a {
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: var(--text-primary);
  width: fit-content;
}

.footer-links-col a:hover {
  color: var(--accent);
}

.footer-hills {
  line-height: 0;
}

.footer-hills svg {
  width: 100%;
  height: 150px;
  display: block;
  shape-rendering: crispEdges;
}

.hills-shape {
  fill: var(--accent);
}

@media (max-width: 479px) {
  .footer {
    padding-top: 56px;
  }

  .footer-wordmark {
    font-size: 36px;
    line-height: 40px;
  }

  .footer-hills svg {
    height: 110px;
  }
}
</style>
