import { cn } from '../../lib/cn'

export function GlassCard({ className, children, as: Comp = 'div', ...props }) {
  return (
    <Comp
      className={cn(
        'relative rounded-3xl border border-white/10 bg-white/[0.06] shadow-[var(--shadow)] backdrop-blur-xl',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl before:opacity-80',
        'before:[background:radial-gradient(700px_250px_at_20%_0%,rgba(125,240,255,0.18),transparent_60%),radial-gradient(700px_250px_at_90%_10%,rgba(181,255,125,0.14),transparent_62%)]',
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  )
}

