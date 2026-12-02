import { useEffect, useState } from 'react'
import { History, Search, Trash2, TriangleAlert, X } from 'lucide-react'
import { EmptyState } from './EmptyState.jsx'
import { HistoryItem } from './HistoryItem.jsx'
import { Button } from './ui/Button.jsx'
import { Input } from './ui/Input.jsx'

export function HistorySidebar({
  open,
  onClose,
  history = [],
  onOpenEntry,
  onCopyEntry,
  onDeleteEntry,
  onClear,
  storageError = false,
}) {
  const [query, setQuery] = useState('')

  const search = query.trim().toLowerCase()
  const visible = search
    ? history.filter(
        (entry) =>
          entry.question?.toLowerCase().includes(search) ||
          entry.answer?.toLowerCase().includes(search) ||
          entry.mode?.toLowerCase().includes(search),
      )
    : history

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose?.()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 h-full w-full bg-ink/30 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close history panel"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Stupidity history"
        className="animate-slide-in absolute right-0 top-0 flex h-full w-full flex-col border-l border-line bg-paper shadow-2xl sm:max-w-md"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <History size={18} className="text-accent" aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl leading-none">History</h2>
              <p className="mt-1 text-[11px] text-muted">
                {history.length} {history.length === 1 ? 'question' : 'questions'} answered poorly
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close history panel">
            <X size={19} aria-hidden="true" />
          </Button>
        </div>

        {storageError && (
          <div className="m-4 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2.5 text-xs text-amber-800">
            <TriangleAlert size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            Local storage is unavailable. History will not survive a refresh.
          </div>
        )}

        {history.length > 0 && (
          <div className="space-y-3 border-b border-line px-5 py-3">
            <div className="relative">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search your history…"
                aria-label="Search history"
                className="py-2 pl-9 text-xs"
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-medium text-muted">
                Saved on this device only.
              </p>
              <Button variant="ghost" size="sm" onClick={onClear} leftIcon={Trash2}>
                Clear all
              </Button>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {history.length === 0 ? (
            <EmptyState
              icon={History}
              title="No history yet"
              description="Ask the app something deeply unreasonable. Your answers will collect here for posterity."
              compact
            />
          ) : visible.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No matching answers"
              description="Nothing in your history matches that search. Try a different word."
              compact
            />
          ) : (
            <ul className="space-y-2.5">
              {visible.map((entry) => (
                <HistoryItem
                  key={entry.id}
                  entry={entry}
                  compact
                  onOpen={onOpenEntry}
                  onCopy={onCopyEntry}
                  onDelete={onDeleteEntry}
                />
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-line px-5 py-3 text-center text-[11px] text-muted">
          Stored locally. Never sent anywhere. Unfortunately.
        </div>
      </aside>
    </div>
  )
}
