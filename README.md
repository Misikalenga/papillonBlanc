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
npm run dev     # http://localhost:3005  (admin : /admin)
npm run build && npm start
```

## Administration (`/admin`)

Un espace protégé par mot de passe permet de modifier sans toucher au code :

- **Événements** : ajouter / supprimer / réordonner les soirées (jour, nom, description, photo)
- **La carte** : catégories (avec photo) et articles (nom, description, prix)
- **Photos** : diaporama d'accueil, photos des sections, galerie
- **Infos pratiques** : horaires, téléphone, e-mail, Instagram, Facebook

Les modifications sont visibles sur le site dès l'enregistrement. Les photos envoyées sont redressées
(orientation iPhone), redimensionnées (2200 px max) et compressées automatiquement.

### Configuration

Copier `.env.example` en `.env.local` et renseigner :

| Variable | Rôle |
| --- | --- |
| `ADMIN_PASSWORD` | mot de passe de l'admin |
| `SESSION_SECRET` | clé secrète des sessions (32+ caractères, ex. `openssl rand -hex 32`) |
| `DATA_DIR` | optionnel : dossier de stockage (défaut `./data`) |

### Stockage

- `data/content.json` : textes, soirées, carte, horaires (+ `content.backup.json` = version précédente)
- `data/uploads/` : photos envoyées, servies via `/media/…`

⚠️ Le dossier `data/` n'est pas dans git : **sauvegardez-le** sur le serveur. L'hébergement doit avoir un
disque persistant (VPS, Railway / Render avec volume, etc.). Sur Vercel (disque en lecture seule), il faudrait
brancher un stockage externe (Vercel Blob, S3…) à la place de `src/lib/content.ts`.

Les valeurs par défaut (avant toute modification) sont dans `src/data/defaults.ts` ; les infos fixes
(nom, adresse, navigation) dans `src/data/site.ts`.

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
