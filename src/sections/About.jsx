import { useRef } from 'react'
import { Section } from '../components/layout/Section'
import { useCardTilt } from '../hooks/useCardTilt'
import { GlassCard } from '../components/ui/GlassCard'
import { profile } from '../data/profile'

export function About() {
  const stackTiltRef = useRef(null)
  useCardTilt(stackTiltRef)

  return (
    <Section id="about" className="py-16">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold tracking-tight text-white/70">About</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Engineering that stays fast as you scale.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/70">
            Tanmay is a full-stack developer focused on backend and AI-powered platforms. He’s strongest when
            translating vague requirements into production architectures: clear boundaries, resilient pipelines, and
            measurable performance outcomes.
          </p>
        </div>

        <div ref={stackTiltRef} className="will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
          <GlassCard className="p-6">
            <div className="text-xs font-semibold tracking-tight text-white/70">Core stack</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </Section>
  )
}

