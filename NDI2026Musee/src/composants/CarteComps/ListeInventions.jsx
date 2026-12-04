import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaTimes } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'
import OptionWheel from '../OptionWheel.jsx'
import { animationsReduites, inventionsParPays } from './carteOutils.js'

// Panneau de gauche : inventions du pays choisi, en roue, de la plus ancienne à la plus récente.
// À rendre avec key={pays.cle} pour repartir de la première invention à chaque pays.
export default function ListeInventions({ pays, onFermer }) {
  const [index, setIndex] = useState(0)
  const inventions = inventionsParPays[pays.id] ?? []
  const active = inventions[index]
  const reduit = animationsReduites()

  return (
    <aside
      aria-labelledby="titre-pays"
      className="absolute inset-y-0 left-0 flex w-full max-w-md flex-col bg-linear-to-r from-[#0f1a24] via-[#0f1a24]/90 to-transparent pt-24 pb-8 text-white"
    >
      <div className="flex items-start justify-between gap-4 px-8">
        <div aria-live="polite">
          <h2 id="titre-pays" className="font-serif text-3xl">
            {pays.nom}
          </h2>
          <p className="mt-1 text-sm text-white/70">
            {inventions.length === 0
              ? 'Aucune invention exposée pour ce pays.'
              : `${inventions.length} invention${inventions.length > 1 ? 's' : ''}`}
          </p>
        </div>
        <button
          type="button"
          aria-label="Fermer la liste"
          onClick={onFermer}
          className="mt-1 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
        >
          <FaTimes aria-hidden="true" />
        </button>
      </div>

      {inventions.length > 0 && (
        <>
          <div className="min-h-0 flex-1">
            <OptionWheel
              items={inventions.map((inv) => `${inv.nom} · ${inv.date}`)}
              defaultSelected={0}
              onChange={setIndex}
              ariaLabel={`Inventions : ${pays.nom}`}
              textColor="#9aa7b2"
              activeColor="#ffffff"
              side="left"
              fontSize={1.35}
              spacing={1.8}
              tilt={0}
              blur={reduit ? 0 : 1}
              fade={0.22}
              smoothing={reduit ? 1 : 200}
              inset={32}
            />
          </div>

          {active && (
            <Link
              to={`/plan/${active.idCategorie}/${active.id}`}
              className="group mx-8 inline-flex items-center gap-3 self-start rounded-full bg-[#FFA041] px-5 py-2.5 text-sm font-medium text-[#2b2520] transition-colors hover:bg-[#ffb468] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Voir « {active.nom} »
              <FaArrowRightLong
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          )}
        </>
      )}
    </aside>
  )
}
