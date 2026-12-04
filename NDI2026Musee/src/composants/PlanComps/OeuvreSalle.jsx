import { TABLEAU } from '../../data/planMusee.js'
import { ENCRE } from './planOutils.js'

// Le tableau d'une salle : cadre, image, cartel (numéro + nom).
// refCadre / refImage : pour que le plan puisse animer le fondu en entrant dans la salle.
export default function OeuvreSalle({
  salle,
  placement,
  focusClavier,
  fs,
  fsPetit,
  onVisiter,
  onSurvol,
  onFocus,
  onBlur,
  refCadre,
  refImage,
}) {
  const { centre, cartelAuDessus } = placement
  const x = centre.x - TABLEAU.w / 2
  const y = centre.y - TABLEAU.h / 2
  const yCartel = cartelAuDessus
    ? [y - 14 - fs - 6, y - 14]
    : [y + TABLEAU.h + 14 + fsPetit, y + TABLEAU.h + 14 + fsPetit + 6 + fs]

  return (
    <g
      role="link"
      tabIndex={0}
      aria-label={`Salle ${salle.numero}, ${salle.nom} : ${salle.nb} inventions. Entrer dans la salle.`}
      className="plan-oeuvre"
      onClick={() => onVisiter(salle)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onVisiter(salle)
        }
      }}
      onMouseEnter={() => onSurvol(salle.id)}
      onMouseLeave={() => onSurvol(null)}
      onFocus={(e) => onFocus(salle.id, e)}
      onBlur={onBlur}
    >
      <g ref={refCadre}>
        <rect
          x={x + 4}
          y={y + 10}
          width={TABLEAU.w}
          height={TABLEAU.h}
          fill={ENCRE}
          opacity="0.22"
          filter="url(#plan-ombre)"
        />
        <rect x={x} y={y} width={TABLEAU.w} height={TABLEAU.h} rx="2" fill="#26211d" />
        <rect x={x + 6} y={y + 6} width={TABLEAU.w - 12} height={TABLEAU.h - 12} fill="#faf7f1" />
        <svg
          ref={refImage}
          x={x + 15}
          y={y + 15}
          width={TABLEAU.w - 30}
          height={TABLEAU.h - 30}
          overflow="hidden"
        >
          <image
            href={salle.image}
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            className="plan-oeuvre-image"
            onLoad={(e) => e.currentTarget.classList.add('est-chargee')}
          />
        </svg>
        {focusClavier && (
          <rect
            x={x - 10}
            y={y - 10}
            width={TABLEAU.w + 20}
            height={TABLEAU.h + 20}
            rx="6"
            fill="none"
            stroke="#b45309"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        )}
        <text textAnchor="middle" aria-hidden="true">
          <tspan x={centre.x} y={yCartel[0]} fontSize={fsPetit} fill="#7a6f63">
            SALLE {salle.numero}
          </tspan>
          <tspan x={centre.x} y={yCartel[1]} fontSize={fs} fontWeight="normal" fill={ENCRE}>
            {salle.nom}
          </tspan>
        </text>
      </g>
    </g>
  )
}
