import { useEffect, useRef, useState } from 'react'
import {
  Check,
  Copy,
  Maximize2,
  Minimize2,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Zap,
} from 'lucide-react'
import { MODES } from '../constants/modes.js'
import { cn } from '../utils/cn.js'

const ACTIONS = [
  { id: 'copy', label: 'Copy response', icon: Copy },
  { id: 'share', label: 'Share response', icon: Share2 },
  { id: 'regenerate', label: 'Generate another answer', icon: RotateCcw },
  { id: 'moreStupid', label: 'Make it more stupid', icon: Zap },
  { id: 'longer', label: 'Make it longer', icon: Maximize2 },
  { id: 'shorter', label: 'Make it shorter', icon: Minimize2 },
]

export function ResponseActions({ onAction, onChangeMode, currentModeId }) {
  const [modeMenuOpen, setModeMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!modeMenuOpen) return undefined
    const handlePointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setModeMenuOpen(false)
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setModeMenuOpen(false)
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [modeMenuOpen])

  return (
    <div className="flex flex-wrap items-center gap-1">
      {ACTIONS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onAction?.(id)}
          title={label}
          aria-label={label}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition hover:bg-[#f0f0f0] hover:text-ink"
        >
          <Icon size={16} aria-hidden="true" />
        </button>
      ))}

      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setModeMenuOpen((open) => !open)}
          aria-expanded={modeMenuOpen}
          aria-haspopup="menu"
          title="Change stupidity mode"
          className={cn(
            'flex h-8 items-center gap-1.5 rounded-lg px-2 text-[11px] font-semibold transition',
            modeMenuOpen
              ? 'bg-accent-soft text-accent-hover'
              : 'text-muted hover:bg-[#f0f0f0] hover:text-ink',
          )}
        >
          <SlidersHorizontal size={15} aria-hidden="true" />
          <span className="hidden sm:inline">Change mode</span>
        </button>

        {modeMenuOpen && (
          <div
            role="menu"
            className="animate-pop absolute bottom-full left-0 z-20 mb-2 grid max-h-72 w-56 grid-cols-1 gap-1 overflow-y-auto rounded-xl border border-line bg-surface p-2 shadow-xl"
          >
            {MODES.map((mode) => {
              const Icon = mode.icon
              const active = mode.id === currentModeId
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onChangeMode?.(mode.id)
                    setModeMenuOpen(false)
                  }}
                  className={cn(
                    'flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition',
                    active ? 'bg-accent-soft text-accent-hover' : 'text-ink hover:bg-paper',
                  )}
                >
                  <Icon size={14} className="shrink-0" aria-hidden="true" />
                  <span className="flex-1">{mode.name}</span>
                  {active && <Check size={14} aria-hidden="true" />}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
