import { History, Trash2, TriangleAlert } from 'lucide-react'
import { EmptyState } from '../components/EmptyState.jsx'
import { HistoryItem } from '../components/HistoryItem.jsx'
import { Button } from '../components/ui/Button.jsx'

export function HistoryPage({
  history = [],
  storageError = false,
  onOpenEntry,
  onCopyEntry,
  onDeleteEntry,
  onClear,
  onNavigateHome,
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Your archive of poor decisions
          </p>
          <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">
            Stupidity <span className="italic text-accent">history</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Every question you have asked and every answer that missed the point. Saved only on
            this device, for better or worse.
          </p>
        </div>

        {history.length > 0 && (
          <Button variant="danger" onClick={onClear} leftIcon={Trash2} className="self-start">
            Clear history
          </Button>
        )}
      </header>

      {storageError && (
        <div className="mt-8 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <TriangleAlert size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
          Local storage is unavailable in this browser. New entries will disappear when you
          refresh the page.
        </div>
      )}

      <div className="mt-10">
        {history.length === 0 ? (
          <EmptyState
            icon={History}
            title="Nothing to be embarrassed about yet"
            description="Your past answers will live here. Ask something on the home page to get started."
            actionLabel="Ask something unreasonable"
            onAction={onNavigateHome}
          />
        ) : (
          <>
            <p className="mb-4 text-xs font-semibold text-muted">
              {history.length} saved {history.length === 1 ? 'answer' : 'answers'} · newest first
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {history.map((entry) => (
                <HistoryItem
                  key={entry.id}
                  entry={entry}
                  onOpen={onOpenEntry}
                  onCopy={onCopyEntry}
                  onDelete={onDeleteEntry}
                />
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
