import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experience } from '../data/experience'

gsap.registerPlugin(ScrollTrigger)

function storyTitle(star) {
  const raw = star.situation.replace(/\s+/g, ' ').trim()
  if (!raw) return 'Impact'
  const sentence = raw.split(/(?<=[.!?])\s+/)[0] || raw
  return sentence.length > 96 ? `${sentence.slice(0, 93)}…` : sentence
}

function InitiativeList({ job }) {
  return (
    <>
      <p className="text-xs font-semibold tracking-tight text-white/55">Initiatives</p>
      <div className="mt-3 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
        {job.star.map((s, idx) => (
          <details key={idx} className="group px-4 py-3 first:rounded-t-2xl last:rounded-b-2xl">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold tracking-tight text-white/90">{storyTitle(s)}</div>
                  <div className="mt-1 text-xs leading-5 text-white/50">
                    Initiative {idx + 1} of {job.star.length}
                  </div>
                </div>
                <div className="shrink-0 text-sm font-medium leading-6 text-[color:var(--accent)] sm:max-w-[40%] sm:text-right">
                  {s.result}
                </div>
              </div>
              <div className="mt-2 text-xs text-white/45 group-open:hidden">Tap to expand</div>
            </summary>

            <div className="mt-4 space-y-4 border-t border-white/10 pt-4 text-sm leading-6 text-white/72">
              <div>
                <div className="text-xs font-semibold tracking-tight text-white/55">Situation</div>
                <p className="mt-1">{s.situation}</p>
              </div>
              <div>
                <div className="text-xs font-semibold tracking-tight text-white/55">Task</div>
                <p className="mt-1">{s.task}</p>
              </div>
              <div>
                <div className="text-xs font-semibold tracking-tight text-white/55">Action</div>
                <p className="mt-1">{s.action}</p>
              </div>
              <div>
                <div className="text-xs font-semibold tracking-tight text-white/55">Result</div>
                <p className="mt-1 text-white/85">{s.result}</p>
              </div>
            </div>
          </details>
        ))}
      </div>
    </>
  )
}

