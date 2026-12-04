import { useCallback, useEffect, useState } from 'react'
import { fetchScores, submitScore, STORAGE_KEY } from '../api/scores.js'

/* Classement avec actualisation manuelle, automatique (5 s) et entre onglets */
export function useScores(intervalMs = 5000) {
  const [scores, setScores] = useState([])
  const [updatedAt, setUpdatedAt] = useState(null)

  const refresh = useCallback(async () => {
    setScores(await fetchScores())
    setUpdatedAt(new Date())
  }, [])

  useEffect(() => {
    refresh()
    const id = setInterval(refresh, intervalMs)
    const onStorage = (e) => { if (e.key === STORAGE_KEY) refresh() }
    window.addEventListener('storage', onStorage)
    return () => { clearInterval(id); window.removeEventListener('storage', onStorage) }
  }, [refresh, intervalMs])

  const add = useCallback(async (entry) => { await submitScore(entry); await refresh() }, [refresh])
  return { scores, updatedAt, refresh, add }
}
