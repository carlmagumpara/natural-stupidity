import { BrainCircuit } from 'lucide-react'

export function ThinkingState({ question = '' }) {
  return (
    <div className="flex w-full gap-3 py-7 sm:gap-4" role="status" aria-live="polite">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink">
        <BrainCircuit size={17} className="text-accent" aria-hidden="true" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 text-sm font-medium text-ink">
          Overthinking your question
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="thinking-dot h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="thinking-dot h-1.5 w-1.5 rounded-full bg-accent [animation-delay:0.2s]" />
            <span className="thinking-dot h-1.5 w-1.5 rounded-full bg-accent [animation-delay:0.4s]" />
          </span>
        </p>

        {question && (
          <p className="mt-2 truncate text-xs text-muted" title={question}>
            “{question}”
          </p>
        )}

        <div className="mt-4 space-y-2.5" aria-hidden="true">
          <div className="h-3 w-full max-w-2xl animate-pulse rounded-full bg-[#efefef]" />
          <div className="h-3 w-4/5 max-w-xl animate-pulse rounded-full bg-[#efefef]" />
          <div className="h-3 w-2/3 max-w-md animate-pulse rounded-full bg-[#efefef]" />
        </div>
      </div>
    </div>
  )
}
