/* Couche d'accès au classement. Aujourd'hui : localStorage.
   Pour passer au serveur, remplace ces deux fonctions par des fetch() :
   fetchScores -> (await fetch('/api/scores')).json()
   submitScore -> fetch('/api/scores', { method: 'POST', body: JSON.stringify(entry) }) */
export const STORAGE_KEY = 'labyrinthe-scores'

export async function fetchScores() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') } catch { return [] }
}

export async function submitScore(entry) {
  const all = await fetchScores()
  all.push(entry)
  all.sort((a, b) => b.score - a.score)
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(all.slice(0, 50))) } catch { /* stockage plein ou bloqué */ }
}
