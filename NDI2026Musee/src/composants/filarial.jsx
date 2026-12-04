import { Link } from 'react-router-dom'

// Fil d'Ariane. etapes : [{ nom, url }], la dernière est la page courante (sans url).
export default function FilArial({ etapes = [] }) {
  return (
    <nav aria-label="Fil d'Ariane">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] tracking-wide text-[#6b6157]">
        {etapes.map((etape, i) => {
          const derniere = i === etapes.length - 1
          return (
            <li key={etape.nom} className="flex items-center gap-2">
              {derniere || !etape.url ? (
                <span aria-current={derniere ? 'page' : undefined} className="text-[#2b2520]">
                  {etape.nom}
                </span>
              ) : (
                <Link
                  to={etape.url}
                  className="underline-offset-4 transition-colors hover:text-[#2b2520] hover:underline focus-visible:outline-2 focus-visible:outline-[#b45309]"
                >
                  {etape.nom}
                </Link>
              )}
              {!derniere && (
                <span aria-hidden="true" className="text-[#2b2520]/30">
                  /
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
