import { useCallback, useState } from 'react'
import { W, H, T, GAME_TIME } from './game/constants.js'
import { useScores } from './hooks/useScores.js'
import { useSettings } from './hooks/useSettings.js'
import GameView from './components/GameView.jsx'
import Hud from './components/Hud.jsx'
import MenuOverlay from './components/MenuOverlay.jsx'
import Legend from './components/Legend.jsx'
import Toast from './components/Toast.jsx'
import './labyrinthe.css'

const IDLE_HUD = { score: 0, timeLeft: GAME_TIME, lives: 5, fx: {}, toast: null }

export default function Labyrinthe() {
  const [settings, setSettings] = useSettings()
  const { add } = useScores()
  const [run, setRun] = useState(null)        // { id, config } pendant une partie
  const [hud, setHud] = useState(IDLE_HUD)
  const [result, setResult] = useState(null)

  const play = () => { setResult(null); setHud(IDLE_HUD); setRun({ id: Date.now(), config: { ...settings } }) }
  const quit = useCallback(() => { setRun(null); setResult(null) }, [])
  const finish = useCallback(async ({ win, score, lives, reason }) => {
    const entry = { id: Date.now(), name: run.config.name.trim() || 'Anonyme', color: run.config.color, difficulty: run.config.difficulty, score }
    setRun(null); setResult({ win, score, lives, reason })
    await add(entry)
  }, [run, add])

  return (
    <div className="labyrinthe mx-auto max-w-5xl space-y-5 p-4 pb-10 text-slate-900">
      <header className="flex items-end justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Labyrinthe</h1>
          <p className="text-xs uppercase tracking-widest text-slate-500">Chaque porte peut tout changer</p>
        </div>
        {run && <button onClick={quit} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100">Menu · Échap</button>}
      </header>

      <div className="grid items-start gap-5">
        <main className="space-y-3">
          <Hud name={(run?.config ?? settings).name} color={(run?.config ?? settings).color} hud={hud} />
          <div className="relative mx-auto w-full overflow-hidden rounded-xl border border-slate-200 bg-white" style={{ aspectRatio: `${W * T} / ${H * T}`, maxWidth: W * T }}>
            {run && <GameView key={run.id} config={run.config} onHud={setHud} onEnd={finish} onQuit={quit} />}
            {run && <Toast toast={hud.toast} />}
            {!run && <MenuOverlay settings={settings} onChange={setSettings} onPlay={play} result={result} />}
          </div>
          <p className="text-center text-xs text-slate-500">Flèches ou ZQSD pour bouger · Espace pour tirer · Échap pour le menu</p>
        </main>
        <aside className="mx-auto w-full max-w-5xl">
          <Legend />
        </aside>
      </div>
    </div>
  )
}
