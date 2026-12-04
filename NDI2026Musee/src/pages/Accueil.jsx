import Landing from "../composants/landing"
import AccueilRedirect from "../composants/accueil/accueilRedirect"

export default function Accueil() {
  return (
        <section className="min-h-screen w-full">
            <Landing/>
            <section className="bg-[#ffa041d3] h-3  0 w-full"></section>
            <AccueilRedirect/>
        </section>
  )
}