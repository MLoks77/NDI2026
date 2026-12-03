# NDI2026 — Musée des réussites de l'Humanité

Projet de la **Nuit de l'Info 2026** (20ème édition), du **jeudi 3 décembre 16h39 au vendredi 4 décembre 8h01**.
Le temps est la contrainte principale : privilégier ce qui marche et se voit, livrer par petites étapes fonctionnelles, ne pas sur-architecturer.

Toujours répondre en français. Le contenu du site est en français.

## Le sujet

Scénario : en tapant n'importe quoi dans le prompt d'une IA, on a été projeté **en 2046**. On y a découvert les innovations, inventions et découvertes du futur. Malgré des évènements parfois terribles, l'Humanité y vit et se développe de manière intelligente. De retour en 2026, on veut partager ces découvertes pour inspirer les « Nuitudiants » d'aujourd'hui.

**Mission : créer un musée (web) des réussites de l'Humanité entre 2006 et 2046.**

- Inventions, découvertes, innovations issues de savants un peu fous, d'inventeurs du concours Lépine, de collectifs passionnés, d'équipes engagées ou de hasards heureux.
- Les aventures humaines qui méritent d'être exposées.
- Pistes de formats citées dans le sujet : **visites guidées, salles thématiques, collections insolites, expositions permanentes ou éphémères**.
- Ton : créatif, inspirant, ludique (« faites nous rêver », « n'oubliez pas de vous amuser »).
- Fil narratif à exploiter : **les souvenirs du futur s'effacent, le temps presse** (idée possible : contenus qui s'estompent, compte à rebours, glitchs temporels).
- Période couverte : 2006 → 2026 (réel) puis 2026 → 2046 (imaginé). Bien distinguer le vrai de la fiction dans le contenu.

### Exigence forte : accessibilité

Le sujet insiste : un musée **« ouvert à toutes et tous, accessible au plus grand nombre »**. C'est un critère à respecter partout :

- HTML sémantique (`header`, `nav`, `main`, `section`, `article`, `h1`→`h6` dans l'ordre).
- `alt` pertinent sur chaque image, `aria-label` sur les boutons qui n'ont qu'une icône.
- Navigation complète au clavier, focus visible.
- Contrastes suffisants (WCAG AA).
- Respecter `prefers-reduced-motion` pour toutes les animations GSAP.
- Responsive mobile.
- `<html lang="fr">` (actuellement `lang="en"` dans [index.html](NDI2026Musee/index.html) : à corriger).

### Les 3 sujets

Le PDF annonce « pas un seul sujet, mais 3 : deux anciens et un nouveau ». Seul le sujet du musée est détaillé dans le PDF. Les deux autres et les **défis partenaires** choisis par l'équipe sont à ajouter ici quand ils seront connus.

- Défis choisis : _à compléter_

## Stack

Le front est dans [NDI2026Musee/](NDI2026Musee/) :

- **Vite 8** + **React 19** (JSX, pas de TypeScript)
- **react-router-dom 7** : `BrowserRouter` + `Routes` dans [src/App.jsx](NDI2026Musee/src/App.jsx)
- **Tailwind CSS 4** via `@tailwindcss/vite` (`@import "tailwindcss";` dans `src/index.css`). Pas de `tailwind.config.js` : la personnalisation se fait en CSS avec `@theme`.
- **GSAP 3** pour les animations
- **react-icons 5** pour les icônes (ex. `import { FaLandmark } from 'react-icons/fa'`)
- ESLint (règles react-hooks et react-refresh)

Commandes (depuis `NDI2026Musee/`) : `npm run dev`, `npm run build`, `npm run lint`.

Pas de back-end pour l'instant. Si du contenu est nécessaire, le stocker en données statiques (`src/data/*.js` ou JSON).

## Conventions

- Une page = un composant dans `src/pages/`, déclaré par une `<Route>` dans `App.jsx`.
- Composants réutilisables dans `src/components/`, données (œuvres, salles, inventions) dans `src/data/`, images dans `src/assets/` ou `public/`.
- Composants fonctionnels, un composant par fichier, nommés en PascalCase.
- Styles en classes Tailwind en priorité. CSS dédié seulement pour ce que Tailwind gère mal.
- GSAP dans un `useEffect` / `useLayoutEffect` avec nettoyage (`gsap.context()` puis `ctx.revert()`), et désactivé si `prefers-reduced-motion`.
- Navigation interne avec `<Link>` / `<NavLink>`, jamais `<a href>`.
- Vérifier `npm run build` (et `npm run lint`) avant de déclarer une tâche terminée.
- Ne commit ou push que sur demande.

## Architecture envisagée (à valider avec l'équipe)

- `/` : accueil, entrée du musée, mise en scène du retour de 2046.
- `/salles` : plan du musée, liste des salles thématiques (ex. santé, climat et énergie, espace, numérique, société).
- `/salles/:id` : une salle et ses objets exposés.
- `/expo/:id` : fiche détaillée d'une invention ou découverte (année, inventeurs, histoire, impact).
- `/visite` : visite guidée, parcours pas à pas.
- `/ephemere` : exposition temporaire ou collection insolite.
- `*` : 404, à thématiser (« souvenir effacé »).
