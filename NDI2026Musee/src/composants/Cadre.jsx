// Photographie encadrée façon musée : cadre sombre, passe-partout clair, format 4:3.
// Même rendu que les œuvres du plan. credit : { auteur, licence, source } (optionnel).
// children : éléments posés sur le cadre (ex. étiquette de date).
export default function Cadre({ image, alt = '', credit, className = '', children }) {
  return (
    <figure className={className}>
      <div className="relative rounded-[3px] bg-[#26211d] p-[3%] shadow-[0_18px_40px_-18px_rgba(43,37,32,0.55)]">
        {children}
        <div className="bg-[#faf7f1] p-[5%]">
          <img
            src={image}
            alt={alt}
            className="aspect-[4/3] w-full object-cover"
            draggable="false"
          />
        </div>
      </div>
      {credit && (
        <figcaption className="mt-3 text-xs text-[#6b6157]">
          Photo : {credit.auteur} · {credit.licence} ·{' '}
          <a
            href={credit.source}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-[#2b2520]"
          >
            Wikimedia Commons<span className="sr-only"> (nouvel onglet)</span>
          </a>
        </figcaption>
      )}
    </figure>
  )
}
