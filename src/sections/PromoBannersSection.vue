<template>
  <section class="promo" aria-label="RiverRaftLabs and open source by Lakshman Patel">
    <div class="promo-squares" aria-hidden="true">
      <span class="sq sq-pink"></span>
      <span class="sq sq-yellow"></span>
      <span class="sq sq-blue"></span>
      <span class="sq sq-pink sq-b"></span>
      <span class="sq sq-yellow sq-b"></span>
    </div>
    <div class="container promo-grid">
      <a
        v-tilt="5"
        class="promo-card promo-card--blue fade-in-up"
        data-reveal
        href="https://riverraftlabs.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="promo-wordmark">RiverRaftLabs</span>
        <span class="promo-ico" aria-hidden="true"><Icon name="sparkles" :size="44" /></span>
        <span class="promo-bottom">
          <span class="promo-headline">
            AI products, developer tools, and education — one lab for all of it.
          </span>
          <span class="promo-desc">
            Home of GrayCodeAI, GATE And Tech, Postly, Miles, and Duno — plus independent
            experiments.
          </span>
          <span class="promo-btn">
            Explore the lab
            <LucideArrowRight :size="17" aria-hidden="true" />
          </span>
        </span>
      </a>

      <div v-tilt="5" class="promo-card promo-card--yellow fade-in-up" data-reveal>
        <span class="promo-starburst" aria-hidden="true">
          <svg viewBox="0 0 100 100" focusable="false">
            <polygon
              points="50.0,2.0 56.8,15.7 68.4,5.7 69.4,20.9 83.9,16.1 79.1,30.6 94.3,31.6 84.3,43.2 98.0,50.0 84.3,56.8 94.3,68.4 79.1,69.4 83.9,83.9 69.4,79.1 68.4,94.3 56.8,84.3 50.0,98.0 43.2,84.3 31.6,94.3 30.6,79.1 16.1,83.9 20.9,69.4 5.7,68.4 15.7,56.8 2.0,50.0 15.7,43.2 5.7,31.6 20.9,30.6 16.1,16.1 30.6,20.9 31.6,5.7 43.2,15.7"
              fill="#11182a"
            />
          </svg>
          <LucideAsterisk class="promo-starburst-ico" :size="30" />
        </span>
        <p class="promo-eyebrow">Open source, by Lakshman</p>
        <p class="promo-big">Reflect. Relay.<br />Trace. Vaultly.</p>
        <a class="promo-pillbtn" href="#projects">
          See the projects
          <span class="promo-pillbtn-arrow" aria-hidden="true"
            ><LucideArrowRight :size="14"
          /></span>
        </a>
        <p class="promo-ribbon promo-ribbon--cream" aria-hidden="true">
          Go + TypeScript + MCP + Cloudflare
        </p>
        <p class="promo-ribbon" aria-hidden="true">Go + TypeScript + MCP + Cloudflare</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Icon } from '@/components'
import { ArrowRight as LucideArrowRight, Asterisk as LucideAsterisk } from 'lucide-vue-next'
</script>

