import { Button } from '../ui/Button'
import { cn } from '../../lib/cn'

const items = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
]

export function Navbar({ className }) {
  return (
    <div className={cn('pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4', className)}>
      <nav className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-2 py-2 backdrop-blur-xl">
        <a
          href="#top"
          className="rounded-full px-3 py-2 text-sm font-semibold tracking-tight text-white/90 hover:bg-white/10"
        >
          TG
        </a>
        <div className="hidden h-6 w-px bg-white/10 sm:block" />
        <div className="hidden items-center gap-1 sm:flex">
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              className="rounded-full px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
            >
              {it.label}
            </a>
          ))}
        </div>
        <div className="ml-1 hidden h-6 w-px bg-white/10 sm:block" />
        <Button variant="ghost" as="a" href="#contact" className="ml-auto">
          Let’s connect
        </Button>
      </nav>
    </div>
  )
}

