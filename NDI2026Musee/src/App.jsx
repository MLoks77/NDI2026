import './App.css'

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Labyrinthe from './labyrinthe/Labyrinthe.jsx'

function Home() {
  return <h1>Accueil</h1>
}

function NotFound() {
  return <h1>Page introuvable</h1>
}

function App() {

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Accueil</Link>
        {' · '}
        <Link to="/labyrinthe">Labyrinthe</Link>
      </nav>
      <section>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/labyrinthe" element={<Labyrinthe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </section>
    </BrowserRouter>
  )
}

export default App
