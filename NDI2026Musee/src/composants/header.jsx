const placeholder = "https://placehold.co/2180x600"

export default function Header({ surtitre, titre, sousTitre, image = placeholder, className = "" }) {
    return (
        <header className={`relative isolate flex min-h-48 items-center justify-center overflow-hidden border-b border-[#2b2520]/10 px-4 py-10 text-center md:min-h-64 md:py-14 ${className}`}>
            <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#f6f2ea]/80" />

            <div className="banniere-contenu">
                {surtitre && (
                    <p className="text-[15px] uppercase text-black underline underline-offset-3">
                        {surtitre}
                    </p>
                )}
                {titre && (
                    <h1 className="mx-auto mt-3 max-w-4xl font-impact font-bold text-4xl leading-tight text-[#2b2520] sm:text-5xl md:text-6xl">
                        {titre}
                    </h1>
                )}
                {sousTitre && (
                    <p className="mt-3 text-sm text-[#4a423a]">{sousTitre}</p>
                )}
            </div>
        </header>
    )
}
