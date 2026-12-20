import { createRouter, createWebHistory } from 'vue-router'
import { getPageMetadata, notFoundMetadata, pageMetadata } from '@/data/pageMetadata.js'
import { scrollBehavior as motionScrollBehavior } from '@/utils/motion.js'

// Prevent browser from interfering with Vue Router's scroll management
if (typeof window !== 'undefined' && 'scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue')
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

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (
      to.path === from.path &&
      !to.hash &&
      ['Creations', 'Gallery'].includes(String(to.name))
    ) {
      return false
    } else if (to.hash) {
      return {
        el: to.hash,
        top: Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0,
        behavior: motionScrollBehavior()
      }
    } else {
      return { top: 0 }
    }
  }
})

// Keep per-route meta tags in sync after client navigation
router.afterEach((to, _from, failure) => {
  if (failure) return

  const path = to.path.replace(/\/$/, '') || '/'
  const { title, description, url, image, imageAlt } = getPageMetadata(
    path,
    Object.hasOwn(pageMetadata, path) ? pageMetadata[path] : notFoundMetadata
  )
  const setMeta = (selector, attr, value) => {
    document.querySelector(selector)?.setAttribute(attr, value)
  }

  document.title = title
  setMeta('link[rel="canonical"]', 'href', url)
  setMeta('meta[name="description"]', 'content', description)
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
