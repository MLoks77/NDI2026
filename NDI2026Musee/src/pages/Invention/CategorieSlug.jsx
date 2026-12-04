import { useLayoutEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'
import ItemsMap from '../../composants/ItemsMap.jsx'
import Cadre from '../../composants/Cadre.jsx'
import { categorie } from '../../data/categorie.js'
import { invention } from '../../data/invention.js'
import { inventeur } from '../../data/inventeur.js'

const nomInventeur = (id) => {
  const p = inventeur.find((i) => i.id === id)
  if (!p) return ''
  return [p.prenom, p.nom].filter(Boolean).join(' ')
}

export default function CategorieSlug() {
  const { categorieId } = useParams()
  const racineRef = useRef(null)

  const index = categorie.findIndex((c) => String(c.id) === categorieId)
  const salle = categorie[index]
  const precedente = categorie[(index - 1 + categorie.length) % categorie.length]
  const suivante = categorie[(index + 1) % categorie.length]

  // Inventions de la salle, dans l'ordre chronologique
  const items = invention
    .filter((i) => salle && i.idCategorie === salle.id)
    .map((i) => {
      const annee = Number(i.date)
      return {
        ...i,
        annee,
        futur: annee > 2026 || i.description.startsWith('[fictif]'),
        texte: i.description.replace(/^\[fictif\]\s*/, ''),
        auteur: nomInventeur(i.idInventeur),
      }
    })
    .sort((a, b) => a.annee - b.annee)

  // Entrée en scène : prend le relais du fondu du plan (même fond, apparition douce)
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    if (!salle || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power2.out' } })
        .from('.salle-cadre', { opacity: 0, y: 12, duration: 0.9 })
        .from('.salle-texte > *', { opacity: 0, y: 12, stagger: 0.08, duration: 0.8 }, '-=0.65')
        .from('.frise-item', { opacity: 0, y: 12, stagger: 0.09, duration: 0.7 }, '-=0.5')
    }, racineRef)
    return () => ctx.revert()
  }, [salle])

  if (!salle) {
    return (
      <section className="mx-auto max-w-3xl px-6 pb-16 pt-32 text-center">
        <h1 className="font-serif text-4xl">Salle introuvable</h1>
        <p className="mt-4 text-[#5c534a]">
          Ce souvenir du futur s'est effacé… Retournez au plan pour choisir une autre salle.
        </p>
        <Link to="/plan" className="mt-8 inline-flex items-center gap-2 text-[#8a4b0f] underline underline-offset-4">
          <FaArrowLeftLong aria-hidden="true" /> Retour au plan
        </Link>
      </section>
    )
  }

  const annees = items.map((i) => i.annee)

  return (
    <div className="min-h-[100dvh] bg-[#f6f2ea]">
    <section ref={racineRef} className="mx-auto max-w-5xl px-4 pb-16 pt-24 sm:px-6 md:pt-28">
      <Link
        to="/plan"
        className="inline-flex items-center gap-2 text-sm text-[#6e5b45] hover:underline focus-visible:outline-3 focus-visible:outline-[#b45309]"
      >
        <FaArrowLeftLong aria-hidden="true" /> Retour au plan
      </Link>

      <div className="mt-8 grid items-center gap-8 md:grid-cols-[minmax(0,420px)_1fr] md:gap-12">
        <Cadre className="salle-cadre" image={salle.image} alt={salle.alt} credit={salle.credit} />
        <div className="salle-texte">
          <p className="text-xs uppercase tracking-[0.2em] text-[#6e5b45]">
            Salle {String(salle.id).padStart(2, '0')}
            {annees.length > 0 && ` · ${Math.min(...annees)} → ${Math.max(...annees)}`}
          </p>
          <h1 className="font-serif mt-3 text-4xl sm:text-5xl">{salle.nom}</h1>
          <p className="mt-4 text-lg text-[#5c534a]">{salle.description}</p>
          <p className="mt-4 text-sm text-[#6e5b45]">
            {items.length} invention{items.length > 1 ? 's' : ''} exposée{items.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <ItemsMap categorieId={salle.id} items={items} />

      <nav aria-label="Autres salles" className="mt-16 flex flex-wrap justify-between gap-4 border-t border-[#e8ddcc] pt-8">
        <Link
          to={`/plan/${precedente.id}`}
          className="inline-flex items-center gap-2 text-[#6e5b45] hover:underline focus-visible:outline-3 focus-visible:outline-[#b45309]"
        >
          <FaArrowLeftLong aria-hidden="true" /> Salle {precedente.nom}
        </Link>
        <Link
          to={`/plan/${suivante.id}`}
          className="inline-flex items-center gap-2 text-[#6e5b45] hover:underline focus-visible:outline-3 focus-visible:outline-[#b45309]"
        >
          Salle {suivante.nom} <FaArrowRightLong aria-hidden="true" />
        </Link>
      </nav>
    </section>
    </div>
  )
}
