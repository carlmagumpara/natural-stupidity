import { cn } from '../../utils/cn.js'

export function Label({ className, children, ...props }) {
  return (
    <label
      className={cn('block text-xs font-bold uppercase tracking-[0.14em] text-muted', className)}
      {...props}
    >
      {children}
    </label>
  )
}
