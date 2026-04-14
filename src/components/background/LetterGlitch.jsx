import { useEffect, useRef } from 'react'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function LetterGlitch({ className }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const stateRef = useRef({
    cols: 0,
    rows: 0,
    cell: 18,
    t: 0,
    seeds: [],
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))

    const resize = () => {
      const parent = canvas.parentElement
      const w = parent ? parent.clientWidth : window.innerWidth
      const h = parent ? parent.clientHeight : window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const s = stateRef.current
      s.cell = w < 640 ? 16 : 18
      s.cols = Math.ceil(w / s.cell)
      s.rows = Math.ceil(h / s.cell)
      s.seeds = Array.from({ length: s.cols * s.rows }, () => randInt(0, 9999))
    }

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const { cols, rows, cell, seeds } = stateRef.current
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // base haze
      ctx.globalAlpha = 1
      const g = ctx.createRadialGradient(120, 80, 0, 120, 80, 520)
      g.addColorStop(0, 'rgba(125, 240, 255, 0.14)')
      g.addColorStop(0.6, 'rgba(181, 255, 125, 0.08)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // glyph grid
      ctx.font = `${Math.max(12, Math.floor(cell * 0.72))}px "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`
      ctx.textBaseline = 'top'

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x
          const seed = seeds[i] ?? 0
          const pulse = Math.sin((seed + performance.now() * 0.002) * 0.9)
          const hot = pulse > 0.985

          if (!hot && (seed % 11 !== 0)) continue

          const ch = ALPHABET[(seed + (performance.now() * 0.02) | 0) % ALPHABET.length]
          const a = hot ? 0.22 : 0.08

          ctx.fillStyle = hot ? `rgba(181, 255, 125, ${a})` : `rgba(233, 231, 238, ${a})`
          ctx.fillText(ch, x * cell + 2, y * cell + 2)
        }
      }

      if (!prefersReduced) rafRef.current = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}

