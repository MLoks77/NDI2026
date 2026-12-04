// Accueil : présentation de l'équipe et lien vers les crédits

import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaArrowRightLong } from 'react-icons/fa6'
import pattern from '../../images/pattern.svg'

gsap.registerPlugin(ScrollTrigger)

export default function AccueilCredits() {
  const racineRef = useRef(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.credits-apparition', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: racineRef.current,
          start: 'top 75%',
          once: true,
        },
      })
    }, racineRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={racineRef}
      aria-labelledby="titre-accueil-credits"
      className="w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${pattern})` }}
    >
      <div className="mx-auto w-full max-w-352 bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-24 text-center">
          <h2 id="titre-accueil-credits" className="credits-apparition text-3xl text-[#2b2520] sm:text-4xl">
            Les voyageurs du temps
          </h2>
          <p className="credits-apparition mt-4 max-w-xl text-base leading-relaxed text-[#5c534a] sm:text-lg">
            Ce musée a été imaginé et construit en une nuit, pendant la Nuit de
            l'Info 2026, par une équipe d'étudiants en MMI. Découvrez qui se
            cache derrière ces souvenirs du futur.
          </p>
          <Link
            to="/credits"
            className="credits-apparition group mt-8 inline-flex items-center gap-3 rounded-full bg-[#FFA041] px-7 py-3 font-medium text-[#2b2520] transition-colors hover:bg-[#ffb468] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b2520]"
          >
            Voir l'équipe
            <FaArrowRightLong
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
