import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPause, FaPlay } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'
import LandingVideo from '../videos/Landing.mp4'

// Pas de lecture automatique si l'utilisateur a demandé moins d'animations
const mouvementReduit =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Landing() {
  const videoRef = useRef(null)
  const [enLecture, setEnLecture] = useState(!mouvementReduit)

  // Bouton pause / lecture : obligatoire pour une vidéo qui démarre seule (WCAG 2.2.2)
  const basculerLecture = () => {
    const video = videoRef.current
    if (video.paused) {
      video.play()
      setEnLecture(true)
    } else {
      video.pause()
      setEnLecture(false)
    }
  }

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <video
        ref={videoRef}
        src={LandingVideo}
        autoPlay={!mouvementReduit}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="h-full w-full object-cover"
      />

      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
        <h1 className="font-serif mt-4 max-w-3xl text-4xl leading-tight sm:text-6xl">
          Les réussites de l'Humanité
        </h1>
        <p className="mt-6 max-w-xl text-base text-white/90 sm:text-lg">
          Un aperçu sur votre futur. Découvrez les avancées des 20 prochaines années dont nous avons fait la découverte.
        </p>
        <Link
          to="/plan"
          className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#FFA041] px-7 py-3 font-medium text-[#2b2520] transition-colors hover:bg-[#ffb468] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Entrer dans le musée
          <FaArrowRightLong aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none" />
        </Link>
      </div>

      <button
        type="button"
        onClick={basculerLecture}
        aria-label={enLecture ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
        className="cursor-pointer absolute right-6 bottom-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-[#2b2520] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {enLecture ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
      </button>
    </section>
  )
}
