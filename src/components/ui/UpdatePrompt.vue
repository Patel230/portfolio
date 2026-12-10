<template>
  <transition name="slide-up">
    <div v-if="showPrompt" class="update-prompt" role="status" aria-live="polite">
      <div class="update-content">
        <span class="update-message">A new version is available!</span>
        <div class="update-actions">
          <button class="btn-update" @click="updateApp">Update Now</button>
          <button class="btn-dismiss" aria-label="Dismiss update" @click="dismissPrompt">×</button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const showPrompt = ref(false)
let newWorker = null

const handleUpdate = event => {
  newWorker = event.detail
  showPrompt.value = true
}

onMounted(() => {
  // Listen for service worker update event
  window.addEventListener('sw-update', handleUpdate)
})

onUnmounted(() => {
  // Clean up event listener
  window.removeEventListener('sw-update', handleUpdate)
})

const updateApp = () => {
  if (!newWorker) {
    window.location.reload()
    return
  }

  // Reload only once the new worker has actually taken control; reloading
  // immediately would still be served by the old worker's cache.
  navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload(), {
    once: true
  })
  newWorker.postMessage({ type: 'SKIP_WAITING' })
}

const dismissPrompt = () => {
  showPrompt.value = false
}
</script>

<style scoped>
.update-prompt {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--bg-card);
  border: var(--card-border);
  border-radius: var(--card-radius);
  padding: 16px 20px;
  box-shadow: 6px 6px 0 var(--shadow-hard);
  z-index: 10000;
  max-width: 90vw;
  width: auto;
}

.update-content {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.update-message {
  font-size: 0.95rem;
  color: var(--text-primary);
  font-weight: 500;
  white-space: nowrap;
}

.update-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn-update {
  padding: 8px 16px;
  background: var(--accent);
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-update:hover {
  background: var(--accent-hover);
  transform: translateY(-1px);
}

.btn-update:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.btn-dismiss {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-tertiary);
  color: var(--text-secondary);
  border: 1.5px solid var(--ink);
  border-radius: 4px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-dismiss:hover {
  background: var(--border);
  color: var(--text-primary);
}

.btn-dismiss:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}

@media (max-width: 767px) {
  .update-prompt {
    bottom: 16px;
    left: 16px;
    right: 16px;
    transform: none;
    max-width: none;
  }

  .slide-up-enter-from,
  .slide-up-leave-to {
    transform: translateY(20px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .slide-up-enter-active,
  .slide-up-leave-active {
    transition: none;
  }

  .btn-update:hover {
    transform: none;
  }
}
</style>
