import { cn } from '../../utils/cn.js'

export function Input({ className, invalid = false, ...props }) {
  return (
    <input
      className={cn(
        'w-full min-w-0 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted/70',
        'transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20',
        'disabled:cursor-not-allowed disabled:opacity-60',
        invalid && 'border-red-400 focus:border-red-500 focus:ring-red-500/20',
        className,
      )}
      {...props}
    />
  )
}
