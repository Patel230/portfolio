<template>
  <Teleport to="body">
    <Transition name="lightbox" @before-leave="deactivateDialog">
      <div
        v-if="lightboxOpen"
        ref="lightboxRef"
        class="lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="currentProject ? `${currentProject.name} gallery` : 'Project gallery'"
        tabindex="-1"
        @click.self="closeLightbox"
      >
        <button class="lightbox-close" aria-label="Close gallery" @click="closeLightbox">
          <LucideX />
        </button>

        <div v-if="currentProject" class="lightbox-content">
          <div class="share-tools">
            <button type="button" class="copy-link" aria-live="polite" @click="copyLink">
              <Check v-if="copied" :size="17" aria-hidden="true" />
              <Link2 v-else :size="17" aria-hidden="true" />
              {{ copied ? 'Link copied' : 'Copy link' }}
            </button>
            <a
              :href="currentProject.images[carouselIndex].src"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Maximize2 :size="16" aria-hidden="true" /> Full size
            </a>
          </div>
          <input
            v-if="manual"
            ref="manualInput"
            class="manual-link"
            aria-label="Screenshot link to copy"
            readonly
            :value="shareUrl"
            @keydown.left.stop
            @keydown.right.stop
          />
          <div class="lightbox-header">
            <h3 class="lightbox-title">
              {{ currentProject.name }}
            </h3>
            <p class="lightbox-description">
              {{ currentProject.description }}
            </p>
            <div class="lightbox-tech">
              <span v-for="tech in currentProject.tech" :key="tech" class="tech-tag">
                {{ tech }}
              </span>
            </div>
          </div>

          <div class="image-carousel">
            <button
              class="carousel-nav carousel-prev"
              :disabled="carouselIndex === 0"
              aria-label="Previous image"
              @click="navigateCarousel(-1)"
            >
              <LucideChevronLeft />
            </button>

            <div
              class="carousel-viewport"
              @touchstart.passive="onTouchStart"
              @touchend.passive="onTouchEnd"
            >
              <Transition name="carousel" mode="out-in">
                <img
                  :key="carouselIndex"
                  :src="currentProject.images[carouselIndex].src"
                  :srcset="carouselSrcset(currentProject.images[carouselIndex].src)"
                  sizes="(min-width: 900px) 900px, 100vw"
                  :alt="currentProject.images[carouselIndex].caption"
                  class="carousel-image"
                  decoding="async"
                  @error="handleImageError"
                />
              </Transition>
            </div>

            <button
              class="carousel-nav carousel-next"
              :disabled="carouselIndex === currentProject.images.length - 1"
              aria-label="Next image"
              @click="navigateCarousel(1)"
            >
              <LucideChevronRight />
            </button>
            <div class="carousel-footer" role="status" aria-live="polite" aria-atomic="true">
              <span class="image-counter">
                {{ carouselIndex + 1 }} / {{ currentProject.images.length }}
              </span>
              <p class="image-caption">{{ currentProject.images[carouselIndex].caption }}</p>
            </div>
          </div>

          <div ref="thumbnailStripRef" class="thumbnail-strip">
            <button
              v-for="(img, index) in currentProject.images"
              :key="index"
              :ref="el => setThumbnailRef(el, index)"
              :class="['thumbnail', { active: carouselIndex === index }]"
              :aria-label="`View image ${Number(index) + 1}: ${img.caption}`"
              :aria-current="carouselIndex === index ? 'true' : undefined"
              @click="selectThumbnail(index)"
            >
              <img
                :src="thumbSrc(img.src)"
                :alt="`${currentProject.name} — screenshot ${Number(index) + 1}`"
                loading="lazy"
                @error="handleImageError"
              />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useLightbox } from '@/composables/useLightbox.js'
