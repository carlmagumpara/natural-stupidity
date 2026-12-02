import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Dices, History, Menu, Sparkles, X } from 'lucide-react'
import { getMode } from '../constants/modes.js'
import { Button } from './ui/Button.jsx'
import { DailyDoseCard } from './DailyDoseCard.jsx'
import { RandomStupidity } from './RandomStupidity.jsx'

export function Navbar({
  mode = 'random',
  onToggleNav,
  onToggleHistory,
  onRandom,
  onNavigateHome,
  randomItem,
  onRevealDaily,
  dailyItem,
}) {
  const [discoverOpen, setDiscoverOpen] = useState(false)
  const currentMode = getMode(mode)
  const discoverRef = useRef(null)

  useEffect(() => {
    if (!discoverOpen) return undefined
    const onPointerDown = (event) => {
      if (discoverRef.current && !discoverRef.current.contains(event.target)) {
        setDiscoverOpen(false)
      }
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setDiscoverOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [discoverOpen])

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line/70 bg-paper/90 px-2 backdrop-blur-md sm:px-4">
      <div className="flex min-w-0 items-center gap-1">
        <Button variant="ghost" size="icon" onClick={onToggleNav} aria-label="Open navigation menu">
          <Menu size={20} aria-hidden="true" />
        </Button>

        <button
          type="button"
          onClick={onNavigateHome}
          className="flex min-w-0 items-center gap-1.5 rounded-lg px-2 py-1.5 transition hover:bg-[#f4f4f4]"
        >
          <span className="font-display text-lg leading-none sm:hidden">
            Natural <span className="text-accent">Stupidity</span>
          </span>
          <span className="hidden text-sm font-semibold text-ink sm:inline">Natural Stupidity</span>
          <ChevronDown size={15} className="hidden text-muted sm:inline" aria-hidden="true" />
        </button>

        <span className="hidden rounded-full border border-line px-2 py-1 text-[11px] font-semibold text-muted md:inline-flex">
          {currentMode.name}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={onRandom}
          leftIcon={Dices}
          className="text-xs sm:text-sm"
        >
          <span className="hidden sm:inline">Make Me Dumber</span>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleHistory}
          aria-label="Open history panel"
        >
          <History size={19} aria-hidden="true" />
        </Button>

        <div className="relative" ref={discoverRef}>
          <button
            type="button"
            onClick={() => setDiscoverOpen((open) => !open)}
            aria-expanded={discoverOpen}
            aria-label={discoverOpen ? 'Close daily dose and random stupidity' : 'Open daily dose and random stupidity'}
            className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-accent transition hover:bg-accent hover:text-white"
          >
            {discoverOpen ? <X size={16} /> : <Sparkles size={16} />}
          </button>

          {discoverOpen && (
            <div className="animate-pop absolute right-0 top-full z-40 mt-2 max-h-[85vh] w-[min(22rem,calc(100vw-2rem))] space-y-2 overflow-y-auto rounded-2xl border border-line bg-paper p-2 shadow-2xl">
              <DailyDoseCard item={dailyItem} onReveal={onRevealDaily} />
              <RandomStupidity item={randomItem} onGenerate={onRandom} />
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
