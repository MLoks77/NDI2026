# NDI2026, Le Musée des réussites de l'Humanité

Projet réalisé pour la **Nuit de l'Info 2026**

## Le sujet

En tapant n'importe quoi dans le prompt d'une obscure IA, nous avons été projetés vingt ans dans le futur, en 2046. Nous y avons découvert les inventions, innovations et découvertes qui ont permis à l'Humanité de vivre et de se développer de manière intelligente, malgré des évènements parfois terribles. De retour en 2026, nous voulons partager ces découvertes pour inspirer les générations futures, avant que nos souvenirs du futur ne s'effacent.

Notre mission : créer **un musée des réussites de l'Humanité entre 2006 et 2046**, avec des visites guidées, des salles thématiques, des collections insolites et des expositions permanentes ou éphémères. Ce musée est ouvert à toutes et tous et accessible au plus grand nombre, pour transmettre, inspirer et donner envie de construire l'avenir.

## Utilisation de l'IA au sein du projet

Au sein du projet nous avons utilisé et mis en place l'utilisation de l'IA Claude code.
Elle nous a principalement servi sur la rédaction de certaines fonctions concernant la carte, sur la page plan : afin de dessiner le plan et de l'animer, elle nous a également permis de nettoyer ou optimiser les pages du sites. Enfin, elle nous a aidé à partiellement trouver une partie des données précédent 2026. 

## Images et videos

Les images et vidéos utilisées sur le site sont libres de droits et trouvables sur https://commons.wikimedia.org/wiki/Accueil et https://pixabay.com/fr/videos/search/drône/
Les vidéos ont été monté en une seule, via premiere pro. De simples cuts et de simples effets.

## Stack technique

| Technologie | Rôle |
| --- | --- |
| [Vite](https://vite.dev/) | Outil de build et serveur de développement |
| [React](https://react.dev/) (JSX) | Bibliothèque d'interface utilisateur |
| [Tailwind CSS](https://tailwindcss.com/) | Framework CSS utilitaire |
| [GSAP](https://gsap.com/) | Animations |
| [react-router-dom](https://reactrouter.com/) | Navigation entre les pages |
| [react-icons](https://react-icons.github.io/react-icons/) | Bibliothèque d'icônes |
| [d3-geo](https://d3js.org/d3-geo) + [topojson-client](https://github.com/topojson/topojson-client) | Dessin de la carte du monde en SVG (sans clé API) |
| [d3-zoom](https://d3js.org/d3-zoom) + [d3-selection](https://d3js.org/d3-selection) + [d3-transition](https://d3js.org/d3-transition) | Zoom (animé) et déplacement sur la carte |
| [world-atlas](https://github.com/topojson/world-atlas) | Contours des pays (Natural Earth, domaine public) |
| [React Bits](https://reactbits.dev) — OptionWheel | Liste en roue des inventions d'un pays sur la carte (composant copié dans `src/composants/`, licence MIT) |
