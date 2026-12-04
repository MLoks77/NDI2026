import { Link } from 'react-router-dom'

export default function ItemsMap({ categorieId, items }) {
  return (
    <section aria-label="Objets exposés" className="mt-12">
      <ul className="grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              to={`/plan/${categorieId}/${item.id}`}
              className="block h-full border border-[#e8ddcc] p-6 transition-colors hover:border-[#d8c7ad] hover:bg-[#faf7f2]"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#6e5b45]">
                {item.annee} · {item.reel ? 'Réel' : 'Souvenir du futur'}
              </p>
              <h2 className="font-serif mt-3 text-2xl">{item.nom}</h2>
              <p className="mt-3 text-sm text-[#5c534a]">{item.resume}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
