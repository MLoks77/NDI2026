import { GAME_TIME } from '../game/constants.js'
import { FX_LABELS } from '../game/effects.js'

function Stat({ label, children }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-4 py-2.5">
      <div className="text-[11px] uppercase tracking-wider text-slate-500">{label}</div>
      {children}
    </div>
  )
}

export default function Hud({ name, color, hud }) {
  const pct = Math.max(0, Math.min(100, (hud.timeLeft / GAME_TIME) * 100))
  const low = hud.timeLeft < 15
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-3">
        <Stat label="Joueur">
          <div className="flex items-center gap-2 truncate font-medium">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: color }} />
            <span className="truncate">{name || 'Anonyme'}</span>
          </div>
        </Stat>
        <Stat label="Score"><div className="text-xl font-semibold tabular-nums">{hud.score}</div></Stat>
        <Stat label="Vies">
          <div className="text-xl font-semibold tracking-wide" aria-label={`${hud.lives ?? 5} vies`}>
            {'♥'.repeat(hud.lives ?? 5)}<span className="text-slate-300">{'♥'.repeat(5 - (hud.lives ?? 5))}</span>
          </div>
        </Stat>
        <Stat label="Temps">
          <div className="text-xl font-semibold tabular-nums">{Math.ceil(hud.timeLeft)} s</div>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-800">
            <div className={`h-full rounded-full ${low ? 'bg-rose-500' : 'bg-emerald-400'}`} style={{ width: `${pct}%` }} />
          </div>
        </Stat>
      </div>
      <div className="flex min-h-7 flex-wrap gap-2">
        {Object.entries(hud.fx).map(([k, left]) => (
          <span key={k} className="rounded-md border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
            {FX_LABELS[k]} · {left} s
          </span>
        ))}
      </div>
    </div>
  )
}
