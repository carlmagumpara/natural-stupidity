import { useCallback, useEffect, useState } from 'react'
import { NAV_ITEMS } from '../constants/navigation.js'

const VALID_ROUTES = [...NAV_ITEMS.map((item) => item.id), 'privacy']

function readHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').split('/')[0]
  return VALID_ROUTES.includes(raw) ? raw : 'home'
}

export function useHashRoute() {
  const [route, setRoute] = useState(readHash)

  useEffect(() => {
    const handleChange = () => setRoute(readHash())
    window.addEventListener('hashchange', handleChange)
    return () => window.removeEventListener('hashchange', handleChange)
  }, [])

  const navigate = useCallback((next) => {
    const target = VALID_ROUTES.includes(next) ? next : 'home'
    if (readHash() === target) {
      setRoute(target)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.location.hash = target === 'home' ? '/' : `/${target}`
    setRoute(target)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return [route, navigate]
}
