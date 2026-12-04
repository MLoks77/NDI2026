import { ACCENT, ENCRE } from './planOutils.js'

// Le visiteur qui marche sur le plan.
// refPin : position du bonhomme ; enregistrerMembre(nom, el) : bras, jambes et corps animés.
export default function Bonhomme({ refPin, enregistrerMembre, taille }) {
  return (
    <g ref={refPin} aria-hidden="true" className="pointer-events-none">
      <g transform={`scale(${taille})`}>
        <ellipse cx="0" cy="1" rx="11" ry="3" fill={ENCRE} opacity="0.15" />
        <g
          fill="none"
          stroke={ENCRE}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path ref={(el) => enregistrerMembre('jambeG', el)} d="M0 -14 L-6 0" />
          <path ref={(el) => enregistrerMembre('jambeD', el)} d="M0 -14 L6 0" />
          <g ref={(el) => enregistrerMembre('corps', el)}>
            <path d="M0 -14 V-28" />
            <path ref={(el) => enregistrerMembre('brasG', el)} d="M0 -24 L-8 -16" />
            <path ref={(el) => enregistrerMembre('brasD', el)} d="M0 -24 L8 -16" />
            <circle cx="0" cy="-34" r="5.5" fill={ACCENT} stroke={ENCRE} strokeWidth="2.5" />
          </g>
        </g>
      </g>
    </g>
  )
}
