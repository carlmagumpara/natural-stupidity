import { ArrowUpRight } from 'lucide-react'
import { cn } from '../utils/cn.js'

const YEAR = new Date().getFullYear()

export function Footer({ onNavigate, compact = false }) {
  if (compact) {
    return (
      <div className="px-1 pt-1">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {['about', 'privacy'].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate?.(id)}
              className="text-[11px] font-medium capitalize text-muted transition hover:text-ink"
            >
              {id}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-[10px] text-muted/70">
          © {YEAR} Natural Stupidity
        </p>
      </div>
    )
  }

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-2xl">
            Natural <span className="text-accent">Stupidity</span>
          </p>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-muted">
            Randomize, overthink, misinterpret, and make everything unnecessarily complicated.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Footer navigation">
          <button
            type="button"
            onClick={() => onNavigate?.('home')}
            className="text-sm font-semibold text-muted transition hover:text-ink"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.('about')}
            className="text-sm font-semibold text-muted transition hover:text-ink"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.('privacy')}
            className={cn(
              'inline-flex items-center gap-1 text-sm font-semibold text-muted transition hover:text-ink',
            )}
          >
            Privacy
            <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        </nav>

        <p className="text-xs text-muted/70">© {YEAR} Natural Stupidity. No intelligence was used.</p>
      </div>
    </footer>
  )
}
