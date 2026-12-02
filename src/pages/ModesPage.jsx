import { ModeCard } from '../components/ModeCard.jsx'
import { MODES } from '../constants/modes.js'

const STEPS = [
  {
    title: 'We parse your question',
    body: 'A few local rules extract the subject and guess what you meant. The guess is usually wrong on purpose.',
  },
  {
    title: 'Your mode sets the personality',
    body: 'Each mode has its own set of templates, from corporate jargon to quest dialogue.',
  },
  {
    title: 'The slider adds chaos',
    body: 'Higher levels add more tangents, more fake reasoning, and a growing distrust of punctuation.',
  },
  {
    title: 'A score is invented',
    body: 'The stupidity score is a playful local calculation. It measures nothing except our commitment to the bit.',
  },
]

export function ModesPage({ activeMode, onSelect }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
          Choose your flavour of wrong
        </p>
        <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">
          Eight ways to be <span className="italic text-accent">unhelpful</span>.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          Every mode is a distinct personality with its own templates and terrible instincts.
          Switch modes at any time — the app will happily answer the same question in a completely
          different, equally unhelpful way.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MODES.map((mode) => (
          <ModeCard
            key={mode.id}
            mode={mode}
            detailed
            active={mode.id === activeMode}
            onClick={onSelect}
          />
        ))}
      </div>

      <section className="surface-card mt-14 p-6 sm:p-8" aria-labelledby="how-heading">
        <h2 id="how-heading" className="font-display text-3xl sm:text-4xl">
          How the nonsense is made
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          No model, no API, no cloud. Just templates, randomness, and a locally calculated amount
          of confidence.
        </p>

        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t-2 border-accent pt-4">
              <span className="font-display text-3xl text-accent/60">0{index + 1}</span>
              <h3 className="mt-2 text-sm font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
