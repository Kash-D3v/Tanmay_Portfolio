import { useEffect } from 'react'
import gsap from 'gsap'

const N = 18

/**
 * Comet / shooting-star style cursor trail (GSAP ticker + staggered lag).
 */
export function CursorTrail() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dots = []
    for (let i = 0; i < N; i++) {
      const el = document.createElement('div')
      el.setAttribute('aria-hidden', 'true')
      el.className = 'pointer-events-none fixed left-0 top-0 z-[90]'
      const t = N <= 1 ? 0 : i / (N - 1)
      const size = 4 + (1 - t) * 12
      const opacity = 0.08 + (1 - t) * 0.82

      if (i === 0) {
        Object.assign(el.style, {
          width: `${size + 6}px`,
          height: `${size + 6}px`,
          marginLeft: `${-(size + 6) / 2}px`,
          marginTop: `${-(size + 6) / 2}px`,
          borderRadius: '50%',
          opacity: String(Math.min(1, opacity + 0.08)),
          background:
            'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.95) 0%, rgba(181,255,125,0.85) 38%, rgba(125,240,255,0.45) 62%, transparent 72%)',
          boxShadow:
            '0 0 18px 4px rgba(181,255,125,0.45), 0 0 42px 10px rgba(125,240,255,0.22), 0 0 80px 20px rgba(125,240,255,0.08)',
          willChange: 'transform',
        })
      } else {
        const w = Math.max(3, size * 1.15)
        const h = Math.max(2, 2.5 + (1 - t) * 4)
        Object.assign(el.style, {
          width: `${w}px`,
          height: `${h}px`,
          marginLeft: `${-w / 2}px`,
          marginTop: `${-h / 2}px`,
          borderRadius: '999px',
          opacity: String(opacity * 0.75),
          background: `linear-gradient(90deg, rgba(181,255,125,${0.55 * (1 - t)}) 0%, rgba(125,240,255,${0.35 * (1 - t)}) 55%, transparent 100%)`,
          boxShadow: `0 0 ${8 + (1 - t) * 14}px rgba(125,240,255,${0.12 * (1 - t)})`,
          filter: `blur(${0.3 + t * 1.8}px)`,
          mixBlendMode: 'screen',
          willChange: 'transform',
        })
      }
      document.body.appendChild(el)
      dots.push(el)
    }

    const pos = Array.from({ length: N }, () => ({ x: window.innerWidth / 2, y: window.innerHeight / 2 }))
    let targetX = pos[0].x
    let targetY = pos[0].y

    const onMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const update = () => {
      pos[0].x += (targetX - pos[0].x) * 0.52
      pos[0].y += (targetY - pos[0].y) * 0.52
      for (let i = 1; i < N; i++) {
        const k = 0.22 + (i / N) * 0.12
        pos[i].x += (pos[i - 1].x - pos[i].x) * k
        pos[i].y += (pos[i - 1].y - pos[i].y) * k
      }

      for (let i = 0; i < N; i++) {
        if (i === 0) {
          gsap.set(dots[i], { x: pos[i].x, y: pos[i].y, rotation: 0 })
        } else {
          const ang = (Math.atan2(pos[i - 1].y - pos[i].y, pos[i - 1].x - pos[i].x) * 180) / Math.PI
          gsap.set(dots[i], { x: pos[i].x, y: pos[i].y, rotation: ang })
        }
      }
    }

    gsap.ticker.add(update)

    return () => {
      gsap.ticker.remove(update)
      window.removeEventListener('pointermove', onMove)
      dots.forEach((d) => d.remove())
    }
  }, [])

  return null
}
