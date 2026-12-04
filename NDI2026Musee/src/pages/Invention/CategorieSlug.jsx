import { Link, useParams } from 'react-router-dom'
import { FaArrowLeftLong } from 'react-icons/fa6'
import ItemsMap from '../../composants/ItemsMap.jsx'

// Objets provisoires, en attendant les vraies données
const itemsPlaceholder = [
  {
    id: 'objet-1',
    annee: 2031,
    reel: false,
    nom: "Nom de l'objet 1",
    resume: "Courte description de l'objet exposé.",
  },
  {
    id: 'objet-2',
    annee: 2018,
    reel: true,
    nom: "Nom de l'objet 2",
    resume: "Courte description de l'objet exposé.",
  },
]

export default function CategorieSlug() {
  // Identifiant pris dans l'URL, pour que les liens vers les objets fonctionnent
  const { categorieId } = useParams()

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <Link
        to="/plan"
        className="inline-flex items-center gap-2 text-sm text-[#6e5b45] hover:underline"
      >
        <FaArrowLeftLong aria-hidden="true" /> Retour au plan
      </Link>
      <h1 className="font-serif mt-6 text-4xl">Nom de la salle</h1>
      <p className="mt-4 text-[#5c534a]">
        Description de la salle : le thème, ce qu'on y découvre et pourquoi ces
        réussites méritent d'être exposées.
      </p>

      <ItemsMap categorieId={categorieId} items={itemsPlaceholder} />
    </section>
  )
}
