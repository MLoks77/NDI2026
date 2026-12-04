import Landing from "../composants/landing"
import AccueilRedirect from "../composants/accueil/accueilRedirect"
import AccueilInfos from "../composants/accueil/accueilInfos"

export default function Accueil() {
  return (
        <section className="min-h-screen w-full">
            <Landing/>
            <AccueilRedirect/>
            <AccueilInfos/>
        </section>
  )
}