// Page des catégories : liste des salles thématiques du musée

import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { FaArrowRightLong } from 'react-icons/fa6'
import Header from '../composants/header.jsx'
import { categorie } from '../data/categorie.js'
import { invention } from '../data/invention.js'

const numero = (id) => String(id).padStart(2, '0')

const resume = (salle) => {
  const annees = invention.filter((i) => i.idCategorie === salle.id).map((i) => Number(i.date))
  return {
    nombre: annees.length,
    periode: annees.length ? `${Math.min(...annees)} → ${Math.max(...annees)}` : null,
  }
}

export default function CategorieListe() {
  const racineRef = useRef(null)

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power2.out' } })
        .from('.banniere-contenu > *', { opacity: 0, y: 12, stagger: 0.08, duration: 0.8 })
        .from('.categorie-ligne', { opacity: 0, y: 12, stagger: 0.08, duration: 0.6 }, '-=0.4')
    }, racineRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={racineRef} className="min-h-[100dvh] bg-[#f6f2ea]">
      <Header
        surtitre="Musée 46"
        titre="CATÉGORIES"
        sousTitre={`${invention.length} réussites de l'Humanité, de 2006 à 2046`}
      />

      <ul className="mx-auto max-w-5xl px-4 py-10 sm:px-8 md:py-14">
        {categorie.map((salle) => {
          const { nombre, periode } = resume(salle)
          return (
            <li key={salle.id} className="categorie-ligne border-b border-[#2b2520]/15 first:border-t">
              <Link
                to={`/plan/${salle.id}`}
                className="group grid items-center gap-5 py-6 sm:grid-cols-[12rem_1fr_auto] sm:gap-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b45309]"
              >
                <img
                  src={salle.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover sm:w-48"
                />
                <div>
                  <p className="font-mono text-sm text-[#6e5b45]">
                    Salle {numero(salle.id)}
                    {periode && ` · ${periode}`}
                  </p>
                  <h2 className="mt-1 text-2xl text-[#2b2520] sm:text-3xl">{salle.nom}</h2>
                  <p className="mt-2 text-[#5c534a]">{salle.description}</p>
                  <p className="mt-3 text-sm font-bold text-[#2b2520]">
                    {nombre} invention{nombre > 1 ? 's' : ''}
                  </p>
                </div>
                <span className="flex items-center gap-2 text-sm font-medium uppercase text-[#8a4b0f]">
                  Entrer
                  <FaArrowRightLong
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
