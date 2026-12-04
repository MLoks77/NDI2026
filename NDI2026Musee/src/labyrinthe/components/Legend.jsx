import { BOT_TYPES } from '../game/constants.js'

export default function Legend() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
      <h2 className="mb-2 font-semibold">Indices</h2>
      <div className="mb-3 flex items-center gap-2.5">
        <span className="h-3 w-3 shrink-0 rounded-sm border border-slate-500 bg-slate-500" />
        <span className="font-medium">Mur fixe</span>
        <span className="text-slate-500">Tirer dessus fait perdre 2 s</span>
      </div>
      <div className="mb-3 flex items-center gap-2.5">
        <span className="h-3 w-3 shrink-0 rounded-sm border border-dashed border-slate-700 bg-slate-400" />
        <span className="font-medium">Mur destructible</span>
        <span className="text-slate-500">Tire dessus pour ouvrir un passage</span>
      </div>
      <h3 className="mb-2 font-semibold">Adversaires</h3>
      <ul className="space-y-1.5">
        {Object.values(BOT_TYPES).map((b) => (
          <li key={b.label} className="flex items-center gap-2.5">
            <span className="h-3 w-3 shrink-0 rounded-sm" style={{ background: b.color }} />
            <span className="font-medium">{b.label}</span>
            <span className="text-slate-500">{b.hint}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
