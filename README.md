# Le Papillon Blanc — Bar lounge · Liège

Site vitrine du **Papillon Blanc**, bar lounge situé Rue des Célestines 6, 4000 Liège (quartier du Carré).

Built with **Next.js (App Router) · React · TypeScript · Framer Motion · Lenis**.

## Fonctionnalités

- Hero plein écran : diaporama photo (effet Ken Burns), faisceaux de lumière rouge/or, bokeh et étincelles (canvas), parallax
- Papillon emblème en trait doré, ailes animées en 3D
- Bannière « Nuit Blanche » en parallax avec étincelles, collage photo et badge rotatif
- Titres révélés mot par mot, apparitions au scroll, défilement fluide (Lenis)
- Bandeau défilant, cartes « soirées » avec effet 3D au survol
- Carte des boissons à onglets animés
- Galerie à défilement horizontal piloté par le scroll
- Formulaire de réservation (chips, validation, anti-spam) → `POST /api/reservation`
- Plan Google Maps intégré, horaires, liens itinéraire
- Responsive avec menu mobile animé, respect de `prefers-reduced-motion`

## Démarrer

```bash
npm install
npm run dev     # http://localhost:3005
npm run build && npm start
```

## Modifier le contenu

Tout le contenu (horaires, carte, soirées, téléphone, réseaux sociaux…) est dans **`src/data/site.ts`**.
Les éléments marqués `À CONFIRMER` sont des exemples à remplacer par les vraies infos.

## Réservations

`src/app/api/reservation/route.ts` valide la demande et l'affiche dans les logs du serveur.
Pour recevoir les demandes par e-mail, branche un service comme [Resend](https://resend.com) à l'endroit marqué `TODO`.

## Déploiement

Le plus simple : importer le dépôt sur [Vercel](https://vercel.com/new).

## Photos

Photos réelles du bar : `public/images/bar-*.jpg` (accueil, L'expérience, Le lieu, galerie, réservation).


Photos d'illustration issues d'[Unsplash](https://unsplash.com/license) (libres d'utilisation) : Alex Voulgaris, Pim Myten, ysla oliveira,
Shalom Ejiofor, Louis Hansel, Khanh Do, Desiray Green, M.S. Meeuwesen, Kateryna Hliznitsova, Alexander Naglestad,
Aleksandr Popov, tommao wang, Yanhao Fang, Efe Kurnaz.
À remplacer idéalement par de vraies photos du bar (mêmes noms de fichiers dans `public/images`).
