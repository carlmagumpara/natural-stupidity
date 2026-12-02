import { ArrowRight } from 'lucide-react'

export function HeroSection({ examples = [], onExampleClick }) {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 pb-8 pt-[10vh] text-center sm:pt-[14vh]">
      <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        Not an AI assistant
      </span>

      <h1 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
        Intelligence is <span className="italic text-accent">overrated</span>.
      </h1>

      <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
        Why solve a problem when you can create three more? Ask anything. Receive an answer that is
        technically a sentence and emotionally a disaster.
      </p>

      {examples.length > 0 && (
        <div className="mt-9 grid w-full gap-2 sm:grid-cols-2">
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => onExampleClick?.(example)}
              className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-left text-sm text-ink transition hover:border-accent/40 hover:bg-accent-soft/40"
            >
              <span className="min-w-0 truncate">{example}</span>
              <ArrowRight
                size={15}
                className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
