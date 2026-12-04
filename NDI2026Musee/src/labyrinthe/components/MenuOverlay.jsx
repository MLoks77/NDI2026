import { DIFFICULTIES, SWATCHES } from '../game/constants.js'

export default function MenuOverlay({ settings, onChange, onPlay, result }) {
  const set = (patch) => onChange({ ...settings, ...patch })
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 overflow-auto bg-white/95 p-6 text-center backdrop-blur-sm">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">{result ? (result.win ? 'Sortie trouvée' : result.reason === 'lives' ? 'Game Over' : 'Temps écoulé') : 'Prêt à entrer ?'}</h2>
        <p className="mt-1 max-w-sm text-sm text-slate-600">
          {result
            ? `Score final : ${result.score}. Ajuste tes réglages puis relance.`
            : 'Franchis des portes pour marquer des points. Les effets changent toutes les 15 s. Les murs pointillés sont destructibles : tire dessus.'}
        </p>
      </div>

      <input
        value={settings.name}
        onChange={(e) => set({ name: e.target.value.slice(0, 12) })}
        placeholder="Pseudo"
        aria-label="Pseudo"
        className="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-slate-900 outline-none focus:border-emerald-500"
      />

      <div className="flex items-center gap-2" role="group" aria-label="Couleur">
        {SWATCHES.map((c) => (
          <button
            key={c}
            onClick={() => set({ color: c })}
            aria-label={`Couleur ${c}`}
            className={`h-7 w-7 rounded-full border-2 ${settings.color === c ? 'border-white' : 'border-transparent'}`}
            style={{ background: c }}
          />
        ))}
        <input type="color" value={settings.color} onChange={(e) => set({ color: e.target.value })} aria-label="Couleur personnalisée" className="h-7 w-9 cursor-pointer rounded bg-transparent" />
      </div>

      <div className="w-full max-w-xs">
        <div className="flex gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
          {Object.entries(DIFFICULTIES).map(([k, d]) => (
            <button
              key={k}
              onClick={() => set({ difficulty: k })}
              className={`flex-1 rounded-md px-2 py-1.5 text-sm ${settings.difficulty === k ? 'bg-slate-900 font-medium text-white' : 'text-slate-600 hover:bg-white hover:text-slate-900'}`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">{DIFFICULTIES[settings.difficulty].desc}</p>
      </div>

      <button onClick={onPlay} className="rounded-lg bg-emerald-500 px-8 py-2.5 font-semibold text-slate-950 hover:bg-emerald-400">
        {result ? 'Rejouer' : 'Jouer'}
      </button>
    </div>
  )
}