<style scoped>
.promo {
  position: relative;
  overflow: hidden;
  background-color: var(--bg-secondary);
  background-image:
    radial-gradient(var(--grid-dot) 1.2px, transparent 1.3px),
    linear-gradient(var(--grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
  background-size:
    26px 26px,
    64px 64px,
    64px 64px;
  padding: 72px 0;
}

.promo-squares .sq {
  position: absolute;
  width: 72px;
  height: 72px;
  opacity: 0.55;
}

.sq-pink {
  background: var(--pink);
  top: 8%;
  left: 3%;
}

.sq-yellow {
  background: #fde68a;
  top: 14%;
  left: 22%;
}

.sq-blue {
  background: #bfdbfe;
  bottom: 12%;
  right: 16%;
}

.sq-b {
  top: auto;
  bottom: 6%;
  left: 38%;
}

.sq-yellow.sq-b {
  left: auto;
  right: 30%;
  bottom: 18%;
}

.promo-grid {
  position: relative;
  display: grid;
  gap: 20px;
}

.promo-card {
  position: relative;
  overflow: hidden;
  border: var(--card-border);
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);
  padding: 36px;
  min-height: 320px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.promo-card--blue {
  background: var(--accent);
  color: #ffffff;
  transition:
    transform 0.2s var(--ease-spring),
    box-shadow 0.2s ease-out;
}

.promo-card--blue:hover {
  color: #ffffff;
  transform: translate(-3px, -3px);
  box-shadow: 6px 6px 0 var(--shadow-hard);
}

.promo-wordmark {
  font-family: var(--font-display);
  font-size: 34px;
  line-height: 1;
  font-weight: 700;
  color: #ffffff;
}

.promo-ico {
  position: absolute;
  top: 28px;
  right: 32px;
  color: #ffffff;
  opacity: 0.92;
}

.promo-bottom {
  margin-top: auto;
  padding-top: 48px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.promo-headline {
  font-size: 26px;
  line-height: 34px;
  font-weight: 600;
  max-width: 420px;
}

.promo-desc {
  font-size: 15px;
  line-height: 22px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  max-width: 400px;
}

.promo-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--orange);
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  padding: 11px 18px;
  border-radius: 3px;
  box-shadow: -4px 3px 0 #11182a;
  transition:
    transform 0.15s ease-out,
    box-shadow 0.15s ease-out;
}

.promo-card--blue:hover .promo-btn {
  transform: translate(-4px, 3px);
  box-shadow: 0 0 0 #11182a;
}

.promo-card--yellow {
  background: var(--yellow);
  color: #11182a;
}

.promo-starburst {
  position: absolute;
  top: 12px;
  right: 14px;
  width: 84px;
  height: 84px;
  transform: rotate(12deg);
}

.promo-starburst svg {
  width: 100%;
  height: 100%;
  display: block;
}

.promo-starburst-ico {
  position: absolute;
  inset: 0;
  margin: auto;
  color: var(--yellow);
}

.promo-eyebrow {
  font-size: 13px;
  font-weight: 600;
  color: rgba(17, 24, 42, 0.65);
}

.promo-big {
  margin-top: 14px;
  font-size: 38px;
  line-height: 40px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.01em;
  color: #11182a;
}

.promo-pillbtn {
  margin-top: 26px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #11182a;
  color: var(--yellow);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 8px 10px 8px 20px;
  border-radius: 4px;
  border: 2px solid #11182a;
  box-shadow: 3px 3px 0 #ffffff;
  transition: transform 0.15s ease-out;
}

.promo-pillbtn:hover {
  color: var(--yellow);
  transform: translateY(-2px);
}

.promo-pillbtn-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 4px;
  background: var(--yellow);
  color: #11182a;
}

.promo-ribbon {
  position: absolute;
  left: -4%;
  right: -4%;
  bottom: 34px;
  transform: rotate(-11deg);
  background: #11182a;
  color: #ffffff;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-align: center;
  white-space: nowrap;
  padding: 9px 0;
  z-index: 1;
}

.promo-ribbon--cream {
  background: var(--cream);
  color: #11182a;
  transform: rotate(-11deg) translate(10px, 16px);
  z-index: 0;
}

@media (min-width: 860px) {
  .promo-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 639px) {
  .promo {
    padding: 56px 0;
  }

  .promo-card {
    padding: 28px 24px;
    min-height: 300px;
  }

  .promo-wordmark {
    font-size: 27px;
  }

  .promo-headline {
    font-size: 22px;
    line-height: 29px;
  }

  .promo-big {
    font-size: 31px;
    line-height: 33px;
  }

  .promo-squares .sq {
    width: 48px;
    height: 48px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .promo-card--blue,
  .promo-btn,
  .promo-pillbtn {
    transition: none;
  }
}
</style>
