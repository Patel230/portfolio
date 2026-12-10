import { prefersReducedMotion } from './motion.js'

/**
 * v-tilt — pointer-tracked 3D tilt for cards.
 *
 * Usage: v-tilt (7deg default) or v-tilt="4" / v-tilt="{ max: 5 }".
 * Sets --mx/--my (also used for the glare highlight in style.css) and a
 * perspective transform on pointermove; eases back on leave. Disabled
 * entirely for reduced motion and coarse pointers (touch).
 */
export const vTilt = {
  mounted(el, binding) {
    if (prefersReducedMotion()) return
    if (!window.matchMedia?.('(pointer: fine)').matches) return

    const max = typeof binding.value === 'number' ? binding.value : (binding.value?.max ?? 7)

    el.classList.add('tilt-card')

    let raf = 0
    const onMove = e => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        const px = (e.clientX - rect.left) / rect.width
        const py = (e.clientY - rect.top) / rect.height
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
        el.style.transition = 'transform 0.08s ease-out'
        el.style.transform =
          `perspective(900px) rotateX(${((0.5 - py) * 2 * max).toFixed(2)}deg) ` +
          `rotateY(${((px - 0.5) * 2 * max).toFixed(2)}deg)`
      })
    }

    const onLeave = () => {
      cancelAnimationFrame(raf)
      el.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
      el.style.transform = ''
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)

    el._tiltCleanup = () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      el.style.transform = ''
    }
  },
  unmounted(el) {
    el._tiltCleanup?.()
  }
}
