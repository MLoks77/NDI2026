import pattern from '../images/pattern.svg'

// Membres de l'équipe : ajouter une ligne par personne.
// lien : URL complète (portfolio, LinkedIn, GitHub…), ou '' s'il n'y en a pas.
// texteLien : texte affiché pour le lien (facultatif).
const membres = [
  { prenom: 'Maxime', nom: 'Derènes', formation: 'MMI 3', lien: 'https://www.linkedin.com/in/maxime-derènes-9b997932a/', texteLien: 'linkedin' },
  { prenom: 'Sébastian', nom: 'Chisiu', formation: 'MMI 3', lien: 'https://www.linkedin.com/in/sebastian-chisiu-a115bb338/', texteLien: "linkedin" },
]

export default function Credits() {
  return (
    <section
      aria-labelledby="titre-credits"
      className="min-h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${pattern})` }}
    >
      <div className="mx-auto min-h-screen w-full max-w-352 bg-white">
        <div className="mx-auto w-full max-w-7xl px-6 pt-32 pb-20">
          <h1 id="titre-credits" className="text-center font-serif text-4xl text-[#2b2520] sm:text-5xl">
            Crédits
          </h1>

          <div className="mx-auto mt-12 max-w-4xl overflow-x-auto">
            <table className="w-full border-collapse text-left text-[#2b2520]">
              <caption className="sr-only">Membres de l'équipe du projet</caption>
              <thead>
                <tr className="border-b-2 border-[#FFA041] text-xs uppercase tracking-[0.2em] text-[#6e5b45]">
                  <th scope="col" className="px-4 py-3 font-medium">Prénom</th>
                  <th scope="col" className="px-4 py-3 font-medium">Nom</th>
                  <th scope="col" className="px-4 py-3 font-medium">Formation</th>
                  <th scope="col" className="px-4 py-3 font-medium">Lien</th>
                </tr>
              </thead>
              <tbody>
                {membres.map((m, i) => (
                  <tr key={i} className="border-b border-[#e8ddcc] transition-colors hover:bg-[#faf7f2]">
                    <td className="px-4 py-4">{m.prenom}</td>
                    <td className="px-4 py-4 font-medium">{m.nom}</td>
                    <td className="px-4 py-4">{m.formation}</td>
                    <td className="px-4 py-4">
                      {m.lien ? (
                        <a
                          href={m.lien}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#b45309] underline underline-offset-4 transition-colors hover:text-[#2b2520] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b2520]"
                        >
                          {m.texteLien || 'Voir le profil'}
                          <span className="sr-only">
                            {' '}de {m.prenom} {m.nom} (nouvel onglet)
                          </span>
                        </a>
                      ) : (
                        <span aria-label="Aucun lien">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
