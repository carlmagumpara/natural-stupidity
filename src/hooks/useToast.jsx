import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, Info, TriangleAlert, X } from 'lucide-react'
import { cn } from '../utils/cn.js'
import { ToastContext } from './toastContext.js'

const ICONS = {
  success: Check,
  error: TriangleAlert,
  info: Info,
}

const STYLES = {
  success: 'border-emerald-500/30 bg-emerald-50 text-emerald-800',
  error: 'border-red-500/30 bg-red-50 text-red-800',
  info: 'border-line bg-surface text-ink',
}

function ToastViewport({ toasts, onDismiss }) {
  return (
    <div
      className="pointer-events-none fixed bottom-5 left-1/2 z-[100] flex w-[min(92vw,26rem)] -translate-x-1/2 flex-col gap-2"
      role="region"
      aria-label="Notifications"
    >
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type] ?? ICONS.info
        return (
          <div
            key={toast.id}
            role="status"
            aria-live="polite"
            className={cn(
              'animate-pop pointer-events-auto flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg',
              STYLES[toast.type] ?? STYLES.info,
            )}
          >
            <Icon size={18} className="shrink-0" aria-hidden="true" />
            <span className="min-w-0 flex-1 break-words">{toast.message}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="rounded-md p-1 opacity-60 transition hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef(new Set())

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message, type = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setToasts((current) => [...current.slice(-2), { id, message, type }])
      const timer = setTimeout(() => {
        dismiss(id)
        timers.current.delete(timer)
      }, 3200)
      timers.current.add(timer)
    },
    [dismiss],
  )

  useEffect(() => {
    const running = timers.current
    return () => running.forEach((timer) => clearTimeout(timer))
  }, [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}

