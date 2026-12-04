import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import gsap from 'gsap'

import { VIEWBOX, placerSalle } from '../../data/planMusee.js'

import {
  SALLES, animationsReduites, lireLieu, memoriserLieu, pointA, pointsDuLieu, trajet,
} from '../../composants/PlanComps/planOutils.js'

import FondPlan from '../../composants/PlanComps/FondPlan.jsx'
import Itineraire from '../../composants/PlanComps/Itineraire.jsx'
import OeuvreSalle from '../../composants/PlanComps/OeuvreSalle.jsx'
import Bonhomme from '../../composants/PlanComps/Bonhomme.jsx'

export default function Plan() {
  const navigate = useNavigate()
  const [lieu] = useState(lireLieu)
  const [survol, setSurvol] = useState(null)
  const [focusClavier, setFocusClavier] = useState(null)
  const [destination, setDestination] = useState(null)
  const [taille, setTaille] = useState(() => ({ w: window.innerWidth, h: window.innerHeight - 140 }))

  const zoneRef = useRef(null)
  const pageRef = useRef(null)
  const pinRef = useRef(null)
  const membresRef = useRef({})
  const imagesRef = useRef({})
  const cadresRef = useRef({})
  const animRef = useRef(null)

  useLayoutEffect(() => {
    const zone = zoneRef.current
    const mesurer = () => setTaille({ w: zone.clientWidth, h: zone.clientHeight })
    mesurer()
    const obs = new ResizeObserver(mesurer)
    obs.observe(zone)
    return () => obs.disconnect()
  }, [])

  useEffect(() => () => animRef.current?.kill(), [])

  const portrait = taille.w < taille.h
  const vb = VIEWBOX[portrait ? 'portrait' : 'paysage']
  const echelle = Math.min(taille.w / vb.w, taille.h / vb.h) || 1
  const fs = Math.max(17, 12.5 / echelle)
  const fsPetit = Math.max(11, 9.5 / echelle)
  const tailleBonhomme = Math.min(2, Math.max(1.3, 0.75 / echelle))

  const placements = useMemo(
    () => Object.fromEntries(SALLES.map((s) => [s.id, placerSalle(s.id, portrait)])),
    [portrait],
  )

  const pinRepos = pointsDuLieu(lieu, portrait).arret
  useLayoutEffect(() => {
    if (destination !== null) return
    pinRef.current.setAttribute('transform', `translate(${pinRepos.x} ${pinRepos.y})`)
  }, [pinRepos.x, pinRepos.y, destination])

  const cible = destination ?? survol
  const route = cible !== null && cible !== lieu ? trajet(lieu, cible, portrait) : null

  // Clic sur une salle : le bonhomme marche jusqu'à elle, puis fondu et changement de page
  const visiter = (salle) => {
    if (destination !== null) return
    const url = `/plan/${salle.id}`
    memoriserLieu(salle.id)

    if (animationsReduites()) {
      navigate(url)
      return
    }
    setDestination(salle.id)

    const tl = gsap.timeline({ onComplete: () => navigate(url) })

    if (salle.id !== lieu) {
      const chemin = trajet(lieu, salle.id, portrait)
      const progression = { d: 0 }
      const m = membresRef.current
      tl.to(progression, {
        d: chemin.total,
        duration: Math.min(2.6, Math.max(1.2, 0.9 + chemin.total / 750)),
        ease: 'sine.inOut',
        onUpdate: () => {
          const p = pointA(chemin, progression.d)
          pinRef.current.setAttribute('transform', `translate(${p.x} ${p.y})`)
          const avance = progression.d / (chemin.total || 1)
          const pas = Math.sin(progression.d / 11) * Math.sin(Math.PI * avance)
          m.jambeG.setAttribute('transform', `rotate(${pas * 28} 0 -14)`)
          m.jambeD.setAttribute('transform', `rotate(${-pas * 28} 0 -14)`)
          m.brasG.setAttribute('transform', `rotate(${-pas * 24} 0 -24)`)
          m.brasD.setAttribute('transform', `rotate(${pas * 24} 0 -24)`)
          m.corps.setAttribute('transform', `translate(0 ${-Math.abs(pas) * 1.5})`)
        },
      })
    }

    tl.to(imagesRef.current[salle.id], { opacity: 0, duration: 0.7, ease: 'power2.inOut' }, '+=0.1')
      .to(cadresRef.current[salle.id], { opacity: 0, duration: 0.8, ease: 'power2.inOut' }, '<0.2')
      .to(pageRef.current, { opacity: 0, duration: 0.6, ease: 'power2.inOut' }, '<0.25')

    animRef.current = tl
  }

  const surFocus = (id, e) => {
    setSurvol(id)
    if (e.currentTarget.matches(':focus-visible')) setFocusClavier(id)
  }
  const surBlur = () => {
    setSurvol(null)
    setFocusClavier(null)
  }

  return (
    <section className="flex h-dvh flex-col overflow-hidden bg-[#f6f2ea] pt-24 md:pt-20">
      <div ref={pageRef} className="flex min-h-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center justify-between gap-6 px-4 md:h-16 md:px-8">
          <div className="min-w-0">
            <h1 className="font-mono text-xl leading-tight text-black font-semibold md:text-2xl uppercase">Plan du musée</h1>
          </div>
        </div>

        <div className="min-h-0 flex-1 px-2 pb-2 md:px-6 md:pb-6">
          <div ref={zoneRef} className="plan-feuille relative h-full w-full overflow-hidden rounded-xl md:rounded-2xl">
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
              preserveAspectRatio="xMidYMid meet"
              role="group"
              aria-label="Plan interactif du niveau 0. Chaque œuvre mène à sa salle."
            >
              <defs>
                <filter id="plan-ombre" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="7" />
                </filter>
              </defs>

              <FondPlan portrait={portrait} cible={cible} onSurvol={setSurvol} onVisiter={visiter} />

              {route && <Itineraire key={`${cible}-${portrait}`} route={route} />}

              {SALLES.map((s) => (
                <OeuvreSalle
                  key={s.id}
                  salle={s}
                  placement={placements[s.id]}
                  focusClavier={focusClavier === s.id}
                  fs={fs}
                  fsPetit={fsPetit}
                  onVisiter={visiter}
                  onSurvol={setSurvol}
                  onFocus={surFocus}
                  onBlur={surBlur}
                  refCadre={(el) => (cadresRef.current[s.id] = el)}
                  refImage={(el) => (imagesRef.current[s.id] = el)}
                />
              ))}

              <Bonhomme
                refPin={pinRef}
                enregistrerMembre={(nom, el) => (membresRef.current[nom] = el)}
                taille={tailleBonhomme}
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
