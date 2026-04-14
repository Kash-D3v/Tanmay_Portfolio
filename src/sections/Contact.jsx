import { Section } from '../components/layout/Section'
import { GlassCard } from '../components/ui/GlassCard'
import { Button } from '../components/ui/Button'
import { profile } from '../data/profile'

export function Contact() {
  return (
    <Section id="contact" className="py-16 pb-24">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xs font-semibold tracking-tight text-white/70">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Let’s build something reliable.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
            For roles or freelance work, the fastest way to reach Tanmay is email. GitHub and LinkedIn are available
            for more context—no phone number is shown for privacy.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as="a" href={`mailto:${profile.links.email}`}>
              Email
            </Button>
            <Button as="a" href={profile.links.github} target="_blank" rel="noreferrer" variant="ghost">
              GitHub
            </Button>
            <Button as="a" href={profile.links.linkedin} target="_blank" rel="noreferrer" variant="ghost">
              LinkedIn
            </Button>
          </div>
        </div>

        <GlassCard className="p-6">
          <div className="text-sm font-semibold tracking-tight text-white">Quick note</div>
          <p className="mt-3 text-sm leading-6 text-white/70">
            If you’re reaching out, include:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/70">
            <li>Role/project brief + timeline</li>
            <li>Scale expectations (users, traffic, workloads)</li>
            <li>Preferred stack and constraints</li>
          </ul>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-semibold tracking-tight text-white/70">Email</div>
            <a className="mt-1 block text-sm text-white hover:underline" href={`mailto:${profile.links.email}`}>
              {profile.links.email}
            </a>
          </div>
        </GlassCard>
      </div>

      <div className="mt-10 border-t border-white/10 pt-8 text-xs text-white/45">
        © {new Date().getFullYear()} {profile.name}. Built with React + Vite + Tailwind.
      </div>
    </Section>
  )
}

