// Données et calculs de la carte du monde (Mercator, contours world-atlas)
import { geoArea, geoCentroid, geoMercator, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import monde from 'world-atlas/countries-110m.json'
import { invention } from '../../data/invention.js'
import { codesPays, nomsPays } from '../../data/paysCodes.js'

export const LARGEUR_MONDE = 1000
const LAT_NORD = 84
const LAT_SUD = -60
const ZOOM_MAX = 8
export const DUREE_ZOOM = 750

const projection = geoMercator()
  .scale(LARGEUR_MONDE / (2 * Math.PI))
  .translate([LARGEUR_MONDE / 2, 0])
const chemin = geoPath(projection)
export const Y_HAUT = projection([0, LAT_NORD])[1]
export const Y_BAS = projection([0, LAT_SUD])[1]
const HAUTEUR_MONDE = Y_BAS - Y_HAUT

// Zoom minimum : le monde remplit toute la hauteur ; maximum : ZOOM_MAX fois plus
export const echellesZoom = (h) => [h / HAUTEUR_MONDE, (h / HAUTEUR_MONDE) * ZOOM_MAX]

export const animationsReduites = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Partie principale d'un pays (ex. la France sans la Guyane), pour centrer le zoom
const partiePrincipale = (p) => {
  if (p.geometry.type !== 'MultiPolygon') return p
  return p.geometry.coordinates
    .map((coordinates) => ({ type: 'Polygon', coordinates }))
    .reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a))
}

// Inventions rangées par pays (code ISO), dans l'ordre chronologique
export const inventionsParPays = {}
for (const inv of invention) {
  const code = codesPays[inv.provenance]
  if (!code) {
    console.warn(`Provenance inconnue dans paysCodes.js : « ${inv.provenance} »`)
    continue
  }
  ;(inventionsParPays[code] ??= []).push(inv)
}
for (const liste of Object.values(inventionsParPays)) {
  liste.sort((a, b) => Number(a.date) - Number(b.date) || a.nom.localeCompare(b.nom))
}

// Pays dessinés (sans l'Antarctique). cle = position dans ce tableau.
export const pays = feature(monde, monde.objects.countries)
  .features.filter((p) => p.properties.name !== 'Antarctica')
  .map((p, i) => {
    const principale = partiePrincipale(p)
    return {
      cle: String(i),
      id: p.id,
      nom: nomsPays[p.id] ?? p.properties.name,
      nombre: inventionsParPays[p.id]?.length ?? 0,
      d: chemin(p),
      centre: projection(geoCentroid(principale)),
      bornes: chemin.bounds(principale),
    }
  })

export const paysParCle = (cle) => (cle === null ? undefined : pays[Number(cle)])
export const paysAvecInventions = pays.filter((p) => p.nombre > 0)

// Copies du monde visibles à l'écran (la carte se répète à l'horizontale)
export const copiesVisibles = (vue, largeurEcran) => {
  const largeurCopie = LARGEUR_MONDE * vue.k
  const copies = []
  if (largeurEcran) {
    const premiere = Math.floor(-vue.x / largeurCopie)
    const derniere = Math.floor((largeurEcran - vue.x) / largeurCopie)
    for (let i = premiere; i <= derniere; i++) copies.push(i)
  }
  const centrale = Math.floor((largeurEcran / 2 - vue.x) / largeurCopie)
  return { copies, centrale }
}

// Cadrage pour zoomer « un peu » sur un pays (la moitié de ce qui le ferait remplir l'écran)
export const cadragePays = (p, copie, { l, h }) => {
  const [zoomMin, zoomMax] = echellesZoom(h)
  const [[x0, y0], [x1, y1]] = p.bornes
  const ajuste = 0.5 * Math.min(l / (x1 - x0 || 1), h / (y1 - y0 || 1))
  const k = Math.min(zoomMax, Math.max(zoomMin * 1.5, ajuste))
  const [cx, cy] = p.centre
  return { k, x: l / 2 - (copie * LARGEUR_MONDE + cx) * k, y: h / 2 - cy * k }
}
