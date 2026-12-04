import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { categorie } from '../../data/categorie.js'
import { invention } from '../../data/invention.js'
import {
  BOUSSOLE, CIMAISES, HALL, LARGEUR_GEO, MARCHES, MOBILIER, MURS_INTERIEURS, MUR_EXTERIEUR,
  SALLES_PLAN, SIGNALETIQUE, SOL_BATIMENT, SOL_GALERIE, SOL_HALL, TABLEAU, VIEWBOX,
  orienter, placerSalle, portes,
} from '../../data/planMusee.js'

const ENCRE = '#2b2520'
const ACCENT = '#d9622b'
const SERIF = 'ui-serif, Georgia, Cambria, "Times New Roman", serif'

const SALLES = categorie.map((c) => ({
  ...c,
  numero: String(c.id).padStart(2, '0'),
  nb: invention.filter((i) => i.idCategorie === c.id).length,
}))
const PORTES = portes()

// Lieu où se trouve le visiteur : 'hall' ou l'id d'une salle (mémorisé pendant la visite)
const CLE_LIEU = 'musee-lieu'
const lireLieu = () => {
  try {
    const v = sessionStorage.getItem(CLE_LIEU)
    return v && SALLES_PLAN[v] ? Number(v) : 'hall'
  } catch {
    return 'hall'
  }
}
const memoriserLieu = (lieu) => {
  try {
    sessionStorage.setItem(CLE_LIEU, String(lieu))
  } catch {
    // stockage indisponible : on repartira du hall
  }
}

const animationsReduites = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------- Trajets ----------

const pointsDuLieu = (lieu, portrait) =>
  lieu === 'hall'
    ? { arret: orienter(HALL.arret, portrait), galerie: orienter(HALL.galerie, portrait) }
    : placerSalle(lieu, portrait)

// Ligne brisée -> courbe aux virages arrondis, échantillonnée, avec longueurs cumulées
const cheminArrondi = (points, rayon) => {
  const pts = points.filter(
    (p, i) => i === 0 || Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y) > 1,
  )
  const ech = [pts[0]]
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]]
    const lab = Math.hypot(b.x - a.x, b.y - a.y)
    const lbc = Math.hypot(c.x - b.x, c.y - b.y)
    const r = Math.min(rayon, lab / 2, lbc / 2)
    const p1 = { x: b.x - ((b.x - a.x) / lab) * r, y: b.y - ((b.y - a.y) / lab) * r }
    const p2 = { x: b.x + ((c.x - b.x) / lbc) * r, y: b.y + ((c.y - b.y) / lbc) * r }
    ech.push(p1)
    for (let k = 1; k <= 14; k++) {
      const t = k / 14
      const u = 1 - t
      ech.push({
        x: u * u * p1.x + 2 * u * t * b.x + t * t * p2.x,
        y: u * u * p1.y + 2 * u * t * b.y + t * t * p2.y,
      })
    }
  }
  if (pts.length > 1) ech.push(pts[pts.length - 1])
  const longueurs = [0]
  for (let i = 1; i < ech.length; i++) {
    longueurs.push(longueurs[i - 1] + Math.hypot(ech[i].x - ech[i - 1].x, ech[i].y - ech[i - 1].y))
  }
  return {
    ech,
    longueurs,
    total: longueurs[longueurs.length - 1],
    d: 'M' + ech.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L'),
  }
}

const trajet = (de, vers, portrait) => {
  const a = pointsDuLieu(de, portrait)
  const b = pointsDuLieu(vers, portrait)
  return cheminArrondi([a.arret, a.galerie, b.galerie, b.arret], 46)
}

const pointA = ({ ech, longueurs }, d) => {
  let i = 1
  while (i < longueurs.length - 1 && longueurs[i] < d) i++
  const seg = longueurs[i] - longueurs[i - 1] || 1
  const t = Math.min(1, Math.max(0, (d - longueurs[i - 1]) / seg))
  return {
    x: ech[i - 1].x + (ech[i].x - ech[i - 1].x) * t,
    y: ech[i - 1].y + (ech[i].y - ech[i - 1].y) * t,
  }
}

