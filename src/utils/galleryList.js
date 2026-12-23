import { shallowRef } from 'vue'

/**
 * The homepage gallery's projects, loaded when first needed and kept between visits. The page is
 * hundreds of pixels shorter without them, so load them before opening it partway down.
 */
export const gallery = shallowRef(
  /** @type {typeof import('@/data/gallery.js').galleryProjects} */ ([])
)

export async function loadGallery() {
  const { galleryProjects } = await import('@/data/gallery.js')
  gallery.value = galleryProjects
}