import { carouselSrcset, thumbSrc } from '@/utils/galleryImages.js'
import {
  X as LucideX,
  Link2,
  Maximize2,
  Check,
  ChevronLeft as LucideChevronLeft,
  ChevronRight as LucideChevronRight
} from 'lucide-vue-next'

const props = defineProps({
  projects: {
    type: Array,
    required: true
  }
})

const {
  lightboxOpen,
  lightboxRef,
  currentProject,
  carouselIndex,
  thumbnailStripRef,
  setThumbnailRef,
  selectThumbnail,
  openLightbox,
  closeLightbox,
  navigateCarousel,
  onTouchStart,
  onTouchEnd,
  handleImageError
} = useLightbox(() => props.projects)

const emit = defineEmits(['close', 'change'])
const copied = ref(false)
const manual = ref(false)
const manualInput = ref(/** @type {HTMLInputElement | null} */ (null))
const shareUrl = computed(() => {
  const url = new URL('/gallery', window.location.origin)
  url.searchParams.set('project', currentProject.value.id)
  url.searchParams.set('image', String(carouselIndex.value + 1))
  return url.href
})

watch([lightboxOpen, currentProject, carouselIndex], () => {
  copied.value = false
  manual.value = false
  if (lightboxOpen.value) emit('change', currentProject.value.id, carouselIndex.value + 1)
})
watch(lightboxOpen, open => {
  if (!open) emit('close')
})

// The fade-out can outlast the focus trap. Release modal semantics immediately.
function deactivateDialog(dialog) {
  dialog.setAttribute('inert', '')
  dialog.removeAttribute('aria-modal')
}

async function copyLink() {
  const url = shareUrl.value
  try {
    await navigator.clipboard.writeText(url)
    if (url === shareUrl.value && lightboxOpen.value) {
      copied.value = true
      manual.value = false
    }
  } catch {
    if (!lightboxOpen.value || url !== shareUrl.value) return
    manual.value = true
    await nextTick()
    manualInput.value?.select()
  }
}

defineExpose({ open: openLightbox, isOpen: lightboxOpen })
</script>

<style scoped>
.lightbox {
  position: fixed;
  inset: 0;
  background: color-mix(in srgb, #111827 92%, transparent);
  display: flex;
  overflow-y: auto;
  overscroll-behavior: contain;
  z-index: 9999;
  backdrop-filter: blur(20px);
}

.lightbox-close {
  position: fixed;
  top: 1.5rem;
  right: 1.5rem;
  padding: 0.875rem;
  background: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 14px;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.28);
  color: #11182a;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;
}

.lightbox-close:hover {
  background: #f9a8d4;
  transform: rotate(90deg);
}

.lightbox-content {
  width: 100%;
  max-width: 900px;
  margin: auto;
  padding: 1rem 1rem 2rem;
  min-width: 0;
}

.share-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 auto 16px;
  padding-inline: 64px;
  justify-content: center;
}

.share-tools button,
.share-tools a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 0 14px;
  min-height: 44px;
  background: #242e45;
  border: 1px solid #56627d;
  color: white;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
}

.share-tools button:hover,
.share-tools a:hover {
  background: #384564;
}

.manual-link {
  display: block;
  margin: 0 auto 16px;
  width: min(100%, 32rem);
  padding: 10px;
  background: white;
  color: #11182a;
  border-radius: 8px;
}

.lightbox-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.lightbox-title {
  font-family: var(--font-display);
  font-size: 1.875rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.5rem;
}

.lightbox-description {
  color: #a7adb8;
  margin: 0 0 1rem;
  line-height: 1.6;
}

.lightbox-tech {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
}

.tech-tag {
  padding: 5px 12px;
  background: rgba(47, 123, 255, 0.18);
  border: 1px solid rgba(47, 123, 255, 0.45);
  border-radius: 999px;
  font-size: 0.75rem;
  color: #7db4ff;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.image-carousel {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-areas:
    'previous image next'
    '. caption .';
  align-items: center;
  gap: 12px 16px;
}

