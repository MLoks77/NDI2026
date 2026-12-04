import { Link } from 'react-router-dom'
import { FaArrowLeftLong } from 'react-icons/fa6'

export default function ItemDetails() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link
        to="/plan"
        className="inline-flex items-center gap-2 text-sm text-[#6e5b45] hover:underline"
      >
        <FaArrowLeftLong aria-hidden="true" /> Retour au plan
      </Link>

      <p className="mt-10 text-xs uppercase tracking-[0.2em] text-[#6e5b45]">
        2035 · Souvenir du futur
      </p>
      <h1 className="font-serif mt-3 text-4xl sm:text-5xl">Nom de l'invention</h1>
      <p className="mt-6 text-lg text-[#5c534a]">
        Résumé de l'invention : ce qu'elle est, comment elle est née et pourquoi
        elle a changé le quotidien de l'Humanité.
      </p>

      <dl className="mt-12 grid gap-6 border-t border-[#e8ddcc] pt-8 sm:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-[0.2em] text-[#6e5b45]">Par</dt>
          <dd className="mt-2">Nom des inventeurs</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.2em] text-[#6e5b45]">Salle</dt>
          <dd className="mt-2">Nom de la salle</dd>
        </div>
      </dl>
    </article>
  )
}
