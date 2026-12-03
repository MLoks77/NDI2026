import './App.css'

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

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
      </nav>
      <section>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </section>
    </BrowserRouter>
  )
}

export default App
