import { Link, NavLink } from 'react-router-dom'
import logo from "../images/logo-512.png"

const lienClasses = ({ isActive }) =>
  `px-1 py-1 text-md tracking-wide transition-colors hover:text-black ${
    isActive ? 'text-[#6e5b45] underline underline-offset-8' : 'text-[#5c534a]'
  }`

const pages = [
  { nom: 'Accueil', url: '/' },
  { nom: 'Catégories', url: '/categories' },
  { nom: 'Plan du musée', url: '/plan' },
  { nom: 'Carte', url: '/carte' },
]

import { MdContactSupport } from "react-icons/md";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <nav
        aria-label="Navigation principale"
        className="flex w-full items-center justify-between py-4 pr-6"
      >
        <Link to="/" className="ml-4 shrink-0">
          <img
            src={logo}
            className="h-12 w-auto"
          />
        </Link>
        <ul className="border-[#ffa041d3] border-3 ml-auto flex gap-6 bg-amber-50 rounded-full py-3 px-6">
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
        <Link to="/credits" aria-label="Crédits" className="ml-4 text-3xl bg-amber-50 p-2 rounded-full border-[#ffa041d3] border-3">
          <MdContactSupport aria-hidden="true" />
        </Link>
      </nav>
    </header>
  )
}
