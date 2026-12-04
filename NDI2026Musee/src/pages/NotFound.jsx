// Page 404 : « souvenir effacé »

import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-[#6e5b45]">Erreur 404</p>
      <h1 className="font-serif mt-4 text-4xl sm:text-5xl">Souvenir effacé</h1>
      <p className="mx-auto mt-6 max-w-md text-[#5c534a]">
        Ce fragment du futur s’est dissipé avant que nous puissions l’exposer.
      </p>
      <Link
        to="/plan"
        className="mt-10 inline-block border border-[#2b2520] px-6 py-3 text-sm tracking-wide transition-colors hover:bg-[#2b2520] hover:text-white"
      >
        Revenir au plan du musée
      </Link>
    </section>
  )
}
