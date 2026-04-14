import { cn } from '../../lib/cn'

export function Button({ className, variant = 'primary', as: Comp = 'a', ...props }) {
  const styles =
    variant === 'primary'
      ? 'bg-[color:var(--accent)] text-black hover:brightness-95'
      : variant === 'ghost'
        ? 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
        : 'bg-white/10 text-white hover:bg-white/15'

  return (
    <Comp
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium tracking-tight',
        'transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30',
        styles,
        className,
      )}
      {...props}
    />
  )
}

