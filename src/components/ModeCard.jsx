import { Check } from 'lucide-react'
import { Badge } from './ui/Badge.jsx'
import { cn } from '../utils/cn.js'

export function ModeCard({ mode, active = false, onClick, detailed = false, dense = false }) {
  const Icon = mode.icon

  return (
    <button
      type="button"
      onClick={() => onClick?.(mode.id)}
      aria-pressed={active}
      className={cn(
        'group relative flex h-full flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper',
        'hover:-translate-y-0.5 hover:shadow-md',
        active
          ? 'border-accent bg-accent-soft shadow-sm'
          : 'border-line bg-surface hover:border-ink/30',
        detailed && 'p-5',
        dense && 'gap-2 p-2.5',
      )}
    >
      <div className="flex w-full items-start justify-between gap-2">
        <span
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl transition-colors',
            active ? 'bg-accent text-white' : 'bg-paper text-ink group-hover:bg-ink group-hover:text-white',
          )}
        >
          <Icon size={19} aria-hidden="true" />
        </span>
        {active && (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white">
            <Check size={14} aria-hidden="true" />
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className={cn('font-bold text-ink', dense ? 'text-xs' : 'text-sm sm:text-base')}>
          {mode.name}
        </h3>
        {!dense && <p className="mt-1 text-xs leading-relaxed text-muted">{mode.shortDescription}</p>}
        {detailed && <p className="mt-3 text-sm leading-relaxed text-muted">{mode.description}</p>}
      </div>

      {!dense && (
        <Badge variant={active ? 'accent' : 'neutral'} className="mt-1">
          {mode.tag}
        </Badge>
      )}
    </button>
  )
}
