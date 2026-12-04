// Boutons + et − pour zoomer et dézoomer la carte

import { FaMinus, FaPlus } from 'react-icons/fa'

const classesBouton =
  'flex h-10 w-10 cursor-pointer items-center justify-center rounded bg-white/90 text-[#2b2520] shadow transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#2b2520]'

export default function BoutonsZoom({ onZoomer }) {
  return (
    <div className="absolute right-6 bottom-6 flex flex-col gap-2">
      <button type="button" aria-label="Zoomer" onClick={() => onZoomer(1.5)} className={classesBouton}>
        <FaPlus aria-hidden="true" />
      </button>
      <button type="button" aria-label="Dézoomer" onClick={() => onZoomer(1 / 1.5)} className={classesBouton}>
        <FaMinus aria-hidden="true" />
      </button>
    </div>
  )
}
