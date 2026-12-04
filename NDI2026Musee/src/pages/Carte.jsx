import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { geoArea, geoCentroid, geoMercator, geoPath } from 'd3-geo'
import { select } from 'd3-selection'
import 'd3-transition' // ajoute .transition() aux sélections (zoom animé)
import { zoom as d3Zoom, zoomIdentity, zoomTransform } from 'd3-zoom'
import { feature } from 'topojson-client'
import { Link } from 'react-router-dom'
import { FaMinus, FaPlus } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'
import monde from 'world-atlas/countries-110m.json'
import OptionWheel from '../composants/OptionWheel.jsx'
import { invention } from '../data/invention.js'
import { codesPays, nomsPays } from '../data/paysCodes.js'

// Carte du monde plate (Mercator) en SVG
// Contours des pays : world-atlas

const LARGEUR_MONDE = 1000
const LAT_NORD = 84 // au-delà, Mercator étire trop les pôles
const LAT_SUD = -60

const projection = geoMercator()
  .scale(LARGEUR_MONDE / (2 * Math.PI))
  .translate([LARGEUR_MONDE / 2, 0])
const chemin = geoPath(projection)
const Y_HAUT = projection([0, LAT_NORD])[1]
const Y_BAS = projection([0, LAT_SUD])[1]
const HAUTEUR_MONDE = Y_BAS - Y_HAUT
const ZOOM_MAX = 8 
const DUREE_ZOOM = 750 

// Partie principale d'un pays 
// pour centrer le zoom au bon endroit
const partiePrincipale = (p) => {
  if (p.geometry.type !== 'MultiPolygon') return p
  const polygones = p.geometry.coordinates.map((coordinates) => ({
    type: 'Polygon',
    coordinates,
  }))
  return polygones.reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a))
}

const pays = feature(monde, monde.objects.countries)
  .features.filter((p) => p.properties.name !== 'Antarctica')
  .map((p, i) => {
    const principale = partiePrincipale(p)
    return {
      cle: String(i),
      id: p.id, // code ISo
      nom: nomsPays[p.id] ?? p.properties.name,
      d: chemin(p),
      centre: projection(geoCentroid(principale)),
      bornes: chemin.bounds(principale),
    }
  })

// Inventions rangées par pays (code ISO), dans l'ordre chronologique
const inventionsParPays = {}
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

const Monde = memo(function Monde({ copie, selection, interactif, onChoisir }) {
  return pays.map((p) => {
    const sombre = selection !== null && selection !== p.cle
    const nombre = inventionsParPays[p.id]?.length ?? 0
    let couleur
    if (nombre > 0) couleur = sombre ? 'fill-[#8a5a2b]' : 'fill-[#FFA041] hover:fill-[#ffb468]'
    else couleur = sombre ? 'fill-[#5c534a]' : 'fill-[#d9cbb5] hover:fill-[#c9b89d]'
    return (
      <path
        key={p.cle}
        d={p.d}
        vectorEffect="non-scaling-stroke"
        role={interactif ? 'button' : undefined}
        tabIndex={interactif ? 0 : -1}
        aria-label={
          interactif
            ? nombre > 0
              ? `${p.nom}, ${nombre} invention${nombre > 1 ? 's' : ''}`
              : p.nom
            : undefined
        }
        aria-pressed={interactif ? selection === p.cle : undefined}
        onClick={() => onChoisir(p.cle, copie)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onChoisir(p.cle, copie)
          }
        }}
        className={`cursor-pointer stroke-white stroke-[0.5] outline-none transition-colors duration-500 motion-reduce:transition-none focus-visible:stroke-[#2b2520] focus-visible:stroke-2 ${couleur}`}
      />
    )
  })
})

// Pays qui ont des inventions, pour les pastilles avec le nombre
const paysAvecInventions = pays
  .filter((p) => inventionsParPays[p.id])
  .map((p) => ({ ...p, nombre: inventionsParPays[p.id].length }))

const classesBouton =
  'flex h-10 w-10 items-center justify-center rounded bg-white/90 text-[#2b2520] shadow transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#2b2520]'

