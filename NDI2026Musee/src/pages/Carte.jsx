import { useCallback, useRef, useState } from 'react'
import {
  LARGEUR_MONDE, cadragePays, copiesVisibles, paysParCle,
} from '../composants/CarteComps/carteOutils.js'

import { useZoomCarte } from '../composants/CarteComps/useZoomCarte.js'

import Monde from '../composants/CarteComps/Monde.jsx'
import Pastilles from '../composants/CarteComps/Pastilles.jsx'
import ListeInventions from '../composants/CarteComps/ListeInventions.jsx'
import BoutonsZoom from '../composants/CarteComps/BoutonsZoom.jsx'

export default function Carte() {
  const svgRef = useRef(null)
  const { taille, vue, zoomer, allerVers } = useZoomCarte(svgRef)
  const [selection, setSelection] = useState(null)

  // Clic sur un pays : on le sélectionne et on zoome dessus ; re-clic : on annule
  const basculer = useCallback(
    (cle, copie) => {
      if (selection === cle) {
        setSelection(null)
        return
      }
      setSelection(cle)
      allerVers(cadragePays(paysParCle(cle), copie, taille))
    },
    [selection, taille, allerVers],
  )
  const deselectionner = () => setSelection(null)

  const { copies, centrale } = copiesVisibles(vue, taille.l)
  const paysChoisi = paysParCle(selection)

  // Océan plus sombre quand un pays est sélectionné
  const ocean = paysChoisi
    ? { fond: 'bg-[#0f1a24]', remplissage: 'fill-[#0f1a24]' }
    : { fond: 'bg-[#1f3a52]', remplissage: 'fill-[#1f3a52]' }

  return (
    <section
      aria-label="Carte interactive du monde"
      className={`relative h-screen w-full overflow-hidden transition-colors duration-500 motion-reduce:transition-none ${ocean.fond}`}
    >
      <svg ref={svgRef} className="block h-full w-full cursor-grab touch-none active:cursor-grabbing">
        <rect
          width="100%"
          height="100%"
          className={`transition-colors duration-500 motion-reduce:transition-none ${ocean.remplissage}`}
          onClick={deselectionner}
        />
        <g transform={`translate(${vue.x},${vue.y}) scale(${vue.k})`}>
          {copies.map((i) => (
            <g
              key={i}
              transform={`translate(${i * LARGEUR_MONDE},0)`}
              aria-hidden={i === centrale ? undefined : true}
            >
              <Monde copie={i} selection={selection} interactif={i === centrale} onChoisir={basculer} />
            </g>
          ))}
        </g>
        <Pastilles copies={copies} vue={vue} selection={selection} />
      </svg>

      {paysChoisi && <ListeInventions key={paysChoisi.cle} pays={paysChoisi} onFermer={deselectionner} />}

      <BoutonsZoom onZoomer={zoomer} />
    </section>
  )
}
