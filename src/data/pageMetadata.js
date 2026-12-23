export const SITE_ORIGIN = 'https://lakshmanp.com'
const DEFAULT_SHARE_IMAGE = '/og-image.png'

export const pageMetadata = {
  '/': {
    title: 'Lakshman Patel | Full Stack AI Engineer',
    description:
      'Lakshman Patel — Full Stack AI Engineer in Bengaluru. Creator of GraphDone, GrayCodeAI and Lean Prover. Python, TypeScript, Go, Vue & React.',
    ogImage: DEFAULT_SHARE_IMAGE,
    imageAlt: 'Lakshman Patel — Full Stack AI Engineer'
  },
  '/lab': {
    title: 'Engineering Lab | Lakshman Patel',
    description:
      'Explore engineering case studies on AI agents and autonomous tractors. Try interactive workflows, architecture diagrams and a local terminal.',
    ogImage: DEFAULT_SHARE_IMAGE
  },
  '/gallery': {
    title: 'Project Gallery | Lakshman Patel',
    description: 'Explore all 30+ projects with detailed image galleries and screenshots.',
    ogImage: '/og-gallery.png'
  },
  '/creations': {
    title: 'Projects & Creations | Lakshman Patel',
    description:
      'Explore 30+ open source projects and proof-of-concept implementations by Lakshman Patel.',
    ogImage: '/og-creations.png'
  },
  '/blog': {
    title: 'Journey | Lakshman Patel',
    description:
      'From Monarch Tractor to a layoff on Nov 12, 2025 — and the AI-powered building sprint that followed. The real story.',
    ogImage: '/og-blog.png'
  }
}

export const notFoundMetadata = {
  title: '404 - Page Not Found | Lakshman Patel',
  description: 'The page you are looking for does not exist.',
  ogImage: DEFAULT_SHARE_IMAGE,
  imageAlt: pageMetadata['/'].imageAlt,
  robots: 'noindex'
}

/**
 * @param {string} path
 * @param {{title: string, description: string, ogImage: string, imageAlt?: string, robots?: string}} page
 */
export function getPageMetadata(path, page) {
  return {
    title: page.title,
    description: page.description,
    url: SITE_ORIGIN + path,
    image: new URL(page.ogImage, SITE_ORIGIN).href,
    imageAlt: page.imageAlt ?? page.title,
    robots: page.robots ?? 'index, follow'
  }
}
