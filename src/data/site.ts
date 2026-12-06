// ─────────────────────────────────────────────────────────────
//  Infos fixes du site (nom, adresse, navigation…).
//
//  Photos, soirées, carte, horaires & contacts : à modifier depuis /admin
//  (valeurs par défaut dans src/data/defaults.ts).
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Le Papillon Blanc",
  tagline: "La nuit vous va si bien.",
  description:
    "Le Papillon Blanc, bar lounge au cœur du Carré à Liège. Cocktails signature, champagne, DJ sets et nuits sensuelles, rue des Célestines 6.",
  address: {
    street: "Rue des Célestines 6",
    city: "4000 Liège",
    area: "Le Carré · Liège",
  },
  mapsQuery: "Rue des Célestines 6, 4000 Liège, Belgique",
};

export const nav = [
  { href: "#experience", label: "L'expérience" },
  { href: "#lieu", label: "Le lieu" },
  { href: "#soirees", label: "Les soirées" },
  { href: "#carte", label: "La carte" },
  { href: "#contact", label: "Accès" },
];

// Points interactifs sur la photo du lieu (x / y en % de l'image)
export const venueSpots = [
  { x: 9, y: 34, title: "Le léopard doré", text: "Notre mascotte veille sur le salon." },
  { x: 44, y: 48, title: "La cage dorée", text: "Le coin le plus photographié du bar." },
  { x: 83, y: 71, title: "Banquettes velours", text: "Pour les tables, les groupes et le bottle service." },
  { x: 72, y: 43, title: "Lumières & son", text: "Néons rouges, lasers et DJ le week-end." },
];

export const marquee = ["Cocktails signature", "Champagne", "DJ sets", "Nuits sensuelles", "Afterwork", "Le Carré"];

export const pillars = [
  {
    n: "01",
    title: "Cocktails d'auteur",
    text: "Des créations précises et gourmandes, servies avec du style. Fruits frais, infusions maison, une touche de mystère.",
  },
  {
    n: "02",
    title: "Lumières tamisées",
    text: "Velours, rouge profond et lumière basse : une ambiance intime où l'on se rapproche sans s'en rendre compte.",
  },
  {
    n: "03",
    title: "Nuits qui s'étirent",
    text: "DJ sets le week-end, bouteilles servies à table et une piste qui s'allume quand la nuit le décide.",
  },
];

// À CONFIRMER : soirées d'exemple

export const guestOptions = ["À définir", "1–4", "5–10", "11–20", "20+"];
export const requestTypes = [
  "Réservation de table",
  "Bottle service",
  "Anniversaire",
  "Afterwork / entreprise",
  "Soirée privée",
];