function ExperienceScene({ job }) {
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const titleWrapRef = useRef(null)
  const roleRef = useRef(null)
  const companyRef = useRef(null)
  const locRef = useRef(null)
  const trackOuterRef = useRef(null)
  const innerTrackRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const pin = pinRef.current
    const titleWrap = titleWrapRef.current
    const roleEl = roleRef.current
    const companyEl = companyRef.current
    const locEl = locRef.current
    const trackOuter = trackOuterRef.current
    const inner = innerTrackRef.current
    if (!root || !pin || !titleWrap || !roleEl || !companyEl || !locEl || !trackOuter || !inner) return

    const refresh = () => ScrollTrigger.refresh()
    const scrollMax = () => Math.max(0, inner.scrollHeight - trackOuter.clientHeight)

    const ctx = gsap.context(() => {
      const startPad = Math.min(window.innerHeight * 0.18, 140)
      gsap.set(titleWrap, { paddingTop: startPad, paddingBottom: 12 })
      gsap.set(locEl, { autoAlpha: 1, height: 'auto' })

      const roleStart = getComputedStyle(roleEl).fontSize
      const companyStart = getComputedStyle(companyEl).fontSize
      gsap.set(roleEl, { fontSize: roleStart })
      gsap.set(companyEl, { fontSize: companyStart })

      gsap.set(inner, { y: Math.min(160, window.innerHeight * 0.22), opacity: 0, filter: 'blur(12px)' })

      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 0.72 + scrollMax())}`,
            scrub: 0.65,
            pin: pin,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        .to(
          titleWrap,
          {
            paddingTop: 14,
            paddingBottom: 10,
            duration: 0.22,
          },
          0,
        )
        .to(
          roleEl,
          {
            fontSize: '1.35rem',
            lineHeight: 1.2,
            duration: 0.22,
          },
          0,
        )
        .to(
          companyEl,
          {
            fontSize: '0.98rem',
            lineHeight: 1.35,
            duration: 0.22,
          },
          0,
        )
        .to(locEl, { autoAlpha: 0, height: 0, marginTop: 0, duration: 0.15 }, 0.06)
        .to(
          inner,
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.2,
          },
          0.05,
        )
        .to(
          inner,
          {
            y: () => -scrollMax(),
            duration: 0.58,
            ease: 'none',
          },
          0.28,
        )
    }, root)

    requestAnimationFrame(refresh)
    window.addEventListener('load', refresh)
    const ro = new ResizeObserver(refresh)
    ro.observe(pin)
    ro.observe(inner)

    return () => {
      window.removeEventListener('load', refresh)
      ro.disconnect()
      ctx.revert()
    }
  }, [job.company])

  return (
    <div ref={rootRef} className="relative">
      <div
        ref={pinRef}
        className="relative flex h-[100dvh] max-h-[100dvh] w-full flex-col overflow-hidden bg-white/[0.03] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(95%_50%_at_50%_0%,rgba(125,240,255,0.1),transparent_58%),radial-gradient(75%_45%_at_90%_100%,rgba(181,255,125,0.08),transparent_55%)] opacity-80" />

        <header
          ref={titleWrapRef}
          className="relative z-20 shrink-0 border-b border-white/10 bg-white/[0.08] px-6 shadow-[0_8px_40px_rgba(0,0,0,0.15)] backdrop-blur-xl will-change-transform"
        >
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/40">Role</p>
          <h3
            ref={roleRef}
            className="mt-2 max-w-[95vw] font-semibold tracking-[-0.04em] text-white will-change-transform sm:max-w-4xl"
            style={{ fontSize: 'clamp(2rem, 6.5vw, 3.75rem)' }}
          >
            {job.role}
          </h3>
          <p
            ref={companyRef}
            className="mt-2 max-w-3xl font-medium tracking-tight text-white/45 will-change-transform"
            style={{ fontSize: 'clamp(1.15rem, 3.5vw, 2.25rem)' }}
          >
            {job.company}
          </p>
          <p ref={locRef} className="mt-2 font-mono text-xs text-white/35 sm:text-sm">
            {job.location}
          </p>
          <div className="mt-4 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/70">
            {job.dates}
          </div>
        </header>

        <div ref={trackOuterRef} className="relative z-10 min-h-0 flex-1 overflow-hidden">
          <div ref={innerTrackRef} className="will-change-transform px-6 pb-12 pt-6">
            <p className="text-xs font-semibold tracking-tight text-white/55">Stack</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {job.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/75"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <InitiativeList job={job} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ExperienceSceneStatic({ job }) {
  return (
    <div className="relative border-t border-white/10 py-14 first:border-t-0">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Role</p>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{job.role}</h3>
        <p className="mt-2 text-xl text-white/50 sm:text-2xl">{job.company}</p>
        <p className="mt-2 text-sm text-white/40">{job.location}</p>
        <span className="mt-4 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/70">
          {job.dates}
        </span>
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl">
          <p className="text-xs font-semibold tracking-tight text-white/55">Stack</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {job.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/75"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="mt-8">
            <InitiativeList job={job} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function Experience() {
  const [reduceMotion, setReduceMotion] = useState(false)

  useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <section id="experience" className="scroll-mt-24">
      <div className="relative mx-auto w-full max-w-6xl px-6 py-16">
        <p className="text-xs font-semibold tracking-tight text-white/70">Experience</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Roles and outcomes</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
          The role and company settle into a fixed header; keep scrolling and the body scrolls up underneath—like a
          page with a sticky title bar.
        </p>
      </div>

      <div className="w-full">
        {experience.map((job) =>
          reduceMotion ? (
            <ExperienceSceneStatic key={job.company} job={job} />
          ) : (
            <ExperienceScene key={job.company} job={job} />
          ),
        )}
      </div>
    </section>
  )
}
