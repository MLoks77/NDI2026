// Outils du plan du musée : couleurs, salles, mémoire du lieu et calcul des trajets
import { categorie } from '../../data/categorie.js'
import { invention } from '../../data/invention.js'
import { HALL, SALLES_PLAN, orienter, placerSalle } from '../../data/planMusee.js'

export const ENCRE = '#2b2520'
export const ACCENT = '#d9622b'

export const SALLES = categorie.map((c) => ({
  ...c,
  numero: String(c.id).padStart(2, '0'),
  nb: invention.filter((i) => i.idCategorie === c.id).length,
}))

// Dernier lieu visité (hall ou numéro de salle), gardé pendant la session
const CLE_LIEU = 'musee-lieu'
export const lireLieu = () => {
  try {
    const v = sessionStorage.getItem(CLE_LIEU)
    return v && SALLES_PLAN[v] ? Number(v) : 'hall'
  } catch {
    return 'hall'
  }
}
export const memoriserLieu = (lieu) => {
  try {
    sessionStorage.setItem(CLE_LIEU, String(lieu))
  } catch {
    return
  }
}

export const animationsReduites = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const pointsDuLieu = (lieu, portrait) =>
  lieu === 'hall'
    ? { arret: orienter(HALL.arret, portrait), galerie: orienter(HALL.galerie, portrait) }
    : placerSalle(lieu, portrait)

// Ligne brisée aux angles arrondis, échantillonnée pour pouvoir la parcourir
const cheminArrondi = (points, rayon) => {
  const pts = points.filter(
    (p, i) => i === 0 || Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y) > 1,
  )
  const ech = [pts[0]]
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]]
    const lab = Math.hypot(b.x - a.x, b.y - a.y)
    const lbc = Math.hypot(c.x - b.x, c.y - b.y)
    const r = Math.min(rayon, lab / 2, lbc / 2)
    const p1 = { x: b.x - ((b.x - a.x) / lab) * r, y: b.y - ((b.y - a.y) / lab) * r }
    const p2 = { x: b.x + ((c.x - b.x) / lbc) * r, y: b.y + ((c.y - b.y) / lbc) * r }
    ech.push(p1)
    for (let k = 1; k <= 14; k++) {
      const t = k / 14
      const u = 1 - t
      ech.push({
        x: u * u * p1.x + 2 * u * t * b.x + t * t * p2.x,
        y: u * u * p1.y + 2 * u * t * b.y + t * t * p2.y,
      })
    }
  }
  if (pts.length > 1) ech.push(pts[pts.length - 1])
  const longueurs = [0]
  for (let i = 1; i < ech.length; i++) {
    longueurs.push(longueurs[i - 1] + Math.hypot(ech[i].x - ech[i - 1].x, ech[i].y - ech[i - 1].y))
  }
  return {
    ech,
    longueurs,
    total: longueurs[longueurs.length - 1],
    d: 'M' + ech.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L'),
  }
}

// Trajet d'un lieu à un autre en passant par la galerie
export const trajet = (de, vers, portrait) => {
  const a = pointsDuLieu(de, portrait)
  const b = pointsDuLieu(vers, portrait)
  return cheminArrondi([a.arret, a.galerie, b.galerie, b.arret], 46)
}

// Point situé à la distance d le long d'un trajet
export const pointA = ({ ech, longueurs }, d) => {
  let i = 1
  while (i < longueurs.length - 1 && longueurs[i] < d) i++
  const seg = longueurs[i] - longueurs[i - 1] || 1
  const t = Math.min(1, Math.max(0, (d - longueurs[i - 1]) / seg))
  return {
    x: ech[i - 1].x + (ech[i].x - ech[i - 1].x) * t,
    y: ech[i - 1].y + (ech[i].y - ech[i - 1].y) * t,
  }
}
