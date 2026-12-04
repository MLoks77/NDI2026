// Pointillés du trajet vers la salle survolée ou choisie

import { ACCENT } from './planOutils.js'

export default function Itineraire({ route }) {
  return (
    <path
      d={route.d}
      className="plan-apparition"
      fill="none"
      stroke={ACCENT}
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="0.1 10"
      vectorEffect="non-scaling-stroke"
      aria-hidden="true"
    />
  )
}
