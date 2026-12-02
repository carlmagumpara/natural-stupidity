import { BotOff, Globe2, LightbulbOff, LockKeyhole } from 'lucide-react'
import { Button } from '../components/ui/Button.jsx'

const PILLARS = [
  {
    icon: BotOff,
    title: 'Not an AI',
    body: 'There is no model here. No API key, no token, no inference. Just hand-written templates and a confident delivery.',
  },
  {
    icon: LightbulbOff,
    title: 'Wrong on purpose',
    body: 'The answers are designed to be funny, elaborate, and deeply unhelpful. Accuracy would be a bug.',
  },
  {
    icon: LockKeyhole,
    title: 'Local by default',
    body: 'Your questions and history stay in your browser. Nothing is sent to a server because there is no server.',
  },
  {
    icon: Globe2,
    title: 'Eight personalities',
    body: 'From overthinking to corporate jargon to NPC dialogue, there is a wrong answer for every mood.',
  },
]

export function AboutPage({ onNavigateHome }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">About</p>
        <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">
          The opposite of an <span className="italic text-accent">assistant</span>.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          Natural Stupidity is a parody of AI productivity tools. It looks like a polished assistant
          and behaves like someone who read the instructions backwards, then wrote a 40-page
          document about it.
        </p>
        <Button variant="primary" onClick={onNavigateHome} className="mt-7">
          Try being disappointed
        </Button>
      </header>

      <section className="mt-14 grid gap-4 sm:grid-cols-2" aria-label="What makes this app different">
        {PILLARS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="surface-card p-5 sm:p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Icon size={19} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-lg font-bold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 border-t border-line pt-10">
        <h2 className="font-display text-3xl sm:text-4xl">A note on honesty</h2>
        <div className="mt-4 max-w-2xl space-y-3 text-sm leading-relaxed text-muted">
          <p>
            The “fake analysis” section is explicitly labelled parody. It is not chain-of-thought,
            not a model, and not a real explanation of how the answer was produced. The answer is
            assembled by small, deliberately silly JavaScript functions running in your browser.
          </p>
          <p>
            The stupidity score is calculated locally from your chosen level, the selected mode, and
            how many tangents were added. It is a joke metric. Please do not use it for performance
            reviews.
          </p>
          <p>
            If you expected useful advice, the app would like to apologise, but it is currently in a
            meeting about whether apologies are necessary.
          </p>
        </div>
      </section>
    </div>
  )
}
