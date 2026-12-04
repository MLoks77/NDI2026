// Barre de navigation fixe, avec menu déroulant sur mobile

import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { MdContactSupport } from 'react-icons/md'
import { FaBars, FaTimes } from 'react-icons/fa'
import logo from '../images/logo-512.png'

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

export default function Navbar() {
  const [menuOuvert, setMenuOuvert] = useState(false)
  const fermerMenu = () => setMenuOuvert(false)

  useEffect(() => {
    if (!menuOuvert) return
    const auClavier = (e) => {
      if (e.key === 'Escape') setMenuOuvert(false)
    }
    window.addEventListener('keydown', auClavier)
    return () => window.removeEventListener('keydown', auClavier)
  }, [menuOuvert])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <nav
        aria-label="Navigation principale"
        className="relative flex w-full items-center justify-between py-4 pr-4 md:pr-6"
      >
        <Link to="/" onClick={fermerMenu} className="ml-4 shrink-0">
          <img
            src={logo}
            alt="Musée 2006 — 2046, retour à l'accueil"
            className="h-12 w-auto"
          />
        </Link>

        {/* Ordinateur : liens en ligne + icône crédits */}
        <ul className="ml-auto hidden gap-6 rounded-full border-3 border-[#ffa041d3] bg-amber-50 px-6 py-3 md:flex">
          {pages.map((page) => (
            <li key={page.url}>
              <NavLink to={page.url} end={page.url === '/'} className={lienClasses}>
                {page.nom}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link
          to="/credits"
          aria-label="Crédits"
          className="ml-4 hidden rounded-full border-3 border-[#ffa041d3] bg-amber-50 p-2 text-3xl md:block"
        >
          <MdContactSupport aria-hidden="true" />
        </Link>

        {/* Mobile : bouton menu */}
        <button
          type="button"
          onClick={() => setMenuOuvert((o) => !o)}
          aria-expanded={menuOuvert}
          aria-controls="menu-mobile"
          aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="flex h-12 w-12 items-center justify-center rounded-full border-3 border-[#ffa041d3] bg-amber-50 text-xl text-[#2b2520] md:hidden"
        >
          {menuOuvert ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>

        {/* Mobile : menu déroulant */}
        {menuOuvert && (
          <ul
            id="menu-mobile"
            className="absolute inset-x-4 top-full flex flex-col gap-1 rounded-3xl border-3 border-[#ffa041d3] bg-amber-50 p-4 shadow-lg md:hidden"
          >
            {pages.map((page) => (
              <li key={page.url}>
                <NavLink
                  to={page.url}
                  end={page.url === '/'}
                  onClick={fermerMenu}
                  className={(etat) => `block py-2 text-lg ${lienClasses(etat)}`}
                >
                  {page.nom}
                </NavLink>
              </li>
            ))}
            <li className="mt-1 border-t border-[#ffa041d3]/50 pt-2">
              <NavLink
                to="/credits"
                onClick={fermerMenu}
                className={(etat) => `flex items-center gap-2 py-2 text-lg ${lienClasses(etat)}`}
              >
                <MdContactSupport aria-hidden="true" className="text-2xl" />
                Crédits
              </NavLink>
            </li>
          </ul>
        )}
      </nav>
    </header>
  )
}
