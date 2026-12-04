import { useEffect, useState } from 'react'

const KEY = 'labyrinthe-settings'
const DEFAULTS = { name: '', color: '#fbbf24', difficulty: 'normal' }

export function useSettings() {
  const [settings, setSettings] = useState(() => {
    try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return DEFAULTS }
  })
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(settings)) } catch { /* ignoré */ } }, [settings])
  return [settings, setSettings]
}
