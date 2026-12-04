import { useEffect, useState } from 'react'
import { DIFFICULTIES } from '../game/constants.js'

const TABS = [['all', 'Tous'], ...Object.entries(DIFFICULTIES).map(([k, d]) => [k, d.label])]

export default function Leaderboard({ scores, updatedAt, onRefresh, highlightId, focusTab }) {
  const [tab, setTab] = useState('all')
  const [spin, setSpin] = useState(false)
  useEffect(() => { if (focusTab) setTab(focusTab) }, [focusTab])

  const list = scores
    .filter((r) => tab === 'all' || r.difficulty === tab)
    .sort((a, b) => b.score - a.score || a.id - b.id)
    .slice(0, 10)

  const refresh = () => { setSpin(true); setTimeout(() => setSpin(false), 600); onRefresh() }

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-semibold">Classement</h2>
        <button onClick={refresh} className="flex items-center gap-1.5 rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800">
          <span className={`inline-block ${spin ? 'animate-spin' : ''}`} aria-hidden>↻</span> Actualiser
        </button>
      </div>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {TABS.map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-full border px-2.5 py-0.5 text-xs ${tab === k ? 'border-slate-100 bg-slate-100 font-medium text-slate-950' : 'border-slate-700 text-slate-400 hover:text-slate-200'}`}>
            {label}
          </button>
        ))}
      </div>
      <ol className="max-h-80 space-y-0.5 overflow-auto">
        {list.length === 0 && <li className="p-2 text-sm text-slate-500">Aucun score pour l’instant.</li>}
        {list.map((r, i) => (
          <li key={r.id} className={`flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm ${r.id === highlightId ? 'flash-row' : ''}`}>
            <span className="w-5 text-center tabular-nums text-slate-500">{i + 1}</span>
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: /^#[0-9a-f]{6}$/i.test(r.color) ? r.color : '#64748b' }} />
            <span className="flex-1 truncate">{r.name}</span>
            <span className="text-xs text-slate-500">{DIFFICULTIES[r.difficulty]?.label}</span>
            <span className="font-semibold tabular-nums">{r.score}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-slate-500">{updatedAt ? `Mis à jour à ${updatedAt.toLocaleTimeString('fr-FR')}` : 'Chargement…'}</p>
    </section>
  )
}
