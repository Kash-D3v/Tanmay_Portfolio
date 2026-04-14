import { useEffect } from 'react'
import gsap from 'gsap'

/**
 * Cursor-driven 3D tilt (same feel as Skills). Uses window pointermove; resets when pointer leaves the card.
 */
export function useCardTilt(cardRef) {
  useEffect(() => {
    const el = cardRef.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse) return

    gsap.set(el, { transformPerspective: 960 })
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.55, ease: 'power3.out' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.55, ease: 'power3.out' })

    const reset = () => {
      rx(0)
      ry(0)
    }

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const inside =
        e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
      if (!inside) {
        reset()
        return
      }
      const nx = (e.clientX - r.left) / r.width - 0.5
      const ny = (e.clientY - r.top) / r.height - 0.5
      rx(-ny * 7)
      ry(nx * 9)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      reset()
    }
  }, [])
}
