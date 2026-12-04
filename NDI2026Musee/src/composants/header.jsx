// Bannière de haut de page : image de fond, surtitre, titre et sous-titre

import pattern from '../images/pattern.svg'

export default function Header({ surtitre, titre, sousTitre, image = pattern, className = "" }) {
    return (
        <header className={`relative isolate flex min-h-72 items-center justify-center overflow-hidden bg-[#2b2520] px-4 pb-12 pt-32 text-center md:min-h-96 md:pb-16 md:pt-36 ${className}`}>
            <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/45" />

            <div className="banniere-contenu">
                {surtitre && (
                    <p className="text-[15px] uppercase text-[#f6f2ea] underline underline-offset-3">
                        {surtitre}
                    </p>
                )}
                {titre && (
                    <h1 className="mx-auto mt-3 max-w-4xl font-impact font-bold text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
                        {titre}
                    </h1>
                )}
                {sousTitre && (
                    <p className="mt-3 text-sm text-[#f6f2ea]">{sousTitre}</p>
                )}
            </div>
        </header>
    )
}
