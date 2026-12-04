import { randomFloor } from './maze.js'

/* Les expirations (fx) sont exprimées dans l'horloge de la partie (s.clock, en ms). */
export const addPoints = (s, v) => {
  if (s.clock < s.fx.invp) v = -v
  if (v > 0 && s.clock < s.fx.x2) v *= 2
  s.score += v
}

/* Effets des portes : ajoute les tiens ici */
export const EFFECTS = {
  plus:  { label: '+100 points',            hz: 880,  apply: (s) => addPoints(s, 100) },
  minus: { label: '−100 points',            hz: 160,  apply: (s) => addPoints(s, -100) },
  invc:  { label: 'Commandes inversées',    hz: 300,  apply: (s) => { s.fx.invc = s.clock + 8000 } },
  invp:  { label: 'Points inversés',        hz: 420,  apply: (s) => { s.fx.invp = s.clock + 8000 } },
  drunk: { label: 'Commandes perdues',      hz: 240,  apply: (s) => { s.fx.drunk = s.clock + 3000 } },
  tp:    { label: 'Téléportation',          hz: 1200, apply: (s) => Object.assign(s.p, randomFloor(s.grid)) },
  time:  { label: '+8 secondes',            hz: 700,  apply: (s) => { s.timeLeft += 8 } },
  lag:   { label: '−6 secondes',            hz: 140,  apply: (s) => { s.timeLeft -= 6 } },
  x2:    { label: 'Accessoire : points x2', hz: 990,  apply: (s) => { s.fx.x2 = s.clock + 10000 } },
}
export const EFFECT_KEYS = Object.keys(EFFECTS)

/* Séquences de portes qui déclenchent un effet spécial */
export const SEQUENCES = [
  { seq: ['plus', 'plus', 'plus'], label: 'Combo or : +500',               apply: (s) => addPoints(s, 500) },
  { seq: ['tp', 'tp'],             label: 'Double saut : +300',            apply: (s) => addPoints(s, 300) },
  { seq: ['minus', 'invp'],        label: 'Les dettes s’effacent : +200', apply: (s) => { s.score += 200 } },
]

/* Libellés des effets temporaires affichés dans le HUD */
export const FX_LABELS = { invc: 'Commandes inversées', invp: 'Points inversés', drunk: 'Commandes perdues', x2: 'Points x2' }
