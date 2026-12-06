# Le Papillon Blanc — Bar lounge · Liège

Site vitrine du **Papillon Blanc**, bar lounge situé Rue des Célestines 6, 4000 Liège (quartier du Carré).

Built with **Next.js (App Router) · React · TypeScript · Framer Motion · Lenis**.

## Fonctionnalités

- Hero animé : papillon SVG aux ailes battantes, particules lumineuses (canvas), papillons qui traversent l'écran, parallax au scroll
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
