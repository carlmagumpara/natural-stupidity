import { useState } from 'react'
import { ChevronDown, EyeOff, ListTree } from 'lucide-react'
import { cn } from '../utils/cn.js'

export function FakeReasoning({
  analysis = [],
  tangents = [],
  steps = [],
  level = 50,
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen)
  const hasContent = analysis.length + tangents.length + steps.length > 0

  if (!hasContent) return null

  return (
    <div className="overflow-hidden rounded-xl border border-dashed border-line bg-paper/60">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-paper"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <ListTree size={16} className="shrink-0 text-muted" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-sm font-bold text-ink">Fake analysis</span>
            <span className="block truncate text-xs text-muted">
              Parody only — this is not real AI reasoning
            </span>
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <EyeOff size={14} className="text-muted/60" aria-hidden="true" />
          <ChevronDown
            size={16}
            className={cn('text-muted transition-transform', open && 'rotate-180')}
            aria-hidden="true"
          />
        </span>
      </button>

      {open && (
        <div className="animate-fade-up space-y-4 border-t border-dashed border-line px-4 py-4 sm:px-5">
          {analysis.length > 0 && (
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                Thought process, allegedly
              </p>
              <ol className="space-y-2">
                {analysis.map((item, index) => (
                  <li key={`${item}-${index}`} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {steps.length > 0 && (
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                Required paperwork ({steps.length} steps)
              </p>
              <ol className="space-y-1.5">
                {steps.map((item, index) => (
                  <li key={`${item}-${index}`} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="shrink-0 font-bold tabular-nums text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {tangents.length > 0 && (
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                Unrelated tangents
              </p>
              <ul className="space-y-1.5">
                {tangents.map((item, index) => (
                  <li
                    key={`${item}-${index}`}
                    className="flex gap-2 text-sm italic leading-relaxed text-muted"
                  >
                    <span aria-hidden="true" className="text-accent">
                      ↳
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {level >= 81 && (
            <p className="border-t border-dashed border-line pt-3 text-xs font-medium text-accent">
              Maximum stupidity protocol engaged. No further clarification available.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
