// Page d'accueil : landing, redirections, présentation et crédits

import Landing from "../composants/landing"
import AccueilRedirect from "../composants/accueil/accueilRedirect"
import AccueilInfos from "../composants/accueil/accueilInfos"
import AccueilCredits from "../composants/accueil/accueilCredits"

export default function Accueil() {
  return (
        <section className="min-h-screen w-full">
            <Landing/>
            <AccueilRedirect/>
            <AccueilInfos/>
            <AccueilCredits/>
        </section>
  )
}