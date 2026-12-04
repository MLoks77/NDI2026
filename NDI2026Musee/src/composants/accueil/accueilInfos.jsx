import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function AccueilInfos() {
    const racineRef = useRef(null)

    // Apparition au défilement : « 2046 » sort du flou (un souvenir qui revient),
    // puis le titre et les paragraphes montent l'un après l'autre
    useLayoutEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const ctx = gsap.context(() => {
            gsap.timeline({
                scrollTrigger: {
                    trigger: racineRef.current,
                    start: 'top 75%',
                    once: true,
                },
            })
                .from('.infos-annee', {
                    opacity: 0,
                    scale: 1.15,
                    filter: 'blur(16px)',
                    duration: 1.2,
                    ease: 'power2.out',
                    clearProps: 'all',
                })
                .from(
                    '.infos-texte > *',
                    {
                        opacity: 0,
                        y: 30,
                        duration: 0.8,
                        ease: 'power3.out',
                        stagger: 0.15,
                        clearProps: 'all',
                    },
                    '-=0.8',
                )
        }, racineRef)
        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={racineRef}
            aria-labelledby="titre-infos"
            className="w-full bg-[#ffa041d3] py-20 text-white"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-12 md:grid-cols-[minmax(0,36rem)_1fr] md:gap-16">
                <div className="infos-texte max-w-xl text-justify">
                    <h2 id="titre-infos" className="font-bold text-3xl sm:text-4xl">
                        Souvenirs d'un futur qui s'efface
                    </h2>
                    <p className="mt-6 text-base leading-relaxed sm:text-lg">
                        En tapant n'importe quoi dans le prompt d'une IA, nous avons été
                        projetés en 2046. Là-bas, malgré des épreuves parfois terribles,
                        l'Humanité a continué d'inventer, de soigner, de réparer et de
                        rêver. Nous en sommes revenus la tête pleine de souvenirs… qui
                        commencent déjà à s'effacer.
                    </p>
                    <p className="mt-4 text-base leading-relaxed sm:text-lg">
                        Ce musée rassemble les réussites de l'Humanité entre 2006 et 2046 :
                        les inventions bien réelles des vingt dernières années, et celles
                        que nous avons aperçues dans le futur. Savants un peu fous,
                        inventeurs du concours Lépine, collectifs passionnés ou heureux
                        hasards : chaque salle raconte une aventure humaine.<br></br><br></br>
                        Chaque œuvre indique clairement si elle est réelle ou rapportée de
                        2046. Entrez, explorez, laissez-vous inspirer : le futur se
                        construit dès aujourd'hui.
                    </p>
                </div>

                <p
                    aria-hidden="true"
                    className="infos-annee order-first text-center font-serif text-7xl leading-none sm:text-8xl md:order-0 lg:text-9xl"
                >
                    2046
                </p>
            </div>
        </section>
    )
}
