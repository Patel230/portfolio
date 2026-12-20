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
            Visit RiverRaftLabs
            <LucideArrowRight :size="17" aria-hidden="true" />
          </span>
        </span>
      </a>

      <div class="promo-card promo-card--yellow fade-in-up" data-reveal>
        <span class="promo-mark" aria-hidden="true">
          <LucideAsterisk :size="24" />
        </span>
        <p class="promo-eyebrow">Open source, by Lakshman</p>
        <p class="promo-big">Reflect. Relay.<br />Trace. Vaultly.</p>
        <a class="promo-pillbtn" href="#opensource">
          View contributions
          <span class="promo-pillbtn-arrow" aria-hidden="true"
            ><LucideArrowRight :size="14"
          /></span>
        </a>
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
  background-color: color-mix(in srgb, var(--bg-secondary) 72%, transparent);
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
  border-radius: calc(var(--card-radius) + 4px);
  box-shadow: var(--card-shadow);
  padding: 36px;
  min-height: 320px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.promo-card--blue {
  background: linear-gradient(
    135deg,
    var(--accent-fill),
    color-mix(in srgb, #8252d6 32%, var(--accent-fill))
  );
  color: #ffffff;
  transition:
    transform 0.22s var(--ease-out-expo),
    box-shadow 0.22s ease-out,
    border-color 0.22s ease-out;
}

.promo-card--blue:hover {
  color: #ffffff;
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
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
  color: #ffffff;
  max-width: 400px;
}

.promo-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #ffffff;
  color: var(--accent-hover);
  font-size: 16px;
  font-weight: 700;
  padding: 11px 18px;
  border-radius: 999px;
  box-shadow: 0 4px 12px rgba(17, 24, 42, 0.12);
  transition:
    transform 0.15s ease-out,
    box-shadow 0.15s ease-out;
}

.promo-card--blue:hover .promo-btn {
  transform: translateY(-1px);
  box-shadow: 0 7px 16px rgba(17, 24, 42, 0.18);
}

.promo-card--yellow {
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--yellow) 48%, var(--bg-card)),
    color-mix(in srgb, var(--orange-fill) 13%, var(--bg-card))
  );
  color: var(--text-primary);
  transition:
    transform 0.22s var(--ease-out-expo),
    box-shadow 0.22s ease-out,
    border-color 0.22s ease-out;
}

[data-theme='dark'] .promo-card--yellow {
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--yellow) 22%, var(--bg-card)),
    color-mix(in srgb, var(--orange-fill) 14%, var(--bg-card))
  );
}

.promo-card--yellow:hover {
  transform: translateY(-3px);
  border-color: var(--border-hover);
  box-shadow: var(--shadow-md);
}

.promo-mark {
  position: absolute;
  top: 28px;
  right: 32px;
  display: grid;
  width: 50px;
  height: 50px;
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--text-primary) 12%, transparent);
  border-radius: 15px;
  background: color-mix(in srgb, #ffffff 35%, transparent);
  color: var(--text-primary);
}

.promo-eyebrow {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
}

.promo-big {
  margin-top: 14px;
  font-size: 38px;
  line-height: 40px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

.promo-pillbtn {
  margin-top: 26px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #11182a;
  color: #ffffff;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 8px 10px 8px 16px;
  border-radius: 999px;
  border: 1px solid #11182a;
  box-shadow: 0 5px 12px rgba(17, 24, 42, 0.12);
  transition:
    transform 0.18s ease-out,
    box-shadow 0.18s ease-out;
}

.promo-pillbtn:hover {
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 7px 16px rgba(17, 24, 42, 0.18);
}

.promo-pillbtn-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.promo-ribbon {
  margin-top: auto;
  padding: 7px 11px;
  border: 1px solid color-mix(in srgb, var(--text-primary) 12%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--bg-card) 70%, transparent);
  color: var(--text-secondary);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  z-index: 1;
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
