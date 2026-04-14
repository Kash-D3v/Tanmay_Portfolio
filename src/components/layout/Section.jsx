import { cn } from '../../lib/cn'

export function Section({ id, className, children }) {
  return (
    <section id={id} className={cn('relative mx-auto w-full max-w-6xl px-6', className)}>
      {children}
    </section>
  )
}

