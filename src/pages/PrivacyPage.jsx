import { Database, HardDriveDownload, ServerOff } from 'lucide-react'
import { Button } from '../components/ui/Button.jsx'

const SECTIONS = [
  {
    icon: ServerOff,
    title: 'No backend, no data collection',
    body: 'There is no server API to receive your questions. Response generation happens entirely in your browser with local JavaScript.',
  },
  {
    icon: Database,
    title: 'What is stored locally',
    body: 'Your preferred mode, stupidity level, and recent answers are saved in your browser’s localStorage under keys prefixed with “natural-stupidity:”. You can clear them from the History page at any time.',
  },
  {
    icon: HardDriveDownload,
    title: 'Storage limits and failures',
    body: 'History is capped at 60 entries. If localStorage is unavailable or full, the app keeps working without persistence and shows a warning instead of failing.',
  },
]

export function PrivacyPage({ onNavigateHome, onNavigateHistory }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Privacy</p>
        <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">
          We barely know <span className="italic text-accent">anything</span>.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          Short version: your questions stay on your device, and the app has no way to send them
          anywhere. Long version below.
        </p>
      </header>

      <section className="mt-10 space-y-4">
        {SECTIONS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="surface-card flex gap-4 p-5 sm:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper text-accent">
              <Icon size={19} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-bold">{title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-10 border-t border-line pt-8">
        <h2 className="font-display text-3xl">Third parties</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          The interface loads fonts from Google Fonts. That request may reveal your IP address to
          Google, as with most websites using web fonts. There are no analytics scripts, trackers,
          advertising pixels, or external AI services in this app.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          If you copy or share an answer, the browser handles that action directly. The app does not
          receive a copy of what you shared.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button variant="secondary" onClick={onNavigateHistory}>
          Manage history
        </Button>
        <Button variant="ghost" onClick={onNavigateHome}>
          Back to the nonsense
        </Button>
      </div>
    </div>
  )
}
