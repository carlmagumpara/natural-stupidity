import { Copy, RotateCcw, Trash2 } from 'lucide-react'
import { getMode } from '../constants/modes.js'
import { Badge } from './ui/Badge.jsx'
import { truncate } from '../utils/question.js'

function relativeTime(timestamp) {
  const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60_000))
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

export function HistoryItem({ entry, onOpen, onCopy, onDelete, compact = false }) {
  const mode = getMode(entry.mode)
  const ModeIcon = mode.icon

  return (
    <li className="group rounded-xl border border-line bg-surface p-3 transition hover:border-ink/25 hover:shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <Badge variant="neutral">
            <ModeIcon size={11} aria-hidden="true" />
            {mode.name}
          </Badge>
          <span className="shrink-0 text-[11px] font-medium text-muted">
            {relativeTime(entry.createdAt)}
          </span>
        </div>
        <span className="shrink-0 text-[11px] font-bold text-accent">{entry.score}/100</span>
      </div>

      <p className="mt-2 truncate text-sm font-semibold text-ink" title={entry.question}>
        {entry.question || 'No question'}
      </p>
      <p className={`mt-1 text-xs leading-relaxed text-muted ${compact ? 'line-clamp-2' : 'line-clamp-3'}`}>
        {entry.answer}
      </p>

      <div className="mt-3 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onOpen?.(entry)}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-bold text-ink transition hover:bg-paper"
        >
          <RotateCcw size={13} aria-hidden="true" />
          Reopen
        </button>
        <button
          type="button"
          onClick={() => onCopy?.(entry)}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-bold text-muted transition hover:bg-paper hover:text-ink"
        >
          <Copy size={13} aria-hidden="true" />
          Copy
        </button>
        <button
          type="button"
          onClick={() => onDelete?.(entry.id)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-bold text-muted transition hover:bg-red-50 hover:text-red-600"
          aria-label={`Delete response to ${truncate(entry.question, 40)}`}
        >
          <Trash2 size={13} aria-hidden="true" />
          Delete
        </button>
      </div>
    </li>
  )
}
