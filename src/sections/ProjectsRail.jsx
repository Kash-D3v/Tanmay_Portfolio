import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Section } from '../components/layout/Section'
import { projects } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

export function ProjectsRail() {
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const trackRef = useRef(null)
  const railRef = useRef(null)

  const cards = useMemo(() => projects, [])

  useEffect(() => {
    const root = rootRef.current
    const pin = pinRef.current
    const track = trackRef.current
    const rail = railRef.current
    if (!root || !pin || !track || !rail) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const mm = gsap.matchMedia()
    const q = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'

    mm.add(q, () => {
      const getTotalX = () => Math.max(0, track.scrollWidth - rail.clientWidth)

      const tween = gsap.to(track, {
        x: () => -getTotalX(),
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${Math.max(1, getTotalX())}`,
          scrub: 0.55,
          pin: pin,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      const refresh = () => ScrollTrigger.refresh()
      requestAnimationFrame(refresh)
      window.addEventListener('load', refresh)
      const ro = new ResizeObserver(refresh)
      ro.observe(track)
      ro.observe(rail)

      return () => {
        window.removeEventListener('load', refresh)
        ro.disconnect()
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })

    mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
      gsap.set(track, { clearProps: 'transform' })
      return () => {}
    })

    return () => mm.revert()
  }, [])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    const onWheel = (e) => {
      if (window.innerWidth < 1024) return
      if (!rail.contains(e.target)) return
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return
      e.preventDefault()
      e.stopPropagation()
      window.scrollBy(0, e.deltaY)
    }

    rail.addEventListener('wheel', onWheel, { passive: false })
    return () => rail.removeEventListener('wheel', onWheel)
  }, [])

  return (
    <div id="projects" className="scroll-mt-24">
      <Section className="py-16 pb-8">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--accent2)]">
          Projects
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Gallery</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">
          Wide screens: vertical scroll drives a horizontal pass—each slide is almost a full viewport. Smaller widths:
          swipe the row.
        </p>
      </Section>

      <div ref={rootRef} className="relative">
        <div ref={pinRef} className="relative min-h-[100dvh] w-full overflow-hidden">
          <div
            ref={railRef}
            className="flex h-[min(100dvh,900px)] w-full overflow-x-auto overflow-y-hidden overscroll-y-none lg:overflow-hidden lg:overscroll-x-none"
          >
            <div
              ref={trackRef}
              className="flex h-full flex-nowrap gap-4 px-4 will-change-transform sm:gap-5 sm:px-5 lg:px-[max(16px,calc((100vw-100vw*0.92)/2))]"
            >
              {cards.map((p, i) => (
                <article
                  key={p.name}
                  className="flex h-full w-[min(92vw,1100px)] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-white/12 bg-[linear-gradient(165deg,rgba(255,255,255,0.12),rgba(255,255,255,0.04))] shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:snap-none"
                >
                  <div className="flex shrink-0 items-end justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8 sm:py-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                        {String(i + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
                      </p>
                      <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
                        {p.name}
                      </h3>
                      <p className="mt-2 font-mono text-sm text-[color:var(--accent2)]/90">{p.kind}</p>
                    </div>
                  </div>

                  <div className="min-h-0 flex-1 overflow-y-hidden overflow-x-hidden px-6 py-6 sm:px-8 sm:py-8">
                    <ul className="flex flex-wrap gap-2" role="list">
                      {p.metrics.map((m) => (
                        <li
                          key={m}
                          className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-xs font-medium text-white/80"
                        >
                          {m}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 space-y-5 text-base leading-7 text-white/72">
                      <p>
                        <span className="font-medium text-white/85">Shipped — </span>
                        {p.star.action}
                      </p>
                      <p className="border-l-2 border-[color:var(--accent)]/80 pl-4 text-white/80">
                        <span className="font-medium text-white">Outcome — </span>
                        {p.star.result}
                      </p>
                    </div>

                    <details className="group mt-8 border border-white/10 bg-white/[0.05]">
                      <summary className="cursor-pointer list-none px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">+ Situation and task</span>
                        <span className="hidden group-open:inline">− Hide</span>
                      </summary>
                      <div className="space-y-4 border-t border-white/10 px-4 py-4 text-sm leading-7 text-white/65">
                        <p>{p.star.situation}</p>
                        <p>{p.star.task}</p>
                      </div>
                    </details>

                    <div className="mt-8 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/55"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Section className="py-8 pb-16">
        <p className="text-xs text-white/45">Under 1024px wide, use horizontal swipe on the gallery above.</p>
      </Section>
    </div>
  )
}
