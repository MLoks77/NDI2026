// Racine de l'application : navbar, routes des pages et footer

import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './composants/navbar.jsx'
import Footer from './composants/footer.jsx'
import Accueil from './pages/Accueil.jsx'
import Plan from './pages/Invention/Plan.jsx'
import CategorieListe from './pages/CategorieListe.jsx'
import CategorieSlug from './pages/Invention/CategorieSlug.jsx'
import ItemDetails from './pages/Invention/ItemDetails.jsx'
import NotFound from './pages/NotFound.jsx'
import Carte from './pages/Carte.jsx'
import Credits from './pages/Credits.jsx'

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-white text-[#2b2520]">
        <Navbar />
        <main id="contenu" className="flex-1">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/categories" element={<CategorieListe />} />
            <Route path="/plan" element={<Plan />} />
            <Route path="/plan/:categorieId" element={<CategorieSlug />} />
            <Route path="/plan/:categorieId/:itemId" element={<ItemDetails />} />
            <Route path="/carte" element={<Carte />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/credits" element={<Credits />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
