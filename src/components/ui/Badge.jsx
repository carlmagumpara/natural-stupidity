import { cn } from '../../utils/cn.js'

const VARIANTS = {
  neutral: 'border-line bg-paper text-muted',
  accent: 'border-accent/20 bg-accent-soft text-accent-hover',
  ink: 'border-ink bg-ink text-white',
  success: 'border-emerald-500/20 bg-emerald-50 text-emerald-700',
}

export function Badge({ variant = 'neutral', className, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide',
        VARIANTS[variant] ?? VARIANTS.neutral,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
