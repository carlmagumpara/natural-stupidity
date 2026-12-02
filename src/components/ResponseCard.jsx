import { getMode } from '../constants/modes.js'
import { FakeReasoning } from './FakeReasoning.jsx'
import { ResponseActions } from './ResponseActions.jsx'
import { StupidityScore } from './StupidityScore.jsx'

function AssistantAvatar() {
  return (
    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink">
      <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden="true">
        <path
          d="M10 40c6-2 8-15 13-15 4 0 3 13 8 13 4 0 6-11 15-13"
          fill="none"
          stroke="#ff5b1f"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="47" cy="17" r="4" fill="#ff5b1f" />
      </svg>
    </span>
  )
}

export function ResponseCard({
  response,
  onAction,
  onChangeMode,
  autoExpandAnalysis = false,
  compact = false,
}) {
  if (!response) return null

  const mode = getMode(response.mode)

  return (
    <article className="animate-fade-up flex w-full gap-3 py-7 sm:gap-4" aria-label="Assistant response">
      <AssistantAvatar />

      <div className="min-w-0 flex-1">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px] text-muted">
          <span className="font-bold text-ink">{mode.name} mode</span>
          <span aria-hidden="true">·</span>
          <span>Level {response.level}</span>
          <span aria-hidden="true">·</span>
          <span>Generated locally</span>
        </div>

        <p className="whitespace-pre-wrap text-[15px] leading-7 text-ink">{response.answer}</p>

        {!compact && (
          <>
            {(response.analysis?.length > 0 ||
              response.tangents?.length > 0 ||
              response.steps?.length > 0) && (
              <div className="mt-3">
                <FakeReasoning
                  key={response.id}
                  analysis={response.analysis}
                  tangents={response.tangents}
                  steps={response.steps}
                  level={response.level}
                  defaultOpen={autoExpandAnalysis}
                />
              </div>
            )}

            {response.conclusion && (
              <div className="mt-3 rounded-xl border-l-2 border-accent bg-paper px-4 py-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                  Final conclusion
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-ink">
                  {response.conclusion}
                </p>
              </div>
            )}

            <div className="mt-3">
              <StupidityScore score={response.score} compact />
            </div>
          </>
        )}

        <div className="mt-3">
          <ResponseActions
            onAction={onAction}
            onChangeMode={onChangeMode}
            currentModeId={response.mode}
          />
        </div>
      </div>
    </article>
  )
}
