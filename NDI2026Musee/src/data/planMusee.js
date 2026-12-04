// Géométrie du plan du musée : salles, murs et cadrages paysage / portrait

export const LARGEUR_GEO = 1000

export const VIEWBOX = {
  paysage: { x: 20, y: 70, w: 1520, h: 880 },
  portrait: { x: 50, y: 20, w: 880, h: 1520 },
}

export const TABLEAU = { w: 200, h: 150 }
export const ARRET = 30
export const GALERIE_Y = 470
export const HALL = { arret: { x: 800, y: 850 }, galerie: { x: 800, y: GALERIE_Y } }

export const MUR_EXTERIEUR =
  'M860 920 H1000 V800 H1500 V280 L1320 100 H100 V520 A200 200 0 0 0 100 800 H600 V920 H740'
export const SOL_BATIMENT =
  'M100 100 H1320 L1500 280 V800 H1000 V920 H600 V800 H100 A200 200 0 0 1 100 520 Z'
export const SOL_GALERIE = 'M100 420 H1500 V520 H100 Z'
export const SOL_HALL = 'M600 520 H1000 V920 H600 Z'

export const MURS_INTERIEURS = [
  'M100 420 H290 M370 420 H780 M860 420 H1230 M1310 420 H1500',
  'M560 100 V420',
  'M1080 100 V420',
  'M100 520 H300 M380 520 H600',
  'M1000 520 H1230 M1310 520 H1500',
  'M600 520 V800',
  'M1000 520 V800',
]
export const SALLES_PLAN = {
  1: { porte: { x: 330, y: 420 }, normale: { x: 0, y: -1 }, profondeur: 320, sol: 'M100 100 H560 V420 H100 Z' },
  2: { porte: { x: 820, y: 420 }, normale: { x: 0, y: -1 }, profondeur: 320, sol: 'M560 100 H1080 V420 H560 Z' },
  3: { porte: { x: 1270, y: 420 }, normale: { x: 0, y: -1 }, profondeur: 320, sol: 'M1080 100 H1320 L1500 280 V420 H1080 Z' },
  4: { porte: { x: 340, y: 520 }, normale: { x: 0, y: 1 }, profondeur: 280, sol: 'M100 520 H600 V800 H100 A200 200 0 0 1 100 520 Z' },
  5: { porte: { x: 1270, y: 520 }, normale: { x: 0, y: 1 }, profondeur: 280, sol: 'M1000 520 H1500 V800 H1000 Z' },
}

export const orienter = (p, portrait) =>
  portrait ? { x: LARGEUR_GEO - p.y, y: p.x } : { x: p.x, y: p.y }
const tourner = (v, portrait) => (portrait ? { x: -v.y, y: v.x } : { ...v })

export const placerSalle = (id, portrait) => {
  const { porte, normale, profondeur } = SALLES_PLAN[id]
  const p = orienter(porte, portrait)
  const n = tourner(normale, portrait)
  const verticale = n.x === 0
  const demi = verticale ? TABLEAU.h / 2 : TABLEAU.w / 2
  const distance = Math.max(profondeur / 2, ARRET + 24 + demi)
  const centre = { x: p.x + n.x * distance, y: p.y + n.y * distance }
  return {
    centre,
    arret: { x: p.x + n.x * ARRET, y: p.y + n.y * ARRET },
    galerie: orienter({ x: porte.x - normale.x * 50, y: porte.y - normale.y * 50 }, portrait),
    cartelAuDessus: verticale && n.y < 0,
  }
}
