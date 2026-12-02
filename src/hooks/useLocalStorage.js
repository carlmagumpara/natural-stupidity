import { useCallback, useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage.js'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue))
  const [error, setError] = useState(false)

  // Persisting to localStorage is a side effect that must sync when the value changes.
  // oxlint-disable react/set-state-in-effect
  useEffect(() => {
    const stored = writeStorage(key, value)
    setError(!stored)
  }, [key, value])
  // oxlint-enable react/set-state-in-effect

  const reset = useCallback(() => setValue(initialValue), [initialValue])

  return [value, setValue, { error, reset }]
}
