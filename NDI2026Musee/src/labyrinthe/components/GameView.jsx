import { useEffect, useRef } from 'react'
import { W, H, T, KEYMAP } from '../game/constants.js'
import { createGame, update, shoot, snapshot } from '../game/engine.js'
import { draw } from '../game/render.js'
import { beep } from '../game/audio.js'

/* Boucle de jeu : l'état vit hors React, seul le HUD est poussé ~10 fois par seconde */
export default function GameView({ config, onHud, onEnd, onQuit }) {
  const canvasRef = useRef(null)
  const cb = useRef({ onHud, onEnd, onQuit })
  cb.current = { onHud, onEnd, onQuit }

  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d')
    const s = createGame(config.difficulty)
    const held = []
    let raf, last = performance.now(), lastHud = 0

    const norm = (e) => (e.key.length > 1 ? e.key : e.key.toLowerCase())
    const onDown = (e) => {
      const k = norm(e)
      if (k === 'Escape') return cb.current.onQuit()
      if (KEYMAP[k]) { e.preventDefault(); if (!held.includes(k)) held.push(k) }
      if (k === ' ') { e.preventDefault(); shoot(s) }
    }
    const onUp = (e) => { const i = held.indexOf(norm(e)); if (i >= 0) held.splice(i, 1) }
    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)

    const frame = (t) => {
      const dt = Math.min(t - last, 100); last = t
      update(s, dt, held.length ? KEYMAP[held[held.length - 1]] : null)
      s.sounds.splice(0).forEach(([hz, len]) => beep(hz, len))
      draw(ctx, s, config.color)
      if (t - lastHud > 100 || s.status !== 'run') { lastHud = t; cb.current.onHud(snapshot(s)) }
      if (s.status !== 'run') return cb.current.onEnd({ win: s.status === 'won', score: s.score, lives: s.lives, reason: s.reason })
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
    }
  }, [config])

  return <canvas ref={canvasRef} width={W * T} height={H * T} className="absolute inset-0 h-full w-full" />
}
