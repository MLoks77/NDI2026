import { Fragment, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'
import { visuelInvention } from '../data/imagesInventions.js'

const PAS = 320

function Contenu({ categorieId, item }) {
  const visuel = visuelInvention(item)
  return (
    <div className="flex w-full flex-col pr-6">
      <img src={visuel.image} alt="" loading="lazy" className="h-24 w-36 object-cover" />
      <h3 className="mt-3 text-xl leading-tight text-[#2b2520]">{item.nom}</h3>
      {(item.auteur || item.provenance) && (
        <p className="mt-1 text-xs text-[#6e5b45]">
          {[item.auteur, item.provenance].filter(Boolean).join(' · ')}
        </p>
      )}
      <p className="mt-2 line-clamp-3 text-sm text-[#5c534a]">{item.texte}</p>
      <Link
        to={`/plan/${categorieId}/${item.id}`}
        className="mt-2 inline-flex w-fit items-center gap-2 text-xs font-medium uppercase text-[#8a4b0f] transition-colors hover:text-[#2b2520] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b45309]"
      >
        Voir la fiche <span className="sr-only">de {item.nom}</span>
        <FaArrowRightLong aria-hidden="true" />
      </Link>
    </div>
  )
}

function Ligne({ futur, children }) {
  return (
    <div className="relative flex h-14 items-center">
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-1/2 border-t-2 ${
          futur ? 'border-dashed border-[#ffa041]' : 'border-[#2b2520]'
        }`}
      />
      {children}
    </div>
  )
}

function Etape({ categorieId, item, enHaut }) {
  return (
    <li className="frise-item grid w-72 shrink-0 snap-start grid-rows-[1fr_auto_1fr] sm:w-80">
      <div className="flex items-end pb-4">{enHaut && <Contenu categorieId={categorieId} item={item} />}</div>
      <Ligne futur={item.futur}>
        <span
          aria-hidden="true"
          className={`relative h-4 w-4 rotate-45 border-2 ${
            item.futur ? 'border-[#ffa041] bg-[#f6f2ea]' : 'border-[#2b2520] bg-[#2b2520]'
          }`}
        />
        <span
          className={`relative ml-3 px-2 font-mono text-2xl font-bold ${
            item.futur ? 'bg-[#f6f2ea] text-[#b45309]' : 'bg-[#f6f2ea] text-[#2b2520]'
          }`}
        >
          {item.annee}
          <span className="sr-only">{item.futur ? ', souvenir du futur' : ', réel'}</span>
        </span>
      </Ligne>
      <div className="flex items-start pt-4">{!enHaut && <Contenu categorieId={categorieId} item={item} />}</div>
    </li>
  )
}

function Present() {
  return (
    <li aria-hidden="true" className="grid w-28 shrink-0 grid-rows-[1fr_auto_1fr]">
      <div className="flex items-end justify-center pb-2">
        <span className="text-[11px] uppercase text-[#6e5b45]">Aujourd'hui</span>
      </div>
      <Ligne>
        <span className="relative mx-auto bg-[#2b2520] px-2 py-1 font-mono text-sm text-[#f6f2ea]">2026</span>
      </Ligne>
      <div className="flex items-start justify-center pt-2">
        <span className="text-[11px] uppercase text-[#b45309]">Vers 2046 →</span>
      </div>
    </li>
  )
}

export default function ItemsMap({ categorieId, items }) {
  const filRef = useRef(null)

  if (items.length === 0) {
    return (
      <p className="mt-12 text-[#5c534a]">
        Cette salle est encore vide… ses souvenirs se sont peut-être effacés.
      </p>
    )
  }

  const defiler = (sens) => {
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    filRef.current?.scrollBy({ left: sens * PAS, behavior: reduit ? 'auto' : 'smooth' })
  }

  const indexPresent = items.findIndex((i) => i.futur)

  return (
    <section aria-labelledby="titre-frise" className="mt-16">
      <div className="flex items-end justify-between gap-4">
        <h2 id="titre-frise" className="font-mono text-2xl text-[#2b2520]">
          Frise chronologique
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => defiler(-1)}
            aria-label="Remonter le temps"
            className="flex h-10 w-10 items-center justify-center border border-[#2b2520] text-[#2b2520] transition-colors hover:bg-[#2b2520] hover:text-[#f6f2ea] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
          >
            <FaArrowLeftLong aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => defiler(1)}
            aria-label="Avancer dans le temps"
            className="flex h-10 w-10 items-center justify-center border border-[#2b2520] text-[#2b2520] transition-colors hover:bg-[#2b2520] hover:text-[#f6f2ea] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
          >
            <FaArrowRightLong aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={filRef}
        tabIndex={0}
        role="region"
        aria-label="Frise chronologique, défilement horizontal"
        className="frise-defilement mt-6 snap-x snap-mandatory overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b45309]"
      >
        <ol className="flex min-h-[34rem] w-max pr-16">
          {items.map((item, i) => (
            <Fragment key={item.id}>
              {i === indexPresent && <Present />}
              <Etape categorieId={categorieId} item={item} enHaut={i % 2 === 0} />
            </Fragment>
          ))}
          {indexPresent === -1 && <Present />}
        </ol>
      </div>
    </section>
  )
}
