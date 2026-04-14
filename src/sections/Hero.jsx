import { useMemo, useRef } from 'react'
import { useCardTilt } from '../hooks/useCardTilt'
import { profile } from '../data/profile'
import { Section } from '../components/layout/Section'
import { GlassCard } from '../components/ui/GlassCard'
import { Button } from '../components/ui/Button'
import { Tag } from '../components/ui/Tag'
import { useElementSize } from '../hooks/useElementSize'
import { usePretextHeight } from '../hooks/usePretextHeight'

export function Hero() {
  const highlightsTiltRef = useRef(null)
  useCardTilt(highlightsTiltRef)

  const { ref, size } = useElementSize()

  const font = useMemo(() => {
    // Keep this synced with CSS font family. (Pretext expects canvas-style font shorthand.)
    return `600 16px "Sora"`
  }, [])

  const subH = usePretextHeight({
    text: profile.subheadline,
    font,
    lineHeight: 22,
    maxWidth: Math.max(0, size.width - 48),
  })

  return (
    <Section id="top" className="pt-28 pb-16">
      <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] shadow-[0_0_0_4px_rgba(181,255,125,0.12)]" />
            Available for roles and freelance
          </div>

          <h1 className="mt-6 text-balance text-5xl font-semibold leading-[0.96] tracking-[-0.04em] text-white sm:text-6xl">
            {profile.headline}
            <span className="text-white/55"> shipping scalable systems</span>
          </h1>

          <div ref={ref}>
            <p
              className="mt-5 max-w-2xl text-pretty text-base leading-6 text-white/75 sm:text-lg sm:leading-7"
              style={subH ? { minHeight: subH } : undefined}
            >
              {profile.subheadline}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button as="a" href="#projects">
              View work
            </Button>
            <Button as="a" href="#contact" variant="ghost">
              Let’s connect
            </Button>
            <div className="ml-0 mt-2 flex flex-wrap items-center gap-2 sm:ml-2 sm:mt-0">
              {profile.stack.slice(0, 6).map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>
        </div>

        <div
          ref={highlightsTiltRef}
          className="will-change-transform lg:h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <GlassCard className="h-full p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold tracking-tight text-white/90">Quick highlights</div>
                <div className="mt-2 text-sm text-white/60">{profile.location}</div>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                Systems • GenAI • Scale
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {profile.highlights.map((h) => (
                <div key={h.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xl font-semibold tracking-tight text-white">{h.value}</div>
                  <div className="mt-1 text-xs text-white/60">{h.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <Button as="a" href={profile.links.github} target="_blank" rel="noreferrer" variant="ghost">
                GitHub
              </Button>
              <Button as="a" href={profile.links.linkedin} target="_blank" rel="noreferrer" variant="ghost">
                LinkedIn
              </Button>
              <Button as="a" href={`mailto:${profile.links.email}`} variant="ghost">
                Email
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </Section>
  )
}

