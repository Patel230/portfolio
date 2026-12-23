<template>
  <a href="#main-content" class="skip-to-content">Skip to main content</a>
  <div id="app">
    <SiteBackground v-if="showBackground" />
    <CursorTrail v-if="pointerEffects" />
    <NavBar />
    <main id="main-content" ref="mainContent" tabindex="-1">
      <ErrorBoundary>
        <router-view v-slot="{ Component }">
          <template v-if="Component">
            <Suspense>
              <template #default>
                <transition name="page" mode="out-in" @after-enter="focusMainContent">
                  <component :is="Component" :key="$route.path" @vue:mounted="pageMounted" />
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
    <div v-if="pointerEffects" ref="cursorGlowRef" class="cursor-glow" aria-hidden="true" />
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
import { mountedPage } from './utils/mountedPage.js'

const SiteBackground = defineAsyncComponent(() => import('./components/three/SiteBackground.vue'))
const route = useRoute()
const mainContent = ref(/** @type {HTMLElement | null} */ (null))

function pageMounted() {
  mountedPage.value = { path: route.path }
}

function focusMainContent() {
  const main = mainContent.value
  if (main && !main.contains(document.activeElement)) main.focus({ preventScroll: true })
}

const showBackground = ref(false)
let stopBackgroundWatch
let cancelBackgroundLoad
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
const finePointer = window.matchMedia('(pointer: fine)')
const pointerEffects = ref(false)
const connection = /** @type {Navigator & {connection?: EventTarget & {saveData?: boolean}}} */ (
  navigator
).connection

function scheduleBackground() {
  cancelBackgroundLoad?.()
  if (!route.name || motionPreference.matches || connection?.saveData) {
    showBackground.value = false
    return
  }
  if (showBackground.value || document.hidden) return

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
  connection?.addEventListener?.('change', scheduleBackground)
  document.addEventListener('visibilitychange', scheduleBackground)
})

onUnmounted(() => {
  stopBackgroundWatch?.()
  cancelBackgroundLoad?.()
  motionPreference.removeEventListener('change', scheduleBackground)
  connection?.removeEventListener?.('change', scheduleBackground)
  document.removeEventListener('visibilitychange', scheduleBackground)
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
    el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
  })
}

function syncPointerEffects() {
  pointerEffects.value = finePointer.matches && !motionPreference.matches
  if (pointerEffects.value) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
  } else {
    window.removeEventListener('pointermove', onPointerMove)
    if (glowFrame) cancelAnimationFrame(glowFrame)
  }
}

onMounted(() => {
  syncPointerEffects()
  finePointer.addEventListener('change', syncPointerEffects)
  motionPreference.addEventListener('change', syncPointerEffects)
})

onUnmounted(() => {
  finePointer.removeEventListener('change', syncPointerEffects)
  motionPreference.removeEventListener('change', syncPointerEffects)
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
  z-index: 0;
  background: radial-gradient(circle, var(--accent-glow) 0%, transparent 62%);
  opacity: var(--glow-opacity, 0.28);
  transform: translate(-50%, -50%);
  transition: opacity 0.3s ease;
}
</style>
