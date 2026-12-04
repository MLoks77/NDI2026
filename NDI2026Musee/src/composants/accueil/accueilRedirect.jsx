import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaArrowRightLong } from 'react-icons/fa6'
import pattern from '../../images/pattern.svg'

gsap.registerPlugin(ScrollTrigger)

import plan from '../../images/img1.webp'
import categorie from '../../images/img2.webp'
import carte from '../../images/img3.webp'

const cases = [
  {
    titre: 'Plan du musée',
    texte: 'Parcourez les salles thématiques',
    url: '/plan',
    image: plan,
    placeholder: 'from-[#6e5b45] to-[#2b2520]',
  },
  {
    titre: 'Catégories',
    texte: 'Toutes les inventions, par thème',
    url: '/categories',
    image: categorie,
    placeholder: 'from-[#FFA041] to-[#6e5b45]',
  },
  {
    titre: 'Carte du monde',
    texte: 'Les réussites, pays par pays',
    url: '/carte',
    image: carte,
    placeholder: 'from-[#1f3a52] to-[#0f1a24]',
  },
]

export default function AccueilRedirect() {
  const racineRef = useRef(null)

  // Apparition des cases quand la section arrive à l'écran, l'une après l'autre
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.case-redirect', {
        opacity: 0,
        y: 60,
        scale: 0.96,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        clearProps: 'transform,opacity', // rend la main au CSS (effet de survol)
        scrollTrigger: {
          trigger: racineRef.current,
          start: 'top 75%', // quand le haut de la section atteint 75 % de l'écran
          once: true,
        },
      })
    }, racineRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={racineRef}
      aria-labelledby="titre-explorer"
      className="w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${pattern})` }}
    >
      <div className="mx-auto w-full max-w-352 bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-36">
      <h2 id="titre-explorer" className="sr-only">
        Explorer le musée
      </h2>

      <ul className="grid gap-6 md:grid-cols-3">
        {cases.map((c) => (
          <li key={c.url} className="case-redirect">
            <Link
              to={c.url}
              className="group relative block aspect-3/4 overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b2520]"
            >
              {c.image ? (
                <img
                  src={c.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-linear-to-br transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none ${c.placeholder}`}
                />
              )}

             
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-serif text-2xl sm:text-3xl">{c.titre}</h3>
                <p className="mt-2 text-sm text-white/85">{c.texte}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                  Découvrir
                  <FaArrowRightLong
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
                  />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      </div>
      </div>
    </section>
  )
}
