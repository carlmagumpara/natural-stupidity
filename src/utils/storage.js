const PREFIX = 'natural-stupidity:'

function getStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null
    return window.localStorage
  } catch {
    return null
  }
}

export function readStorage(key, fallback = null) {
  const storage = getStorage()
  if (!storage) return fallback

  try {
    const raw = storage.getItem(`${PREFIX}${key}`)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  const storage = getStorage()
  if (!storage) return false

  try {
    storage.setItem(`${PREFIX}${key}`, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeStorage(key) {
  const storage = getStorage()
  if (!storage) return false

  try {
    storage.removeItem(`${PREFIX}${key}`)
    return true
  } catch {
    return false
  }
}
