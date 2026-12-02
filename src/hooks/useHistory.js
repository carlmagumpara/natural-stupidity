import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage.js'

const MAX_ENTRIES = 60

export function useHistory() {
  const [history, setHistory, { error }] = useLocalStorage('history', [])

  const addEntry = useCallback(
    (entry) => {
      if (!entry) return
      setHistory((previous) => [entry, ...previous].slice(0, MAX_ENTRIES))
    },
    [setHistory],
  )

  const removeEntry = useCallback(
    (id) => {
      setHistory((previous) => previous.filter((item) => item.id !== id))
    },
    [setHistory],
  )

  const clearHistory = useCallback(() => setHistory([]), [setHistory])

  const validHistory = Array.isArray(history)
    ? history.filter((entry) => entry && typeof entry === 'object' && typeof entry.answer === 'string')
    : []

  return {
    history: validHistory,
    addEntry,
    removeEntry,
    clearHistory,
    storageError: error,
  }
}