export default function Carte() {
  const svgRef = useRef(null)
  const zoomRef = useRef(null)
  const [taille, setTaille] = useState({ l: 0, h: 0 })
  const [vue, setVue] = useState(zoomIdentity)
  const [selection, setSelection] = useState(null)
  const [indexInvention, setIndexInvention] = useState(0) // invention au centre de la liste

  // Suit la taille de l'écran
  useEffect(() => {
    const observateur = new ResizeObserver(([entree]) => {
      const { width, height } = entree.contentRect
      setTaille({ l: width, h: height })
    })
    observateur.observe(svgRef.current)
    return () => observateur.disconnect()
  }, [])

  // Zoom et déplacement (molette, glisser, pincement)
  useEffect(() => {
    const { l, h } = taille
    if (!l || !h) return

    const zoomMin = h / HAUTEUR_MONDE // le monde remplit toute la hauteur
    const comportement = d3Zoom()
      .extent([
        [0, 0],
        [l, h],
      ])
      .scaleExtent([zoomMin, zoomMin * ZOOM_MAX])
      // libre à l'horizontale (infini), bloqué en haut et en bas
      .translateExtent([
        [-Infinity, Y_HAUT],
        [Infinity, Y_BAS],
      ])
      .on('zoom', (e) => setVue(e.transform))

    const svg = select(svgRef.current)
    svg.call(comportement).on('dblclick.zoom', null)
    zoomRef.current = comportement

    // Première fois : monde centré. Redimensionnement : on garde la vue.
    const actuelle = zoomTransform(svgRef.current)
    const premiereFois = actuelle.k === 1 && actuelle.x === 0 && actuelle.y === 0
    const k = premiereFois ? zoomMin : Math.max(actuelle.k, zoomMin)
    const x = premiereFois ? l / 2 - (LARGEUR_MONDE / 2) * k : actuelle.x
    const y = premiereFois ? -Y_HAUT * k : actuelle.y
    comportement.transform(svg, zoomIdentity.translate(x, y).scale(k))

    return () => svg.on('.zoom', null)
  }, [taille])

  const zoomer = (facteur) => {
    select(svgRef.current).call(zoomRef.current.scaleBy, facteur)
  }

  // Clic sur un pays : on le sélectionne et on zoome dessus ; re-clic : on annule
  const basculer = useCallback(
    (cle, copie) => {
      if (selection === cle) {
        setSelection(null)
        return
      }
      setSelection(cle)
      setIndexInvention(0)

      // Zoom « un peu » sur le pays : la moitié de ce qui le ferait remplir l'écran
      const p = pays.find((q) => q.cle === cle)
      const { l, h } = taille
      const zoomMin = h / HAUTEUR_MONDE
      const [[x0, y0], [x1, y1]] = p.bornes
      const ajuste = 0.5 * Math.min(l / (x1 - x0 || 1), h / (y1 - y0 || 1))
      const k = Math.min(zoomMin * ZOOM_MAX, Math.max(zoomMin * 1.5, ajuste))
      const [cx, cy] = p.centre
      const cible = zoomIdentity
        .translate(l / 2 - (copie * LARGEUR_MONDE + cx) * k, h / 2 - cy * k)
        .scale(k)

      const svg = select(svgRef.current)
      const mouvementReduit = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      if (mouvementReduit) {
        svg.call(zoomRef.current.transform, cible)
      } else {
        svg
          .transition()
          .duration(DUREE_ZOOM)
          .call(zoomRef.current.transform, cible)
      }
    },
    [selection, taille],
  )

  // Copies du monde visibles à l'écran (de gauche à droite)
  const largeurCopie = LARGEUR_MONDE * vue.k
  const copies = []
  if (taille.l) {
    const premiere = Math.floor(-vue.x / largeurCopie)
    const derniere = Math.floor((taille.l - vue.x) / largeurCopie)
    for (let i = premiere; i <= derniere; i++) copies.push(i)
  }
  // Seule la copie au centre de l'écran est utilisable au clavier
  const copieCentrale = Math.floor((taille.l / 2 - vue.x) / largeurCopie)

  const paysChoisi = pays.find((p) => p.cle === selection)
  const inventionsDuPays = paysChoisi ? (inventionsParPays[paysChoisi.id] ?? []) : []
  const inventionActive = inventionsDuPays[indexInvention]
  const mouvementReduit =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Océan clair par défaut, sombre quand un pays est sélectionné
  // (classes écrites en entier pour que Tailwind les détecte)
  const couleurOcean = paysChoisi
    ? { fond: 'bg-[#0f1a24]', remplissage: 'fill-[#0f1a24]' }
    : { fond: 'bg-[#1f3a52]', remplissage: 'fill-[#1f3a52]' }

  return (
    <section
      aria-label="Carte interactive du monde"
      className={`relative h-screen w-full overflow-hidden transition-colors duration-500 motion-reduce:transition-none ${couleurOcean.fond}`}
    >
      <svg
        ref={svgRef}
        className="block h-full w-full cursor-grab touch-none active:cursor-grabbing"
      >
        {/* La mer : un clic dessus annule la sélection */}
        <rect
          width="100%"
          height="100%"
          className={`transition-colors duration-500 motion-reduce:transition-none ${couleurOcean.remplissage}`}
          onClick={() => setSelection(null)}
        />
        <g transform={`translate(${vue.x},${vue.y}) scale(${vue.k})`}>
          {copies.map((i) => (
            <g
              key={i}
              transform={`translate(${i * LARGEUR_MONDE},0)`}
              aria-hidden={i === copieCentrale ? undefined : true}
            >
              <Monde
                copie={i}
                selection={selection}
                interactif={i === copieCentrale}
                onChoisir={basculer}
              />
            </g>
          ))}
        </g>

        {/* Pastilles avec le nombre d'inventions, au centre des pays concernés.
            Dessinées en coordonnées écran : elles gardent la même taille quel que
            soit le zoom. pointer-events-none : le clic passe au pays dessous. */}
        <g aria-hidden="true" className="pointer-events-none">
          {copies.flatMap((i) =>
            paysAvecInventions.map((p) => {
              const x = (i * LARGEUR_MONDE + p.centre[0]) * vue.k + vue.x
              const y = p.centre[1] * vue.k + vue.y
              const attenuee = selection !== null && selection !== p.cle
              return (
                <g
                  key={`${i}-${p.cle}`}
                  transform={`translate(${x},${y})`}
                  className={`transition-opacity duration-500 motion-reduce:transition-none ${attenuee ? 'opacity-40' : ''}`}
                >
                  <circle r="12" className="fill-[#2b2520] stroke-[#FFA041] stroke-2" />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-white text-[12px] font-semibold"
                  >
                    {p.nombre}
                  </text>
                </g>
              )
            }),
          )}
        </g>
      </svg>

      {/* Liste des inventions du pays cliqué, à gauche */}
      {paysChoisi && (
        <aside
          aria-labelledby="titre-pays"
          className="absolute inset-y-0 left-0 flex w-full max-w-md flex-col bg-linear-to-r from-[#0f1a24] via-[#0f1a24]/90 to-transparent pt-24 pb-8 text-white"
        >
          <div className="flex items-start justify-between gap-4 px-8">
            <div aria-live="polite">
              <h2 id="titre-pays" className="font-serif text-3xl">
                {paysChoisi.nom}
              </h2>
              <p className="mt-1 text-sm text-white/70">
                {inventionsDuPays.length === 0
                  ? 'Aucune invention exposée pour ce pays.'
                  : `${inventionsDuPays.length} invention${inventionsDuPays.length > 1 ? 's' : ''}`}
              </p>
            </div>
          </div>

          {inventionsDuPays.length > 0 && (
            <>
              <div className="min-h-0 flex-1">
                <OptionWheel
                  key={paysChoisi.cle}
                  items={inventionsDuPays.map((inv) => `${inv.nom} · ${inv.date}`)}
                  defaultSelected={0}
                  onChange={(index) => setIndexInvention(index)}
                  ariaLabel={`Inventions : ${paysChoisi.nom}`}
                  textColor="#9aa7b2"
                  activeColor="#ffffff"
                  side="left"
                  fontSize={1.35}
                  spacing={1.8}
                  tilt={0}
                  blur={mouvementReduit ? 0 : 1}
                  fade={0.22}
                  smoothing={mouvementReduit ? 1 : 200}
                  inset={32}
                />
              </div>

              {inventionActive && (
                <Link
                  to={`/plan/${inventionActive.idCategorie}/${inventionActive.id}`}
                  className="group mx-8 inline-flex items-center gap-3 self-start rounded-full bg-[#FFA041] px-5 py-2.5 text-sm font-medium text-[#2b2520] transition-colors hover:bg-[#ffb468] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Voir « {inventionActive.nom} »
                  <FaArrowRightLong
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </Link>
              )}
            </>
          )}
        </aside>
      )}

      <div className="absolute right-6 bottom-6 flex flex-col gap-2">
        <button
          type="button"
          aria-label="Zoomer"
          onClick={() => zoomer(1.5)}
          className={classesBouton}
        >
          <FaPlus aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Dézoomer"
          onClick={() => zoomer(1 / 1.5)}
          className={classesBouton}
        >
          <FaMinus aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
