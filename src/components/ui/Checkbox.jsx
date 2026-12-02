import { cn } from '../../utils/cn.js'

export function Checkbox({ className, label, id, ...props }) {
  const input = (
    <input
      id={id}
      type="checkbox"
      className={cn(
        'h-4 w-4 shrink-0 cursor-pointer rounded border-line text-accent accent-accent',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
        className,
      )}
      {...props}
    />
  )

  if (!label) return input

  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-2 text-sm text-ink">
      {input}
      <span>{label}</span>
    </label>
  )
}
