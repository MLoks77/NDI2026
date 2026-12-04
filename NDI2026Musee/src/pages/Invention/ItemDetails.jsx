// Page d'une œuvre : fiche détaillée d'une invention

import { useLayoutEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { FaArrowLeftLong } from 'react-icons/fa6'
import Cadre from '../../composants/Cadre.jsx'
import FilArial from '../../composants/filarial.jsx'
import Header from '../../composants/header.jsx'
import { categorie } from '../../data/categorie.js'
import { invention } from '../../data/invention.js'
import { inventeur } from '../../data/inventeur.js'
import { visuelInvention } from '../../data/imagesInventions.js'

const estFictive = (inv) => Number(inv.date) > 2026 || inv.description.startsWith('[fictif]')
const texte = (inv) => inv.description.replace(/^\[fictif\]\s*/, '')
const numero = (id) => String(id).padStart(2, '0')

const suggestions = (inv) => {
  const autres = invention.filter((i) => i.id !== inv.id)
  const memeSalle = autres.filter((i) => i.idCategorie === inv.idCategorie)
  const ailleurs = autres
    .filter((i) => i.idCategorie !== inv.idCategorie)
    .sort((a, b) => ((a.id - inv.id + invention.length) % invention.length) - ((b.id - inv.id + invention.length) % invention.length))
  return [...memeSalle, ...ailleurs].slice(0, 3)
}

export default function ItemDetails() {
  const { itemId } = useParams()
  const racineRef = useRef(null)

  const inv = invention.find((i) => String(i.id) === itemId)
  const salle = inv && categorie.find((c) => c.id === inv.idCategorie)

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    if (!inv || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power2.out' } })
        .from('.fiche-banniere .banniere-contenu > *', { opacity: 0, y: 12, stagger: 0.08, duration: 0.8 })
        .from('.fiche-texte > *', { opacity: 0, y: 12, stagger: 0.06, duration: 0.7 }, '-=0.5')
        .from('.fiche-image', { opacity: 0, duration: 1 }, '<')
        .from('.fiche-suggestion', { opacity: 0, y: 12, stagger: 0.08, duration: 0.6 }, '-=0.4')
    }, racineRef)
    return () => ctx.revert()
  }, [inv])

  if (!inv) {
    return (
      <section className="min-h-[100dvh] bg-[#f6f2ea] px-6 pb-16 pt-32 text-center">
        <h1 className="font-serif text-4xl text-[#2b2520]">Œuvre introuvable</h1>
        <p className="mt-4 text-[#5c534a]">Vous vous êtes trompé de Musée.</p>
        <Link to="/plan" className="mt-8 inline-flex items-center gap-2 text-[#b45309] underline underline-offset-4">
          <FaArrowLeftLong aria-hidden="true" /> Retour au plan
        </Link>
      </section>
    )
  }

  const fictive = estFictive(inv)
  const visuel = visuelInvention(inv)
  const auteur = inventeur.find((p) => p.id === inv.idInventeur)
  const nomAuteur = auteur ? [auteur.prenom, auteur.nom].filter(Boolean).join(' ') : null
  const entreprise = auteur && [auteur.entreprise].flat().filter(Boolean).join(', ')
  const urlSalle = `/plan/${salle.id}`

  return (
    <div ref={racineRef} className="min-h-[100dvh] bg-[#f6f2ea]">
      <Header
        className="fiche-banniere"
        surtitre={`Salle ${numero(salle.id)} · ${salle.nom}`}
        titre={inv.nom}
        sousTitre={`${inv.date} · ${inv.provenance} · ${fictive ? 'Souvenir du futur' : 'Réussite réelle'}`}
      />

      <div className="border-b border-[#2b2520]/10 px-4 py-3 md:px-8">
        <FilArial
          etapes={[
            { nom: 'Accueil', url: '/' },
            { nom: 'Plan du musée', url: '/plan' },
            { nom: salle.nom, url: urlSalle },
            { nom: inv.nom },
          ]}
        />
      </div>

      <div className="mx-auto max-w-6xl lg:px-16">
        <article className="min-w-0 px-4 py-8 sm:px-8 md:py-10 lg:px-12">
          <Link
            to={urlSalle}
            className="inline-flex items-center gap-3 text-sm text-[#6b6157] transition-colors hover:text-[#2b2520] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b45309] uppercase"
          >
            <FaArrowLeftLong aria-hidden="true" className="h-5 w-5" />
            Retour
          </Link>

          <div className="mt-8 grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,400px)] md:gap-14">
            <div className="fiche-texte">
              <p className="uppercase text-4xl leading-tight text-[#2b2520] sm:text-5xl">{inv.nom}</p>
              <p className="mt-3 inline-block border border-black px-3 py-1 text-[12px] uppercase tracking-[0.16em] text-[#5c534a]">
                {inv.motClé}
              </p>
              <hr className="mt-6 w-40 border-t border-[#2b2520]/40" />
              <p className="mt-6 text-lg leading-relaxed text-[#3d362f]">{texte(inv)}</p>

              <dl className="mt-8 grid gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
                {nomAuteur && (
                  <div>
                    <dt className="text-[11px] uppercase text-[#6b6157]">Par</dt>
                    <dd className="mt-1 text-[#2b2520]">{nomAuteur}</dd>
                  </div>
                )}
                {entreprise && (
                  <div>
                    <dt className="text-[11px] uppercase text-[#6b6157]">Structure</dt>
                    <dd className="mt-1 text-[#2b2520]">{entreprise}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[11px] uppercase text-[#6b6157]">Provenance</dt>
                  <dd className="mt-1 text-[#2b2520]">{inv.provenance}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase text-[#6b6157]">Statut</dt>
                  <dd className="mt-1 text-[#2b2520]">
                    {fictive ? 'Fait futur' : 'Fait passé'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="fiche-image">
              <Cadre image={visuel.image} alt={visuel.alt}>
                <span className="absolute -bottom-4 -right-3 z-10 border border-[#2b2520] bg-[#f6f2ea] px-3 py-1 uppercase font-bold text-lg text-[#2b2520] shadow-sm">
                  <span className="sr-only">Date : </span>
                  {inv.date}
                </span>
              </Cadre>
              {visuel.illustration && (
                <p className="mt-5 text-xs italic text-[#6b6157]">
                  {fictive
                    ? "Aucune photographie : ce souvenir vient de 2046 et son image s'est effacée."
                    : "Image d'illustration de la salle, en attendant une photographie libre de droits."}
                </p>
              )}
            </div>
          </div>

          <hr className="mt-14 border-t border-[#2b2520]/15" />

          <section aria-labelledby="titre-suggestions" className="mt-8">
            <h2 id="titre-suggestions" className="uppercase text-2xl text-[#2b2520]">
              Découvrez également
            </h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3">
              {suggestions(inv).map((s) => {
                const v = visuelInvention(s)
                return (
                  <li key={s.id} className="fiche-suggestion">
                    <Link
                      to={`/plan/${s.idCategorie}/${s.id}`}
                      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b45309]"
                    >
                      <div className="overflow-hidden rounded-[2px] bg-[#26211d] p-1.5">
                        <img
                          src={v.image}
                          alt=""
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                      <p className="mt-3 text-[11px] uppercase text-[#6b6157]">
                        {s.date} · {categorie.find((c) => c.id === s.idCategorie)?.nom}
                      </p>
                      <p className="mt-1 mb-5 text-xl text-[#2b2520] underline-offset-4 group-hover:underline">
                        {s.nom}
                      </p>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        </article>

      </div>
    </div>
  )
}
