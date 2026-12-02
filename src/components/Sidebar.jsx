import { useState } from 'react'
import {
  House,
  Info,
  MessageSquareText,
  Plus,
  Search,
  Shapes,
  Sparkles,
  X,
} from 'lucide-react'
import { NAV_ITEMS } from '../constants/navigation.js'
import { getMode } from '../constants/modes.js'
import { cn } from '../utils/cn.js'
import { Button } from './ui/Button.jsx'
import { Input } from './ui/Input.jsx'
import { Footer } from './Footer.jsx'

const NAV_ICONS = {
  home: House,
  modes: Shapes,
  history: MessageSquareText,
  about: Info,
}

function timeLabel(timestamp) {
  const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60_000))
  if (minutes < 60) return 'Today'
  if (minutes < 1440) return 'Yesterday'
  return 'Earlier'
}

export function Sidebar({
  open,
  onClose,
  route,
  onNavigate,
  onNewChat,
  history = [],
  onOpenEntry,
  mode,
  level,
}) {
  const [query, setQuery] = useState('')
  const search = query.trim().toLowerCase()
  const visible = search
    ? history.filter(
        (entry) =>
          entry.question?.toLowerCase().includes(search) ||
          entry.answer?.toLowerCase().includes(search),
      )
    : history

  const groups = visible.reduce((acc, entry) => {
    const label = timeLabel(entry.createdAt)
    if (!acc[label]) acc[label] = []
    acc[label].push(entry)
    return acc
  }, {})

  return (
    <>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}

      <aside
        aria-label="Navigation sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-line bg-sidebar transition-transform duration-200 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between px-3 pb-2 pt-3">
          <button
            type="button"
            onClick={onNewChat}
            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink">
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
            <span className="font-display text-lg leading-none">
              Natural <span className="text-accent">Stupidity</span>
            </span>
          </button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={18} aria-hidden="true" />
          </Button>
        </div>

        <div className="px-3 pb-2">
          <Button
            variant="secondary"
            fullWidth
            onClick={onNewChat}
            leftIcon={Plus}
            className="justify-start font-medium"
          >
            New chat
          </Button>
        </div>

        <div className="px-3 pb-3">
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
              placeholder="Search chats"
              aria-label="Search chats"
              className="border-transparent bg-[#efefef] py-2 pl-9 text-xs focus:bg-surface"
            />
          </div>
        </div>

        <nav className="px-3 pb-2" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.id] ?? House
            const active = route === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id)
                  onClose()
                }}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium transition-colors',
                  active ? 'bg-[#e8e8e8] text-ink' : 'text-ink/80 hover:bg-[#efefef]',
                )}
              >
                <Icon size={16} className="shrink-0 text-muted" aria-hidden="true" />
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="chat-scroll min-h-0 flex-1 overflow-y-auto px-3 pb-3">
          {Object.keys(groups).length > 0 ? (
            Object.entries(groups).map(([label, entries]) => (
              <div key={label} className="mb-3">
                <p className="px-2.5 py-1.5 text-[11px] font-semibold text-muted">{label}</p>
                <div className="space-y-0.5">
                  {entries.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => {
                        onOpenEntry(entry)
                        onClose()
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[#efefef]"
                    >
                      <MessageSquareText
                        size={15}
                        className="shrink-0 text-muted"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1 truncate text-[13px] text-ink/85">
                        {entry.question || 'Untitled conversation'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="px-2.5 py-3 text-xs leading-relaxed text-muted">
              {search ? 'No chats match that search.' : 'Your chats will show up here.'}
            </p>
          )}
        </div>

        <div className="border-t border-line px-3 py-3">
          <div className="mb-2 flex items-center gap-2 rounded-lg bg-surface px-3 py-2.5">
            <Sparkles size={15} className="shrink-0 text-accent" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-ink">{getMode(mode).name}</p>
              <p className="text-[10px] text-muted">Stupidity level {level}</p>
            </div>
          </div>
          <Footer compact onNavigate={(target) => { onNavigate(target); onClose() }} />
        </div>
      </aside>
    </>
  )
}
