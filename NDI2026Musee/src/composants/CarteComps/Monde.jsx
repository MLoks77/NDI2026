import { memo } from 'react'
import { pays } from './carteOutils.js'

// Une copie du monde. memo : elle ne se redessine pas pendant le zoom,
// seulement quand la sélection change. Seule la copie « interactif » est
// utilisable au clavier et lue par les lecteurs d'écran.
const Monde = memo(function Monde({ copie, selection, interactif, onChoisir }) {
  return pays.map((p) => {
    const sombre = selection !== null && selection !== p.cle
    let couleur
    if (p.nombre > 0) couleur = sombre ? 'fill-[#8a5a2b]' : 'fill-[#FFA041] hover:fill-[#ffb468]'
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
            ? p.nombre > 0
              ? `${p.nom}, ${p.nombre} invention${p.nombre > 1 ? 's' : ''}`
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

export default Monde
