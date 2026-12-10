import { describe, it, expect } from 'vitest'
import { thumbSrc, mediumSrc, handleImageError } from '../galleryImages.js'

describe('galleryImages', () => {
  it('derives the -thumb variant from a .webp path', () => {
    expect(thumbSrc('/images/gallery/miles/01.webp')).toBe('/images/gallery/miles/01-thumb.webp')
  })

  it('derives the -900 variant from a .webp path', () => {
    expect(mediumSrc('/images/gallery/miles/01.webp')).toBe('/images/gallery/miles/01-900.webp')
  })

  it('leaves non-webp paths unchanged', () => {
    expect(thumbSrc('/images/photo.jpg')).toBe('/images/photo.jpg')
    expect(mediumSrc('/images/photo.jpg')).toBe('/images/photo.jpg')
  })

  it('handleImageError swaps a broken image for an inline placeholder', () => {
    const target = {}
    handleImageError({ target })
    expect(target.src).toMatch(/^data:image\/svg\+xml,/)
    expect(target.src).toContain('Image Coming Soon')
  })
})
