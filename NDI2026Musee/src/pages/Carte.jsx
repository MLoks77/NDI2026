import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { geoArea, geoCentroid, geoMercator, geoPath } from 'd3-geo'
import { select } from 'd3-selection'
import 'd3-transition' // ajoute .transition() aux sélections (zoom animé)
import { zoom as d3Zoom, zoomIdentity, zoomTransform } from 'd3-zoom'
import { feature } from 'topojson-client'
import { FaMinus, FaPlus } from 'react-icons/fa'
import monde from 'world-atlas/countries-110m.json'

// Carte du monde plate (Mercator) en SVG, sans service en ligne ni clé API.
// - plein écran, zoom (molette, pincement, boutons) et déplacement à la souris
// - infinie à l'horizontale : le monde est répété à gauche et à droite
// Contours des pays : world-atlas (Natural Earth, domaine public).

// Le monde est dessiné une fois dans un repère de LARGEUR_MONDE unités de large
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
const ZOOM_MAX = 8 // multiplié par le zoom minimum
const DUREE_ZOOM = 750 // ms, zoom animé vers le pays choisi

// Partie principale d'un pays (ex. la France sans la Guyane),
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
      nom: p.properties.name,
      d: chemin(p),
      centre: projection(geoCentroid(principale)),
      bornes: chemin.bounds(principale),
    }
  })

// Une copie du monde. memo : elle ne se redessine pas pendant le zoom,
// seulement quand la sélection change.
const Monde = memo(function Monde({ copie, selection, interactif, onChoisir }) {
  return pays.map((p) => {
    const sombre = selection !== null && selection !== p.cle
    return (
      <path
        key={p.cle}
        d={p.d}
        vectorEffect="non-scaling-stroke"
        role={interactif ? 'button' : undefined}
        tabIndex={interactif ? 0 : -1}
        aria-label={interactif ? p.nom : undefined}
        aria-pressed={interactif ? selection === p.cle : undefined}
        onClick={() => onChoisir(p.cle, copie)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onChoisir(p.cle, copie)
          }
        }}
        className={`cursor-pointer stroke-white stroke-[0.5] outline-none transition-colors duration-500 motion-reduce:transition-none focus-visible:stroke-[#2b2520] focus-visible:stroke-2 ${
          sombre ? 'fill-[#5c534a]' : 'fill-[#d9cbb5] hover:fill-[#c9b89d]'
        }`}
      />
    )
  })
})

const classesBouton =
  'flex h-10 w-10 items-center justify-center rounded bg-white/90 text-[#2b2520] shadow transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#2b2520]'

export default function Carte() {
  const svgRef = useRef(null)
  const zoomRef = useRef(null)
  const [taille, setTaille] = useState({ l: 0, h: 0 })
  const [vue, setVue] = useState(zoomIdentity)
  const [selection, setSelection] = useState(null)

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
      </svg>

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
