import { Gauge } from 'lucide-react'
import { getLevelBand, LEVEL_BANDS } from '../constants/levels.js'
import { Badge } from './ui/Badge.jsx'
import { Checkbox } from './ui/Checkbox.jsx'
import { Label } from './ui/Label.jsx'

export function StupiditySlider({
  value,
  onChange,
  autoExpandAnalysis = false,
  onAutoExpandChange,
}) {
  const safeValue = Math.max(1, Math.min(100, Number(value) || 1))
  const band = getLevelBand(safeValue)
  const track = `linear-gradient(to right, ${band.track} 0%, ${band.track} ${safeValue}%, var(--color-line) ${safeValue}%, var(--color-line) 100%)`

  return (
    <section className="surface-card p-5 sm:p-6" aria-labelledby="slider-heading">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Gauge size={17} className="text-accent" aria-hidden="true" />
            <Label htmlFor="stupidity-slider" id="slider-heading">
              Stupidity level
            </Label>
          </div>
          <p className="mt-2 text-sm font-semibold text-ink">{band.label}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted">{band.description}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span className={`font-display text-5xl leading-none ${band.color}`}>{safeValue}</span>
          <Badge variant="neutral" className="mt-1">
            / 100
          </Badge>
        </div>
      </div>

      <input
        id="stupidity-slider"
        type="range"
        min="1"
        max="100"
        step="1"
        value={safeValue}
        onChange={(event) => onChange(Number(event.target.value))}
        className="stupidity-range"
        style={{ background: track }}
        aria-valuetext={`${safeValue} out of 100 — ${band.label}`}
      />

      <div className="mt-3 flex justify-between gap-1">
        {LEVEL_BANDS.map((item) => (
          <button
            key={item.max}
            type="button"
            onClick={() => onChange(item.max)}
            aria-label={`Set stupidity level to ${item.max}: ${item.label}`}
            className={`flex flex-col items-center gap-1 text-center text-[10px] font-semibold transition-colors sm:text-[11px] ${
              band.max === item.max ? 'text-ink' : 'text-muted/60 hover:text-ink'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <p className="text-[11px] text-muted">Changes apply to your next answer.</p>
        <Checkbox
          id="auto-expand-analysis"
          label="Expand fake analysis"
          checked={autoExpandAnalysis}
          onChange={(event) => onAutoExpandChange?.(event.target.checked)}
        />
      </div>
    </section>
  )
}
