import { useRef } from 'react'
import { Section } from '../components/layout/Section'
import { GlassCard } from '../components/ui/GlassCard'
import { Tag } from '../components/ui/Tag'
import { useCardTilt } from '../hooks/useCardTilt'

const groups = [
  { title: 'Backend', items: ['Node.js', 'Laravel', 'REST APIs', 'SSO / SAML', 'Performance tuning'] },
  { title: 'AI / Workflows', items: ['LLM/GenAI APIs', 'Job orchestration', 'BullMQ', 'Credit-based systems'] },
  { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Indexing', 'Stored procedures', 'Full-text search'] },
  { title: 'DevOps / Cloud', items: ['Docker', 'CI/CD', 'Redis', 'AWS S3', 'GCP'] },
  { title: 'Frontend', items: ['React', 'TypeScript', 'JavaScript'] },
]

function SkillTiltCard({ title, items }) {
  const ref = useRef(null)
  useCardTilt(ref)

  return (
    <div ref={ref} className="will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
      <GlassCard className="h-full p-6">
        <div className="text-sm font-semibold tracking-tight text-white">{title}</div>
        <div className="mt-4 flex flex-wrap gap-2">
          {items.map((it) => (
            <Tag key={it}>{it}</Tag>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}

export function Skills() {
  return (
    <div id="skills" className="scroll-mt-24 [perspective:1400px]" style={{ transformStyle: 'preserve-3d' }}>
      <Section className="py-16">
        <div>
          <p className="text-xs font-semibold tracking-tight text-white/70">Skills</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            A toolkit built for scale.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
            Cards pick up a little perspective from your cursor—subtle on purpose. Touch devices skip the tilt.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2" style={{ transformStyle: 'preserve-3d' }}>
          {groups.map((g) => (
            <SkillTiltCard key={g.title} title={g.title} items={g.items} />
          ))}
        </div>
      </Section>
    </div>
  )
}
