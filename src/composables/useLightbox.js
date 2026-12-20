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

  let trigger = null
  let previousOverflow = null

  const openLightbox = (project, triggerEl, imageIndex = 0) => {
    const index = resolveList().findIndex(p => p.id === project.id)
    if (
      index < 0 ||
      !Number.isInteger(imageIndex) ||
      imageIndex < 0 ||
      imageIndex >= resolveList()[index].images.length
    )
      return

    currentProjectIndex.value = index
    carouselIndex.value = imageIndex
    thumbnailRefs.value = []
    if (!lightboxOpen.value) {
      trigger = triggerEl ?? document.activeElement
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      lightboxOpen.value = true
    }
  }

  const closeLightbox = () => {
    if (!lightboxOpen.value) return
    lightboxOpen.value = false
    document.body.style.overflow = previousOverflow ?? ''
    releaseFocus()
    trigger = null
  }

  watch(
    lightboxRef,
    dialog => {
      if (dialog && lightboxOpen.value) trapFocus(dialog, trigger)
    },
    { flush: 'post' }
  )

  const navigateCarousel = direction => {
    if (!currentProject.value) return
    const newIndex = carouselIndex.value + direction
    if (newIndex >= 0 && newIndex < currentProject.value.images.length) {
      carouselIndex.value = newIndex
    }
  }

  let touchStart = null
  const onTouchStart = event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null
  }
  const onTouchEnd = event => {
    const start = touchStart
    const end = event.changedTouches[0]
    touchStart = null
    if (!start || !end || event.touches.length) return

    const dx = end.clientX - start.clientX
    const dy = end.clientY - start.clientY
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      navigateCarousel(dx < 0 ? 1 : -1)
    }
  }

  const handleKeydown = e => {
    if (!lightboxOpen.value) return
    if (e.key === 'ArrowLeft') navigateCarousel(-1)
    if (e.key === 'ArrowRight') navigateCarousel(1)
    if (e.key === 'Escape') closeLightbox()
  }

  watch(
    [lightboxOpen, carouselIndex],
    () => {
      if (lightboxOpen.value) scrollThumbnailIntoView(carouselIndex.value)
    },
    { flush: 'post' }
  )

  onMounted(() => window.addEventListener('keydown', handleKeydown))
  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
    closeLightbox()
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
