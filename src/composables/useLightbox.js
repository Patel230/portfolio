import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useFocusTrap } from './useFocusTrap.js'
import { scrollBehavior } from '@/utils/motion.js'
import { handleImageError } from '@/utils/galleryImages.js'

export function useLightbox(projectList) {
  const lightboxOpen = ref(false)
  const currentProjectIndex = ref(0)
  const carouselIndex = ref(0)
  const thumbnailStripRef = ref(/** @type {HTMLElement | null} */ (null))
  const thumbnailRefs = ref(/** @type {Array<HTMLElement | null>} */ ([]))
  const lightboxRef = ref(null)

  const { activate: trapFocus, deactivate: releaseFocus } = useFocusTrap()

  // Resolve list — accept ref, getter function, or plain array
  const resolveList = () =>
    typeof projectList === 'function' ? projectList() : (projectList?.value ?? projectList)

  const currentProject = computed(() => resolveList()[currentProjectIndex.value])

  const setThumbnailRef = (el, index) => {
    if (el) thumbnailRefs.value[index] = el
  }

  const scrollThumbnailIntoView = index => {
    const thumbnail = thumbnailRefs.value[index]
    if (thumbnail && thumbnailStripRef.value) {
      const stripRect = thumbnailStripRef.value.getBoundingClientRect()
      const thumbRect = thumbnail.getBoundingClientRect()
      const thumbCenter = thumbRect.left + thumbRect.width / 2
      const stripCenter = stripRect.left + stripRect.width / 2
      thumbnailStripRef.value.scrollBy({
        left: thumbCenter - stripCenter,
        behavior: scrollBehavior()
      })
    }
  }

  const selectThumbnail = index => {
    carouselIndex.value = index
  }

  let _triggerEl = null
  let _trapTimer = null

  const openLightbox = (project, triggerEl) => {
    const list = resolveList()
    currentProjectIndex.value = list.findIndex(p => p.id === project.id)
    carouselIndex.value = 0
    lightboxOpen.value = true
    thumbnailRefs.value = []
    document.body.style.overflow = 'hidden'
    _triggerEl = triggerEl || null
    // Focus trap activated after DOM updates; the timer must be cancellable so
    // a fast close doesn't arm the trap after release (leaking the listener)
    clearTimeout(_trapTimer)
    _trapTimer = setTimeout(() => {
      if (lightboxRef.value) trapFocus(lightboxRef.value, _triggerEl)
    }, 60)
  }

  const closeLightbox = () => {
    clearTimeout(_trapTimer)
    lightboxOpen.value = false
    document.body.style.overflow = ''
    releaseFocus()
  }

  const navigateCarousel = direction => {
    if (!currentProject.value) return
    const newIndex = carouselIndex.value + direction
    if (newIndex >= 0 && newIndex < currentProject.value.images.length) {
      carouselIndex.value = newIndex
    }
  }

  // Touch swipe: horizontal swipe >50px advances/retreats the carousel.
  let _touchStartX = null
  const onTouchStart = e => {
    _touchStartX = e.changedTouches?.[0]?.clientX ?? null
  }
  const onTouchEnd = e => {
    if (_touchStartX === null) return
    const dx = (e.changedTouches?.[0]?.clientX ?? _touchStartX) - _touchStartX
    _touchStartX = null
    if (Math.abs(dx) > 50) navigateCarousel(dx < 0 ? 1 : -1)
  }

  const handleKeydown = e => {
    if (!lightboxOpen.value) return
    if (e.key === 'ArrowLeft') navigateCarousel(-1)
    if (e.key === 'ArrowRight') navigateCarousel(1)
    if (e.key === 'Escape') closeLightbox()
  }

  watch(carouselIndex, () => scrollThumbnailIntoView(carouselIndex.value))

  onMounted(() => window.addEventListener('keydown', handleKeydown))
  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
    clearTimeout(_trapTimer)
    document.body.style.overflow = ''
    releaseFocus()
  })

  return {
    lightboxOpen,
    lightboxRef,
    currentProject,
    carouselIndex,
    thumbnailStripRef,
    thumbnailRefs,
    setThumbnailRef,
    selectThumbnail,
    openLightbox,
    closeLightbox,
    navigateCarousel,
    onTouchStart,
    onTouchEnd,
    handleImageError
  }
}
