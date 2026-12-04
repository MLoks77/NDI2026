let ctx
export function beep(hz, len = 0.1) {
  try {
    ctx = ctx || new AudioContext()
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.type = 'square'; o.frequency.value = hz; g.gain.value = 0.04
    o.connect(g); g.connect(ctx.destination)
    o.start(); o.stop(ctx.currentTime + len)
  } catch { /* son indisponible */ }
}
