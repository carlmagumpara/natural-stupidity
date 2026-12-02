import { Quote, RefreshCw } from 'lucide-react'
import { Badge } from './ui/Badge.jsx'
import { Button } from './ui/Button.jsx'

const TODAY = new Intl.DateTimeFormat(undefined, {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
}).format(new Date())

export function DailyDoseCard({ item, onReveal }) {
  return (
    <section className="surface-card p-5 sm:p-6" aria-labelledby="daily-heading">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">{TODAY}</p>
          <h2 id="daily-heading" className="mt-1 font-display text-2xl sm:text-3xl">
            Daily dose
          </h2>
        </div>
        <Quote size={26} className="shrink-0 text-line" aria-hidden="true" />
      </div>

      {item && (
        <blockquote
          key={item}
          className="animate-fade-up mt-4 min-h-[76px] font-display text-lg italic leading-snug text-ink sm:text-xl"
        >
          “{item}”
        </blockquote>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <Badge variant="neutral">Freshly misinterpreted</Badge>
        <Button variant="soft" size="sm" onClick={onReveal} leftIcon={RefreshCw}>
          Reveal another
        </Button>
      </div>
    </section>
  )
}
