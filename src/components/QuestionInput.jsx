import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ChevronDown, Gauge, TriangleAlert } from 'lucide-react'
import { getMode } from '../constants/modes.js'
import { cn } from '../utils/cn.js'
import { TextArea } from './ui/TextArea.jsx'
import { Button } from './ui/Button.jsx'
import { ModeSelector } from './ModeSelector.jsx'
import { StupiditySlider } from './StupiditySlider.jsx'

export function QuestionInput({
  value,
  onChange,
  onSubmit,
  isGenerating = false,
  error = '',
  maxLength = 500,
  mode,
  onModeChange,
  level,
  onLevelChange,
  autoExpandAnalysis = false,
  onAutoExpandChange,
}) {
  const [openPanel, setOpenPanel] = useState(null)
  const areaRef = useRef(null)
  const panelRef = useRef(null)
  const currentMode = getMode(mode)
  const ModeIcon = currentMode.icon

  useEffect(() => {
    const field = areaRef.current
    if (!field) return
    field.style.height = 'auto'
    field.style.height = `${Math.min(field.scrollHeight, 220)}px`
  }, [value])

  useEffect(() => {
    if (!openPanel) return undefined
    const onPointerDown = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) setOpenPanel(null)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenPanel(null)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openPanel])

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      if (!isGenerating) onSubmit()
    }
  }

  const togglePanel = (panel) => setOpenPanel((current) => (current === panel ? null : panel))

  return (
    <div className="w-full" ref={panelRef}>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (!isGenerating) onSubmit()
        }}
        className="relative rounded-[26px] border border-line bg-surface shadow-[0_2px_12px_rgba(13,20,30,0.06)] focus-within:border-[#c4c4c4]"
      >
        {openPanel && (
          <div className="animate-pop absolute bottom-full left-0 z-30 mb-2 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-3 shadow-2xl">
            {openPanel === 'mode' ? (
              <>
                <div className="mb-2 flex items-center justify-between px-1">
                  <p className="text-xs font-bold text-ink">Stupidity mode</p>
                  <button
                    type="button"
                    onClick={() => setOpenPanel(null)}
                    className="text-[11px] font-semibold text-muted hover:text-ink"
                  >
                    Done
                  </button>
                </div>
                <ModeSelector
                  activeMode={mode}
                  onSelect={onModeChange}
                  showHeading={false}
                  dense
                />
              </>
            ) : (
              <StupiditySlider
                value={level}
                onChange={onLevelChange}
                autoExpandAnalysis={autoExpandAnalysis}
                onAutoExpandChange={onAutoExpandChange}
              />
            )}
          </div>
        )}

        <TextArea
          ref={areaRef}
          value={value}
          onChange={(event) => onChange(event.target.value.slice(0, maxLength))}
          onKeyDown={handleKeyDown}
          placeholder="Ask something. Regret everything."
          rows={1}
          maxLength={maxLength}
          disabled={isGenerating}
          aria-label="Ask Natural Stupidity a question"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'composer-error' : undefined}
          className="max-h-[220px] min-h-[54px] resize-none border-0 bg-transparent px-4 pb-1 pt-3.5 text-[15px] leading-6 shadow-none focus:ring-0"
        />

        {error && (
          <p
            id="composer-error"
            role="alert"
            className="flex items-center gap-1.5 px-4 pb-1 text-xs font-semibold text-red-600"
          >
            <TriangleAlert size={13} aria-hidden="true" />
            {error}
          </p>
        )}

        <div className="flex items-center justify-between gap-2 px-2.5 pb-2.5 pt-1">
          <div className="flex min-w-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => togglePanel('mode')}
              aria-expanded={openPanel === 'mode'}
              className={cn(
                'inline-flex min-w-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition',
                openPanel === 'mode'
                  ? 'bg-[#f0f0f0] text-ink'
                  : 'text-ink/80 hover:bg-[#f4f4f4]',
              )}
            >
              <ModeIcon size={15} className="shrink-0 text-accent" aria-hidden="true" />
              <span className="truncate">{currentMode.name}</span>
              <ChevronDown size={13} className="shrink-0 text-muted" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => togglePanel('level')}
              aria-expanded={openPanel === 'level'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition',
                openPanel === 'level'
                  ? 'bg-[#f0f0f0] text-ink'
                  : 'text-ink/80 hover:bg-[#f4f4f4]',
              )}
            >
              <Gauge size={15} className="shrink-0 text-accent" aria-hidden="true" />
              Level {level}
              <ChevronDown size={13} className="text-muted" aria-hidden="true" />
            </button>
          </div>

          <Button
            type="submit"
            size="icon"
            loading={isGenerating}
            disabled={!value?.trim() && !isGenerating}
            aria-label="Send question"
            className="h-9 w-9 rounded-full bg-ink text-white hover:bg-accent disabled:bg-[#e9e9e9] disabled:text-[#a3a3a3]"
          >
            {!isGenerating && <ArrowUp size={19} aria-hidden="true" />}
          </Button>
        </div>
      </form>

      <p className="mt-2 text-center text-[11px] text-muted">
        Natural Stupidity can make mistakes. Deliberately. Answers are generated locally.
      </p>
    </div>
  )
}
