import { LARGEUR_MONDE, paysAvecInventions } from './carteOutils.js'

// Nombre d'inventions au centre des pays concernés, en coordonnées écran :
// taille constante quel que soit le zoom. Le clic passe au pays dessous.
export default function Pastilles({ copies, vue, selection }) {
  return (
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
  )
}
