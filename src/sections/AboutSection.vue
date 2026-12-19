<template>
  <section id="about" class="section about" aria-labelledby="about-heading">
    <div class="container">
      <span class="section-label fade-in-up text-violet" data-reveal>About</span>
      <h2 id="about-heading" class="section-title fade-in-up" data-reveal>
        From the farm to <span class="text-violet">robotics.</span>
      </h2>
      <div class="about-content">
        <div class="about-text">
          <p>
            I grew up helping my parents grow vegetables and sell them at the market. Years later,
            my first engineering job took me back to agriculture, this time building software for
            <strong>autonomous tractors</strong>.
          </p>
          <p>
            At Monarch Tractor, I worked nights in Bengaluru with a team in California. When a
            tractor stopped in a field, we needed to know why. I built monitoring pipelines that cut
            our incident response time by <strong>40%</strong>.
          </p>
          <p>
            Today I work on agent infrastructure at <strong>OmniNode</strong>. I also co-created
            <a href="https://graphdone.com/" target="_blank" rel="noopener noreferrer">GraphDone</a>
            and build open-source coding tools at
            <a href="https://graycodeai.com/" target="_blank" rel="noopener noreferrer"
              >GrayCodeAI</a
            >.
          </p>
          <router-link class="journey-link" to="/blog"
            >Read my journey <ArrowRight :size="17" aria-hidden="true"
          /></router-link>
        </div>
        <aside class="about-info" aria-label="Personal Information">
          <div class="info-item fade-in-up stagger-1" data-reveal>
            <span class="info-label">Education</span>
            <span class="info-value">M.Tech Information Security</span>
            <span class="info-sub">ABV-IIITM Gwalior</span>
          </div>
          <div class="info-item fade-in-up stagger-2" data-reveal>
            <span class="info-label">Location</span>
            <span class="info-value">Bengaluru, India</span>
          </div>
          <div class="info-item fade-in-up stagger-3" data-reveal>
            <span class="info-label">Status</span>
            <span class="info-value">
              <span class="status-indicator" aria-hidden="true" />
              Working at OmniNode
            </span>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next'
</script>

<style scoped>
.about {
  background-color: color-mix(in srgb, var(--bg-secondary) 72%, transparent);
}

.about-content {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: clamp(28px, 5vw, 60px);
}

.about-text p {
  font-size: clamp(1rem, 1.35vw, 1.125rem);
  color: var(--text-secondary);
  margin-bottom: 16px;
  line-height: 1.65;
}

.about-text strong {
  color: var(--text-primary);
  font-weight: 600;
}

.about-text a {
  color: var(--accent);
  border-bottom: 1px solid var(--accent);
  transition:
    border-bottom-color 0.2s ease,
    color 0.2s ease;
}

.about-text .journey-link {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  min-height: 44px;
  color: var(--accent-hover);
  font-weight: 700;
  border: none;
}
.about-text .journey-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.about-text a:hover {
  border-bottom-color: transparent;
}

.about-text a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 2px;
}

.about-info {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  background-color: var(--bg-card);
  border: var(--card-border);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-sm);
  transition: all 0.25s var(--ease-spring);
  position: relative;
  overflow: hidden;
}

.info-item:nth-child(1) {
  background-color: color-mix(in srgb, #7c3aed 5%, var(--bg-card));
}

.info-item:nth-child(2) {
  background-color: color-mix(in srgb, #0891b2 5%, var(--bg-card));
}

.info-item:nth-child(3) {
  background-color: color-mix(in srgb, #db2777 5%, var(--bg-card));
}

.info-item::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: #3b82f6;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s var(--ease-spring);
}

.info-item:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-md);
}

.info-item:hover::after {
  transform: scaleX(1);
}

.info-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}

.info-value {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-sub {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.title-icon {
  color: #3b82f6;
  width: 28px;
  height: 28px;
}

.status-indicator {
  display: inline-block;
  width: 8px;
  height: 8px;
  background-color: var(--accent);
  border-radius: 50%;
  box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.7);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 6px rgba(34, 197, 94, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);
  }
}

/* Tablet (768px - 1023px) */
@media (max-width: 1023px) and (min-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .about-info {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
}

/* Mobile Large (480px - 767px) */
@media (max-width: 767px) and (min-width: 480px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .about-text p {
    font-size: 0.9rem;
  }

  .about-info {
    gap: 16px;
  }

  .info-item {
    padding: 14px;
  }

  .info-value {
    font-size: 0.95rem;
  }
}

/* Mobile Small (< 480px) */
@media (max-width: 479px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .about-text p {
    font-size: 0.85rem;
    margin-bottom: 12px;
  }

  .about-info {
    gap: 12px;
  }

  .info-item {
    padding: 12px;
  }

  .info-label {
    font-size: 0.65rem;
  }

  .info-value {
    font-size: 0.9rem;
  }

  .info-sub {
    font-size: 0.8rem;
  }

  .status-indicator {
    width: 6px;
    height: 6px;
  }
}

/* Extra Small (< 320px) */
@media (max-width: 319px) {
  .about-text p {
    font-size: 0.8rem;
  }

  .info-value {
    font-size: 0.85rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .status-indicator {
    animation: none;
  }

  .info-item {
    transition: none;
  }
}
</style>
