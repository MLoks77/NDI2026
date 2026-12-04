import {
  LARGEUR_GEO, MURS_INTERIEURS, MUR_EXTERIEUR, SALLES_PLAN, SOL_BATIMENT, SOL_GALERIE, SOL_HALL,
} from '../../data/planMusee.js'
import { ENCRE, SALLES } from './planOutils.js'

// Le bâtiment : sols, sols des salles (cliquables) et murs
export default function FondPlan({ portrait, cible, onSurvol, onVisiter }) {
  return (
    <g
      aria-hidden="true"
      transform={portrait ? `matrix(0 1 -1 0 ${LARGEUR_GEO} 0)` : undefined}
    >
      <path d={SOL_BATIMENT} fill="#fffdf9" />
      <path d={SOL_GALERIE} fill="#f2ece2" />
      <path d={SOL_HALL} fill="#f5efe6" />

      {SALLES.map((s) => (
        <path
          key={s.id}
          d={SALLES_PLAN[s.id].sol}
          className="plan-salle-sol"
          data-actif={cible === s.id}
          onMouseEnter={() => onSurvol(s.id)}
          onMouseLeave={() => onSurvol(null)}
          onClick={() => onVisiter(s)}
        />
      ))}

      <g stroke={ENCRE} strokeWidth="7" strokeLinecap="square" fill="none">
        {MURS_INTERIEURS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path d={MUR_EXTERIEUR} fill="none" stroke={ENCRE} strokeWidth="16" strokeLinejoin="miter" />
    </g>
  )
}
