import { MODES } from '../constants/modes.js'
import { cn } from '../utils/cn.js'
import { ModeCard } from './ModeCard.jsx'

export function ModeSelector({ activeMode, onSelect, showHeading = true, dense = false }) {
  return (
    <section id="modes" aria-labelledby="modes-heading">
      {showHeading && (
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Pick your flavour of wrong
            </p>
            <h2 id="modes-heading" className="mt-1 font-display text-3xl sm:text-4xl">
              Stupidity modes
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Choose a personality. Each one misunderstands the world in its own special way.
          </p>
        </div>
      )}

      <div className={cn('grid gap-2', dense ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4')}>
        {MODES.map((mode) => (
          <ModeCard
            key={mode.id}
            mode={mode}
            active={mode.id === activeMode}
            onClick={onSelect}
            dense={dense}
          />
        ))}
      </div>
    </section>
  )
}
