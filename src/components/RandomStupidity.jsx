import { Dices, RefreshCw, Shuffle } from 'lucide-react'
import { Badge } from './ui/Badge.jsx'
import { Button } from './ui/Button.jsx'

export function RandomStupidity({ item, onGenerate }) {
  return (
    <section className="surface-card relative overflow-hidden p-5 sm:p-6" aria-labelledby="random-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl"
      />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Dices size={17} className="text-accent" aria-hidden="true" />
            <h2 id="random-heading" className="font-display text-2xl sm:text-3xl">
              Random stupidity
            </h2>
          </div>
          <p className="mt-1 text-xs text-muted">No prompt. No judgement. No useful information.</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onGenerate}
          aria-label="Generate another random thought"
          title="Another random thought"
        >
          <RefreshCw size={17} aria-hidden="true" />
        </Button>
      </div>

      {item && (
        <div
          key={item.text}
          className="animate-pop relative mt-4 rounded-xl border border-line bg-paper/70 p-4"
        >
          <Badge variant="accent">{item.category}</Badge>
          <p className="mt-3 font-display text-xl leading-snug text-ink sm:text-2xl">
            “{item.text}”
          </p>
        </div>
      )}

      <Button
        variant="dark"
        size="lg"
        fullWidth
        leftIcon={Shuffle}
        onClick={onGenerate}
        className="relative mt-4"
      >
        Make Me Dumber
      </Button>
    </section>
  )
}
