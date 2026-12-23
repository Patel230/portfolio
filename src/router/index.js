import { watch } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { getPageMetadata, notFoundMetadata, pageMetadata } from '@/data/pageMetadata.js'
import { loadGallery } from '@/utils/galleryList.js'
import { mountedPage } from '@/utils/mountedPage.js'
import { scrollBehavior as motionScrollBehavior } from '@/utils/motion.js'

// Prevent browser from interfering with Vue Router's scroll management
if (typeof window !== 'undefined' && 'scrollRestoration' in history) {
  history.scrollRestoration = 'manual'

  // Vue Router saves the position too late for a reload to find it. iPhones don't send
  // "beforeunload", and Chrome drops anything saved on "pagehide", so use both.
  for (const event of ['beforeunload', 'pagehide']) {
    window.addEventListener(event, () => {
      const scroll = { left: window.scrollX, top: window.scrollY }
      history.replaceState({ ...history.state, scroll }, '')
    })
  }
}

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    // Opening partway down only lands in the right place if the gallery is already full size
    beforeEnter: to => {
      if (to.hash || history.state?.scroll?.top) return loadGallery().catch(() => {})
    }
  },
  {
    path: '/lab',
    name: 'EngineeringLab',
    component: () => import('@/views/LabView.vue')
  },
  {
    path: '/gallery',
    name: 'Gallery',
    component: () => import('@/views/GalleryView.vue')
  },
  {
    path: '/creations',
    name: 'Creations',
    component: () => import('@/views/PocsView.vue')
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('@/views/BlogView.vue')
  },
  {
    path: '/pocs',
    redirect: '/creations'
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue')
  }
]

// `html` scrolls smoothly, which would glide a new page into place from wherever the last
// one was left. Wait until the new page is on screen, then jump, unless the visitor has
// already gone somewhere else.
const openAt = async (position, to) => {
  if (mountedPage.value.path !== to.path) {
    await new Promise(resolve => watch(mountedPage, resolve, { once: true, flush: 'sync' }))
  }
  const { path, hash } = router.currentRoute.value
  return path === to.path && hash === to.hash && { ...position, behavior: 'instant' }
}

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    const samePage = from.matched.length > 0 && to.path === from.path
    if (savedPosition) {
      return samePage ? savedPosition : openAt(savedPosition, to)
    } else if (samePage && !to.hash && ['Creations', 'Gallery'].includes(String(to.name))) {
      return false
    } else if (to.hash) {
      const section = {
        el: to.hash,
        top: Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      }
      return samePage ? { ...section, behavior: motionScrollBehavior() } : openAt(section, to)
    } else {
      return samePage ? { top: 0 } : openAt({ top: 0 }, to)
    }
  }
})

// A tab opened before a release asks for files that are gone. Load the page as a plain link would,
// unless the visitor has opened another one since.
/** @type {import('vue-router').RouteLocationNormalized | undefined} */
let latest
router.beforeEach(to => {
  latest = to
})
router.onError((_error, to, from) => {
  if (to === latest && from.matched.length > 0) window.location.assign(to.fullPath)
})

// Keep per-route meta tags in sync after client navigation
router.afterEach((to, _from, failure) => {
  if (failure) return

  // The router ignores case, so /Blog opens the Journey page too
  const path = to.path.toLowerCase().replace(/\/$/, '') || '/'
  const { title, description, url, image, imageAlt, robots } = getPageMetadata(
    path,
    Object.hasOwn(pageMetadata, path) ? pageMetadata[path] : notFoundMetadata
  )
  const setMeta = (selector, attr, value) => {
    document.querySelector(selector)?.setAttribute(attr, value)
  }

  document.title = title
  setMeta('link[rel="canonical"]', 'href', url)
  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[name="robots"]', 'content', robots)
  for (const [field, value] of Object.entries({
    title,
    description,
    url,
    image,
    'image:alt': imageAlt
  })) {
    setMeta(`meta[property="og:${field}"]`, 'content', value)
    setMeta(`meta[name="twitter:${field}"]`, 'content', value)
  }
})

export default router
