import { Link } from 'react-router-dom'
import { FaArrowRightLong } from 'react-icons/fa6'

// Frise chronologique des inventions d'une salle.
// items : inventions déjà triées, enrichies de { annee, futur, texte, auteur }
export default function ItemsMap({ categorieId, items }) {
  if (items.length === 0) {
    return (
      <p className="mt-12 text-[#5c534a]">
        Cette salle est encore vide… ses souvenirs se sont peut-être effacés.
      </p>
    )
  }

  return (
    <section aria-labelledby="titre-frise" className="mt-16">
      <h2 id="titre-frise" className="text-xs uppercase tracking-[0.2em] text-[#6e5b45]">
        Les œuvres, de la plus ancienne à la plus récente
      </h2>

      <ol className="relative mt-8 border-l-2 border-dashed border-[#d8c7ad] pl-8 sm:pl-12">
        {items.map((item) => (
          <li key={item.id} className="frise-item relative pb-12 last:pb-0">
            {/* Point sur la frise */}
            <span
              aria-hidden="true"
              className={`absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 sm:-left-[57px] ${
                item.futur ? 'border-[#ffa041] bg-[#fff4e6]' : 'border-[#6e5b45] bg-white'
              }`}
            />
            <p className="flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-3xl text-[#6e5b45]">{item.annee}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs uppercase tracking-wider ${
                  item.futur ? 'bg-[#fff0dc] text-[#8a4b0f]' : 'bg-[#efe8dc] text-[#5c534a]'
                }`}
              >
                {item.futur ? 'Souvenir du futur' : 'Réel'}
              </span>
            </p>
            <h3 className="font-serif mt-2 text-2xl sm:text-3xl">{item.nom}</h3>
            {(item.auteur || item.provenance) && (
              <p className="mt-1 text-sm text-[#6e5b45]">
                {[item.auteur, item.provenance].filter(Boolean).join(' · ')}
              </p>
            )}
            <p className="mt-3 max-w-2xl text-[#5c534a]">{item.texte}</p>
            <Link
              to={`/plan/${categorieId}/${item.id}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#8a4b0f] underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-[#b45309]"
            >
              Voir la fiche <span className="sr-only">de {item.nom}</span>
              <FaArrowRightLong aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