// ---------- Composant ----------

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
  const imagesRef = useRef({})
  const cadresRef = useRef({})
  const animRef = useRef(null)

  // Taille de la zone du plan : choisit l'orientation et l'échelle des textes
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
  // Tailles en unités SVG, pour garder un texte lisible quelle que soit l'échelle
  const fs = Math.max(17, 12.5 / echelle)
  const fsPetit = Math.max(11, 9.5 / echelle)
  const rayonPin = Math.max(10, 7 / echelle)

  const placements = useMemo(
    () => Object.fromEntries(SALLES.map((s) => [s.id, placerSalle(s.id, portrait)])),
    [portrait],
  )

  // Le pin est placé hors de React pour que l'animation ne soit jamais écrasée par un rendu
  const pinRepos = pointsDuLieu(lieu, portrait).arret
  useLayoutEffect(() => {
    if (destination !== null) return
    pinRef.current.setAttribute('transform', `translate(${pinRepos.x} ${pinRepos.y})`)
  }, [pinRepos.x, pinRepos.y, destination])

  const cible = destination ?? survol
  const route = cible !== null && cible !== lieu ? trajet(lieu, cible, portrait) : null
  const salleCible = SALLES.find((s) => s.id === cible)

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

    // 1. Le visiteur rejoint la salle en suivant la galerie
    if (salle.id !== lieu) {
      const chemin = trajet(lieu, salle.id, portrait)
      const progression = { d: 0 }
      tl.to(progression, {
        d: chemin.total,
        duration: Math.min(2.4, Math.max(1.1, 0.8 + chemin.total / 800)),
        ease: 'sine.inOut',
        onUpdate: () => {
          const p = pointA(chemin, progression.d)
          pinRef.current.setAttribute('transform', `translate(${p.x} ${p.y})`)
        },
      })
    }

    // 2. L'image s'efface, puis le cadre, puis le plan entier : la salle prend le relais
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
    <section className="flex h-[100dvh] flex-col overflow-hidden bg-[#f6f2ea] pt-14 md:pt-16">
      <div ref={pageRef} className="flex min-h-0 flex-1 flex-col">
        {/* En-tête du plan : titre à gauche, légende ou salle survolée à droite */}
        <div className="flex h-14 shrink-0 items-center justify-between gap-6 px-4 md:h-16 md:px-8">
          <div className="min-w-0">
            <h1 className="font-serif text-xl leading-tight text-[#2b2520] md:text-2xl">Plan du musée</h1>
            <p className="truncate text-[11px] uppercase tracking-[0.18em] text-[#6b6157]">
              Niveau 0 · {SALLES.length} salles · choisissez une œuvre
            </p>
          </div>

          <div className="hidden min-w-0 items-center gap-6 text-sm md:flex" aria-hidden="true">
            {salleCible ? (
              <p className="plan-apparition truncate text-[#2b2520]" key={salleCible.id}>
                <span className="mr-2 text-[11px] uppercase tracking-[0.18em] text-[#b45309]">
                  Salle {salleCible.numero}
                </span>
                <span className="font-serif text-lg">{salleCible.nom}</span>
                <span className="ml-3 text-[#6b6157]">
                  {salleCible.nb} invention{salleCible.nb > 1 ? 's' : ''} · Entrer →
                </span>
              </p>
            ) : (
              <ul className="plan-apparition flex items-center gap-6 text-[12px] text-[#6b6157]">
                <li className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full border-2 border-white bg-[#d9622b] shadow-[0_0_0_3px_rgba(217,98,43,0.2)]" />
                  Vous êtes ici
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 border-t-2 border-dotted border-[#d9622b]" />
                  Parcours
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-3 w-4 rounded-[1px] border-2 border-[#2b2520] bg-[#faf7f1]" />
                  Œuvre exposée
                </li>
              </ul>
            )}
          </div>
        </div>

        {/* Feuille du plan */}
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
                <pattern id="plan-hachures" width="12" height="12" patternUnits="userSpaceOnUse">
                  <path d="M0 12 L12 0" stroke={ENCRE} strokeOpacity="0.35" strokeWidth="1.2" />
                </pattern>
              </defs>

              {/* Architecture (dessinée en paysage, tournée en portrait) */}
              <g
                aria-hidden="true"
                transform={portrait ? `matrix(0 1 -1 0 ${LARGEUR_GEO} 0)` : undefined}
              >
                <path d={SOL_BATIMENT} fill="#fffdf9" />
                <path d={SOL_GALERIE} fill="#f2ece2" />
                <path d={SOL_HALL} fill="#f5efe6" />

                {SALLES.map((s) => (
                  <path
                    key={s.id}
                    d={SALLES_PLAN[s.id].sol}
                    className="plan-salle-sol"
                    data-actif={cible === s.id}
                    onMouseEnter={() => setSurvol(s.id)}
                    onMouseLeave={() => setSurvol(null)}
                    onClick={() => visiter(s)}
                  />
                ))}

                {/* Mobilier du hall */}
                <path d={MOBILIER.accueil} fill="#ece4d6" stroke={ENCRE} strokeWidth="2" />
                <rect {...MOBILIER.escalier} fill="url(#plan-hachures)" stroke={ENCRE} strokeWidth="2" />
                <path d={MOBILIER.boutique} stroke={ENCRE} strokeOpacity="0.45" strokeWidth="6" />
                <path d={MARCHES} stroke={ENCRE} strokeOpacity="0.5" strokeWidth="2" />

                {/* Portes, cimaises, murs */}
                <g fill="none" stroke={ENCRE} strokeOpacity="0.45" strokeWidth="1.5">
                  {PORTES.map((d) => (
                    <path key={d} d={d} />
                  ))}
                </g>
                <g stroke={ENCRE} strokeWidth="9" strokeLinecap="square" fill="none">
                  {CIMAISES.map((d) => (
                    <path key={d} d={d} />
                  ))}
                </g>
                <g stroke={ENCRE} strokeWidth="7" strokeLinecap="square" fill="none">
                  {MURS_INTERIEURS.map((d) => (
                    <path key={d} d={d} />
                  ))}
                </g>
                <path d={MUR_EXTERIEUR} fill="none" stroke={ENCRE} strokeWidth="16" strokeLinejoin="miter" />
              </g>

              {/* Signalétique (toujours lisible, quelle que soit l'orientation) */}
              <g aria-hidden="true" fill="#7a6f63" fontSize={fsPetit} letterSpacing="0.18em" textAnchor="middle">
                {SIGNALETIQUE.map(({ texte, x, y, axe, portrait: enPortrait }) => {
                  const p = portrait && enPortrait ? enPortrait : orienter({ x, y }, portrait)
                  return (
                    <text
                      key={texte + x}
                      x={p.x}
                      y={p.y}
                      transform={axe && portrait ? `rotate(90 ${p.x} ${p.y})` : undefined}
                      dominantBaseline="middle"
                    >
                      {texte.toUpperCase()}
                    </text>
                  )
                })}
              </g>

              {/* Boussole : le nord tourne avec le bâtiment */}
              {(() => {
                const p = orienter(BOUSSOLE, portrait)
                const r = Math.max(26, 18 / echelle)
                return (
                  <g aria-hidden="true" transform={`translate(${p.x} ${p.y})`}>
                    <circle r={r} fill="none" stroke={ENCRE} strokeOpacity="0.35" strokeWidth="1.5" />
                    <g transform={portrait ? 'rotate(90)' : undefined}>
                      <path d={`M0 ${-r * 0.8} L${r * 0.28} ${r * 0.25} L0 0 L${-r * 0.28} ${r * 0.25} Z`} fill={ENCRE} />
                    </g>
                    <text
                      x={portrait ? r + fsPetit * 0.9 : 0}
                      y={portrait ? 0 : -r - fsPetit * 0.6}
                      fontSize={fsPetit}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={ENCRE}
                    >
                      N
                    </text>
                  </g>
                )
              })()}

              {/* Parcours prévu vers la salle survolée ou choisie */}
              {route && (
                <path
                  key={`${cible}-${portrait}`}
                  d={route.d}
                  className="plan-apparition"
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="0.1 10"
                  vectorEffect="non-scaling-stroke"
                  aria-hidden="true"
                />
              )}

              {/* Les œuvres : une par salle, toutes au même format */}
              {SALLES.map((s) => {
                const { centre, cartelAuDessus } = placements[s.id]
                const x = centre.x - TABLEAU.w / 2
                const y = centre.y - TABLEAU.h / 2
                const actif = cible === s.id
                const yCartel = cartelAuDessus
                  ? [y - 14 - fs - 6, y - 14]
                  : [y + TABLEAU.h + 14 + fsPetit, y + TABLEAU.h + 14 + fsPetit + 6 + fs]
                return (
                  <g
                    key={s.id}
                    role="link"
                    tabIndex={0}
                    aria-label={`Salle ${s.numero}, ${s.nom} : ${s.nb} inventions. Entrer dans la salle.`}
                    className="plan-oeuvre"
                    data-actif={actif}
                    onClick={() => visiter(s)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        visiter(s)
                      }
                    }}
                    onMouseEnter={() => setSurvol(s.id)}
                    onMouseLeave={() => setSurvol(null)}
                    onFocus={(e) => surFocus(s.id, e)}
                    onBlur={surBlur}
                  >
                    <g ref={(el) => (cadresRef.current[s.id] = el)}>
                      <rect
                        x={x + 4}
                        y={y + 10}
                        width={TABLEAU.w}
                        height={TABLEAU.h}
                        fill={ENCRE}
                        opacity="0.22"
                        filter="url(#plan-ombre)"
                      />
                      <rect x={x} y={y} width={TABLEAU.w} height={TABLEAU.h} rx="2" fill="#26211d" />
                      <rect x={x + 6} y={y + 6} width={TABLEAU.w - 12} height={TABLEAU.h - 12} fill="#faf7f1" />
                      <svg
                        ref={(el) => (imagesRef.current[s.id] = el)}
                        x={x + 15}
                        y={y + 15}
                        width={TABLEAU.w - 30}
                        height={TABLEAU.h - 30}
                        overflow="hidden"
                      >
                        <image
                          href={s.image}
                          width="100%"
                          height="100%"
                          preserveAspectRatio="xMidYMid slice"
                          className="plan-oeuvre-image"
                          onLoad={(e) => e.currentTarget.classList.add('est-chargee')}
                        />
                      </svg>
                      {focusClavier === s.id && (
                        <rect
                          x={x - 10}
                          y={y - 10}
                          width={TABLEAU.w + 20}
                          height={TABLEAU.h + 20}
                          rx="6"
                          fill="none"
                          stroke="#b45309"
                          strokeWidth="3"
                          vectorEffect="non-scaling-stroke"
                        />
                      )}
                      {/* Cartel */}
                      <text textAnchor="middle" aria-hidden="true">
                        <tspan
                          x={centre.x}
                          y={yCartel[0]}
                          fontSize={fsPetit}
                          letterSpacing="0.2em"
                          fill={actif ? '#b45309' : '#7a6f63'}
                          className="plan-transition-couleur"
                        >
                          SALLE {s.numero}
                        </tspan>
                        <tspan x={centre.x} y={yCartel[1]} fontSize={fs} fontFamily={SERIF} fill={ENCRE}>
                          {s.nom}
                        </tspan>
                      </text>
                    </g>
                  </g>
                )
              })}

              {/* Vous êtes ici */}
              <g ref={pinRef} aria-hidden="true" className="pointer-events-none">
                <circle r={rayonPin * 2.2} fill={ACCENT} className="plan-pin-halo" />
                <circle r={rayonPin} fill={ACCENT} stroke="#fff" strokeWidth={rayonPin * 0.32} />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
