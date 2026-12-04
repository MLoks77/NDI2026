// Accueil : présentation de l'équipe et lien vers les crédits

import { Link } from 'react-router-dom'
import { FaArrowRightLong } from 'react-icons/fa6'
import pattern from '../../images/pattern.svg'

export default function AccueilCredits() {
  return (
    <section
      aria-labelledby="titre-accueil-credits"
      className="w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${pattern})` }}
    >
      <div className="mx-auto w-full max-w-352 bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-24 text-center">
          <h2 id="titre-accueil-credits" className="
           text-3xl text-[#2b2520] sm:text-4xl">
            Les voyageurs du temps
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5c534a] sm:text-lg">
            Ce musée a été imaginé et construit en une nuit, pendant la Nuit de
            l'Info 2026, par une équipe d'étudiants en MMI. Découvrez qui se
            cache derrière ces souvenirs du futur.
          </p>
          <Link
            to="/credits"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#FFA041] px-7 py-3 font-medium text-[#2b2520] transition-colors hover:bg-[#ffb468] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b2520]"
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
