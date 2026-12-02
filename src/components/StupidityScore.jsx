import { getScoreLabel } from '../utils/score.js'
import { cn } from '../utils/cn.js'

export function StupidityScore({ score = 0, compact = false }) {
  const safe = Math.max(0, Math.min(100, Math.round(Number(score) || 0)))
  const band = getScoreLabel(safe)

  if (compact) {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-semibold',
          band.color,
        )}
        title="Locally calculated. Scientifically meaningless."
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        Stupidity score {safe}/100 · {band.label}
      </span>
    )
  }

  return (
    <div className="flex items-center gap-3.5 rounded-xl border border-line bg-paper/60 p-3 sm:gap-4 sm:p-4">
      <div
        className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full sm:h-16 sm:w-16"
        style={{ background: `conic-gradient(${band.track} ${safe * 3.6}deg, var(--color-line) 0deg)` }}
        role="img"
        aria-label={`Stupidity score ${safe} out of 100`}
      >
        <div className="flex h-[70%] w-[70%] items-center justify-center rounded-full bg-surface">
          <span className="font-display text-xl leading-none sm:text-2xl">{safe}</span>
        </div>
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
          Stupidity score
        </p>
        <p className={`mt-0.5 text-sm font-bold sm:text-base ${band.color}`}>{band.label}</p>
        <p className="mt-0.5 text-[11px] text-muted/80">
          Locally calculated. Scientifically meaningless.
        </p>
      </div>
    </div>
  )
}
