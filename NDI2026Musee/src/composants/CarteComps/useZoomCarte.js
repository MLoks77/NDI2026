// Zoom et déplacement de la carte (molette, glisser, pincement) avec d3-zoom
import { useCallback, useEffect, useRef, useState } from 'react'
import { select } from 'd3-selection'
import 'd3-transition'
import { zoom as d3Zoom, zoomIdentity, zoomTransform } from 'd3-zoom'
import { DUREE_ZOOM, LARGEUR_MONDE, Y_BAS, Y_HAUT, animationsReduites, echellesZoom } from './carteOutils.js'

export function useZoomCarte(svgRef) {
  const zoomRef = useRef(null)
  const [taille, setTaille] = useState({ l: 0, h: 0 })
  const [vue, setVue] = useState(zoomIdentity)

  // Suit la taille de la carte
  useEffect(() => {
    const observateur = new ResizeObserver(([entree]) => {
      const { width, height } = entree.contentRect
      setTaille({ l: width, h: height })
    })
    observateur.observe(svgRef.current)
    return () => observateur.disconnect()
  }, [svgRef])

  // (Re)configure le zoom à chaque changement de taille
  useEffect(() => {
    const { l, h } = taille
    if (!l || !h) return

    const [zoomMin, zoomMax] = echellesZoom(h)
    const comportement = d3Zoom()
      .extent([[0, 0], [l, h]])
      .scaleExtent([zoomMin, zoomMax])
      .translateExtent([[-Infinity, Y_HAUT], [Infinity, Y_BAS]]) // infini à l'horizontale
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
  }, [taille, svgRef])

  const zoomer = useCallback(
    (facteur) => select(svgRef.current).call(zoomRef.current.scaleBy, facteur),
    [svgRef],
  )

  // Va vers un cadrage { x, y, k }, animé sauf si les animations sont réduites
  const allerVers = useCallback(
    ({ x, y, k }) => {
      const cible = zoomIdentity.translate(x, y).scale(k)
      const svg = select(svgRef.current)
      if (animationsReduites()) svg.call(zoomRef.current.transform, cible)
      else svg.transition().duration(DUREE_ZOOM).call(zoomRef.current.transform, cible)
    },
    [svgRef],
  )

  return { taille, vue, zoomer, allerVers }
}
