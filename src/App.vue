<template>
  <a href="#main-content" class="skip-to-content">Skip to main content</a>
  <div id="app">
    <SiteBackground v-if="showBackground" />
    <CursorTrail />
    <NavBar />
    <main id="main-content" ref="mainContent" tabindex="-1">
      <ErrorBoundary>
        <router-view v-slot="{ Component }">
          <template v-if="Component">
            <Suspense>
              <template #default>
                <transition name="page" mode="out-in" @after-enter="focusMainContent">
                  <component :is="Component" :key="$route.path" />
                </transition>
              </template>
              <template #fallback>
                <LoadingSpinner />
              </template>
            </Suspense>
          </template>
        </router-view>
      </ErrorBoundary>
    </main>
    <FooterSection />
    <ScrollToTop />
    <div ref="cursorGlowRef" class="cursor-glow" aria-hidden="true" />
  </div>
</template>

<script setup>
import { defineAsyncComponent, ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { NavBar } from './layout'
import { FooterSection } from './sections'
import LoadingSpinner from './components/ui/LoadingSpinner.vue'
import ErrorBoundary from './components/ui/ErrorBoundary.vue'
import ScrollToTop from './components/ui/ScrollToTop.vue'
import CursorTrail from './components/CursorTrail.vue'
import { useScrollReveal } from './composables/useScrollReveal.js'

const SiteBackground = defineAsyncComponent(() => import('./components/three/SiteBackground.vue'))
const route = useRoute()
const mainContent = ref(/** @type {HTMLElement | null} */ (null))

function focusMainContent() {
  const main = mainContent.value
  if (main && !main.contains(document.activeElement)) main.focus({ preventScroll: true })
}

const showBackground = ref(false)
let stopBackgroundWatch
let cancelBackgroundLoad
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

function scheduleBackground() {
  cancelBackgroundLoad?.()
  if (route.name !== 'Home' || motionPreference.matches) {
    showBackground.value = false
    return
  }
  if (showBackground.value) return

  const show = () => {
    showBackground.value = true
    cancelBackgroundLoad = undefined
  }
  if ('requestIdleCallback' in window) {
    const task = window.requestIdleCallback(show, { timeout: 2000 })
    cancelBackgroundLoad = () => window.cancelIdleCallback(task)
  } else {
    const task = setTimeout(show, 750)
    cancelBackgroundLoad = () => clearTimeout(task)
  }
}

onMounted(() => {
  stopBackgroundWatch = watch(() => route.name, scheduleBackground, { immediate: true })
  motionPreference.addEventListener('change', scheduleBackground)
})

onUnmounted(() => {
  stopBackgroundWatch?.()
  cancelBackgroundLoad?.()
  motionPreference.removeEventListener('change', scheduleBackground)
})

useScrollReveal('[data-reveal]')

// Signature detail: a soft radial glow that follows the pointer. Disabled for
// touch devices and users who prefer reduced motion.
const cursorGlowRef = ref(/** @type {HTMLElement | null} */ (null))
let glowFrame = null

const onPointerMove = e => {
  if (!cursorGlowRef.value) return
  if (glowFrame) cancelAnimationFrame(glowFrame)
  glowFrame = requestAnimationFrame(() => {
    const el = cursorGlowRef.value
    if (!el) return
    el.style.left = `${e.clientX}px`
    el.style.top = `${e.clientY}px`
  })
}

onMounted(() => {
  const fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (fine && !reduced) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
  }
})

onUnmounted(() => {
  window.removeEventListener('pointermove', onPointerMove)
  if (glowFrame) cancelAnimationFrame(glowFrame)
})
</script>

<style scoped>
/* Content sits above the fixed Three.js background canvas (z-index 0). */
main {
  position: relative;
  z-index: 1;
}

.cursor-glow {
  position: fixed;
  left: 0;
  top: 0;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 2;
  background: radial-gradient(circle, var(--accent-glow) 0%, transparent 62%);
  opacity: var(--glow-opacity, 0.28);
  transform: translate(-50%, -50%);
  transition: opacity 0.3s ease;
}
</style>
