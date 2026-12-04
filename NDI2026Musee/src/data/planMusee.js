// Géométrie du plan du musée (niveau 0), en unités SVG, dessinée en paysage.
// Sur un écran en portrait, le bâtiment est tourné de 90° (voir orienter()).
//
//  ┌──────────┬──────────────┬────────╲
//  │ Salle 1  │   Salle 2    │ Salle 3 │      Galerie horizontale qui dessert
//  ├───╴ ╶────┴─────╴ ╶──────┴──╴ ╶────┤      toutes les salles, hall d'entrée
//  │            Grande galerie         │      au sud, abside pour la salle 4.
//  ├──╴ ╶───────┬─────────┬───╴ ╶──────┤
// (  Salle 4    │  Hall   │  Salle 5   │
//  └────────────┤         ├────────────┘
//               └── ▲ ────┘ entrée

export const LARGEUR_GEO = 1000 // sert à la rotation : (x, y) -> (LARGEUR_GEO - y, x)

export const VIEWBOX = {
  paysage: { x: 20, y: 60, w: 1520, h: 930 },
  portrait: { x: 10, y: 20, w: 930, h: 1520 },
}

// Taille commune à tous les tableaux (4:3)
export const TABLEAU = { w: 200, h: 150 }
// Distance entre la porte et l'endroit où le visiteur s'arrête
export const ARRET = 36
export const GALERIE_Y = 470
export const HALL = { arret: { x: 800, y: 850 }, galerie: { x: 800, y: GALERIE_Y } }

// Murs extérieurs (épais), avec l'ouverture de l'entrée entre x 740 et 860
export const MUR_EXTERIEUR =
  'M860 920 H1000 V800 H1500 V280 L1320 100 H100 V520 A200 200 0 0 0 100 800 H600 V920 H740'
export const SOL_BATIMENT =
  'M100 100 H1320 L1500 280 V800 H1000 V920 H600 V800 H100 A200 200 0 0 1 100 520 Z'
export const SOL_GALERIE = 'M100 420 H1500 V520 H100 Z'
export const SOL_HALL = 'M600 520 H1000 V920 H600 Z'

// Cloisons intérieures (les trous sont les portes)
export const MURS_INTERIEURS = [
  'M100 420 H290 M370 420 H780 M860 420 H1230 M1310 420 H1500',
  'M560 100 V420',
  'M1080 100 V420',
  'M100 520 H300 M380 520 H600',
  'M1000 520 H1230 M1310 520 H1500',
  'M600 520 V800',
  'M1000 520 V800',
]
// Cimaises libres dans la salle 2
export const CIMAISES = ['M640 190 V330', 'M1000 190 V330']

// Salles d'exposition : porte (milieu de l'ouverture), normale vers l'intérieur,
// profondeur de la salle depuis la porte, et sol de la salle.
export const SALLES_PLAN = {
  1: { porte: { x: 330, y: 420 }, normale: { x: 0, y: -1 }, profondeur: 320, sol: 'M100 100 H560 V420 H100 Z' },
  2: { porte: { x: 820, y: 420 }, normale: { x: 0, y: -1 }, profondeur: 320, sol: 'M560 100 H1080 V420 H560 Z' },
  3: { porte: { x: 1270, y: 420 }, normale: { x: 0, y: -1 }, profondeur: 320, sol: 'M1080 100 H1320 L1500 280 V420 H1080 Z' },
  4: { porte: { x: 340, y: 520 }, normale: { x: 0, y: 1 }, profondeur: 280, sol: 'M100 520 H600 V800 H100 A200 200 0 0 1 100 520 Z' },
  5: { porte: { x: 1270, y: 520 }, normale: { x: 0, y: 1 }, profondeur: 280, sol: 'M1000 520 H1500 V800 H1000 Z' },
}

// Portes à deux battants qui s'ouvrent vers la galerie (symbole d'architecte)
export const portes = () =>
  Object.values(SALLES_PLAN).map(({ porte: { x, y }, normale }) => {
    const s = -normale.y // côté galerie
    const b = 40
    return [
      `M${x - b} ${y} V${y + s * b} A${b} ${b} 0 0 ${s > 0 ? 0 : 1} ${x} ${y}`,
      `M${x + b} ${y} V${y + s * b} A${b} ${b} 0 0 ${s > 0 ? 1 : 0} ${x} ${y}`,
    ].join(' ')
  })

// Mobilier et espaces de service du hall
export const MOBILIER = {
  accueil: 'M630 610 H730 V650 H630 Z',
  escalier: { x: 880, y: 560, width: 100, height: 110 },
  boutique: 'M880 760 H980 M880 800 H980 M880 840 H980',
}

// Textes de signalétique non interactifs.
// axe : le texte tourne avec le bâtiment en portrait (galerie, entrée).
// portrait : position affichée en portrait quand la rotation le ferait chevaucher le mobilier.
export const SIGNALETIQUE = [
  { texte: 'Grande galerie', x: 575, y: 452, axe: true },
  { texte: 'Grande galerie', x: 1045, y: 452, axe: true },
  { texte: 'Accueil', x: 680, y: 680, portrait: { x: 370, y: 758 } },
  { texte: 'Escalier', x: 930, y: 695, portrait: { x: 385, y: 862 } },
  { texte: 'Boutique', x: 930, y: 885, portrait: { x: 200, y: 862 } },
  { texte: 'Entrée', x: 800, y: 975, axe: true },
]
export const MARCHES = 'M720 938 H880 M732 952 H868'
export const BOUSSOLE = { x: 1420, y: 880 }

// ---------- Orientation ----------

// Point du plan (paysage) -> point affiché
export const orienter = (p, portrait) =>
  portrait ? { x: LARGEUR_GEO - p.y, y: p.x } : { x: p.x, y: p.y }
// Vecteur (sans translation)
const tourner = (v, portrait) => (portrait ? { x: -v.y, y: v.x } : { ...v })

// Position affichée du tableau, du cartel et du point d'arrêt d'une salle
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
    // Cartel du côté opposé à la porte quand la porte est au-dessus ou en dessous
    cartelAuDessus: verticale && n.y < 0,
  }
}
