import { cn } from '../../utils/cn.js'

export function TextArea({ className, invalid = false, rows = 3, ...props }) {
  return (
    <textarea
      rows={rows}
      className={cn(
        'block w-full min-w-0 resize-y rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-muted/70',
        'transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20',
        'disabled:cursor-not-allowed disabled:opacity-60',
        invalid && 'border-red-400 focus:border-red-500 focus:ring-red-500/20',
        className,
      )}
      {...props}
    />
  )
}