.carousel-prev {
  grid-area: previous;
}

.carousel-next {
  grid-area: next;
}

.carousel-nav {
  display: grid;
  min-width: 44px;
  min-height: 44px;
  place-items: center;
  padding: 8px;
  background: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
  color: #11182a;
  cursor: pointer;
  transition: all 0.2s;
}

.carousel-nav:hover:not(:disabled) {
  background: #f9a8d4;
}

.carousel-nav:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.carousel-viewport {
  grid-area: image;
  aspect-ratio: 16/9;
  touch-action: pan-y pinch-zoom;
  overflow: hidden;
  border-radius: 16px;
  background: #0f1115;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.3);
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.carousel-enter-active,
.carousel-leave-active {
  transition: opacity 0.2s ease;
}

.carousel-enter-from,
.carousel-leave-to {
  opacity: 0;
}

.carousel-footer {
  grid-area: caption;
  min-width: 0;
  text-align: center;
}

.image-counter {
  display: block;
  font-size: 0.875rem;
  color: #a7adb8;
  margin-bottom: 0.25rem;
  font-weight: 500;
}

.image-caption {
  font-size: 1rem;
  color: #ffffff;
  margin: 0;
}

.thumbnail-strip {
  display: flex;
  gap: 0.5rem;
  margin-top: 1.5rem;
  padding: 0 1rem;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scroll-padding: 0 1rem;
}

.thumbnail {
  width: 80px;
  height: 50px;
  padding: 0;
  border: 2px solid transparent;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s;
  background: none;
  scroll-snap-align: center;
  flex-shrink: 0;
}

.thumbnail:hover {
  border-color: rgba(255, 255, 255, 0.3);
}

.thumbnail.active {
  border-color: var(--accent);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
}

.thumbnail:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

/* Tablet (768px - 1023px) */
@media (max-width: 1023px) and (min-width: 768px) {
  .lightbox-content {
    max-width: 95%;
  }

  .thumbnail {
    width: 70px;
    height: 45px;
  }
}

@media (max-width: 767px) {
  .share-tools {
    padding: 0;
  }

  .share-tools button,
  .share-tools a {
    padding-inline: 9px;
    font-size: 0.8125rem;
  }

  .lightbox-close {
    min-width: 44px;
    min-height: 44px;
  }

  .lightbox-content {
    padding: 5.5rem 12px 2rem;
  }

  .lightbox-header {
    margin-bottom: 1rem;
  }

  .image-carousel {
    grid-template-areas:
      'image image image'
      'previous caption next';
    gap: 10px;
  }

  .thumbnail-strip {
    margin-top: 1rem;
  }
}

/* Mobile Large (480px - 767px) */
@media (max-width: 767px) and (min-width: 480px) {
  .lightbox-title {
    font-size: 1.5rem;
  }

  .thumbnail {
    width: 60px;
    height: 44px;
  }

  .thumbnail-strip {
    gap: 0.4rem;
    padding: 0 0.75rem;
  }
}

/* Mobile Small (< 480px) */
@media (max-width: 479px) {
  .lightbox-close {
    top: 1rem;
    right: 1rem;
    padding: 0.5rem;
  }

  .lightbox-title {
    font-size: 1.25rem;
  }

  .lightbox-description {
    font-size: 0.875rem;
  }

  .thumbnail {
    width: 50px;
    height: 44px;
  }

  .thumbnail-strip {
    gap: 0.35rem;
    padding: 0 0.5rem;
  }
}

/* Extra Small (< 320px) */
@media (max-width: 319px) {
  .thumbnail {
    width: 44px;
    height: 44px;
  }

  .thumbnail-strip {
    gap: 0.25rem;
    padding: 0 0.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lightbox,
  .carousel-nav,
  .thumbnail {
    transition: none;
  }

  .lightbox-close:hover {
    transform: none;
  }
}
</style>
