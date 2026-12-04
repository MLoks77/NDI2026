// Pied de page : liens vers les pages et logo (masqué sur le plan et la carte)

import { NavLink, useLocation } from 'react-router-dom'
import logo from '../images/logo-512.png'

const pages = [
  { nom: 'Accueil', url: '/' },
  { nom: 'Catégories', url: '/categories' },
  { nom: 'Plan du musée', url: '/plan' },
  { nom: 'Carte', url: '/carte' },
  { nom: 'Crédits', url: '/credits' },
]

const lienClasses = ({ isActive }) =>
  `px-1 py-1 text-sm tracking-wide transition-colors hover:text-black ${
    isActive ? 'text-[#6e5b45] underline underline-offset-8' : 'text-[#5c534a]'
  }`

export default function Footer() {
  const { pathname } = useLocation()
  if (pathname === '/plan' || pathname === '/carte') return null

  return (
    <footer className="border-t border-[#e8ddcc] bg-[#faf7f2]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-8">
        <nav aria-label="Navigation du pied de page">
          <ul className="flex flex-wrap justify-center gap-6">
            {pages.map((page) => (
              <li key={page.url}>
                <NavLink
                  to={page.url}
                  end={page.url === '/'}
                  className={lienClasses}
                >
                  {page.nom}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <hr className="w-full border-t border-[#5c534a] opacity-20" />

        <img src={logo} alt="Musée 2006 — 2046" className="h-16 w-auto" />
      </div>
    </footer>
  )
}
