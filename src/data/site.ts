// ─────────────────────────────────────────────────────────────
//  Toutes les infos du site sont ici : modifie ce fichier pour
//  mettre à jour horaires, carte, soirées, téléphone, réseaux…
//  ⚠️ Les éléments marqués "À CONFIRMER" sont des exemples.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Le Papillon Blanc",
  short: "Papillon Blanc",
  tagline: "Spread your wings.",
  description:
    "Le Papillon Blanc, bar lounge au cœur du Carré à Liège. Cocktails signature, champagne, ambiance feutrée et DJ sets, rue des Célestines 6.",
  address: {
    street: "Rue des Célestines 6",
    city: "4000 Liège",
    area: "Le Carré · Liège",
  },
  mapsQuery: "Rue des Célestines 6, 4000 Liège, Belgique",
  // À CONFIRMER
  phone: "",
  // À CONFIRMER
  email: "",
  // À CONFIRMER : ajoute les vrais liens
  instagram: "",
  facebook: "",
  // À CONFIRMER
  hours: [
    { days: "Lundi – Mardi", time: "Fermé" },
    { days: "Mercredi – Jeudi", time: "18 h – 1 h" },
    { days: "Vendredi – Samedi", time: "18 h – 3 h" },
    { days: "Dimanche", time: "Fermé" },
  ],
  hoursShort: "Du mercredi au samedi · dès 18 h",
};

export const nav = [
  { href: "#experience", label: "L'expérience" },
  { href: "#carte", label: "La carte" },
  { href: "#soirees", label: "Les soirées" },
  { href: "#contact", label: "Accès" },
];

export const marquee = [
  "Cocktails signature",
  "Lounge",
  "Champagne",
  "Afterwork",
  "DJ sets",
  "Privatisation",
  "Le Carré",
];

export const pillars = [
  {
    n: "01",
    title: "Cocktails d'auteur",
    text: "Des créations légères et précises, pensées comme un battement d'ailes : fraîcheur, équilibre, une touche florale.",
  },
  {
    n: "02",
    title: "Ambiance lounge",
    text: "Lumières tamisées, banquettes profondes et sélection musicale soignée pour faire durer la soirée.",
  },
  {
    n: "03",
    title: "Vos événements",
    text: "Anniversaires, afterworks d'équipe, soirées privées : on prépare l'espace et la carte à votre image.",
  },
];

// À CONFIRMER : soirées d'exemple
export const nights = [
  {
    n: "01",
    day: "Mercredi",
    title: "Chrysalide",
    text: "Afterwork détente, planches à partager et happy hour sur les classiques.",
    hue: 210,
  },
  {
    n: "02",
    day: "Jeudi",
    title: "Velvet Night",
    text: "Ambiance soul & house, cocktails signature à l'honneur.",
    hue: 265,
  },
  {
    n: "03",
    day: "Vendredi",
    title: "Envol",
    text: "DJ set lounge to club. Le week-end prend son envol.",
    hue: 320,
  },
  {
    n: "04",
    day: "Samedi",
    title: "Nuit Blanche",
    text: "La soirée signature. Dress code : une touche de blanc.",
    hue: 40,
  },
];

export type MenuItem = { name: string; desc: string; price: string };

// À CONFIRMER : carte d'exemple (noms et prix à adapter)
export const menu: Record<string, MenuItem[]> = {
  Signatures: [
    { name: "Papillon Blanc", desc: "Gin, liqueur de sureau, citron, blanc d'œuf, fleur comestible", price: "13" },
    { name: "Métamorphose", desc: "Gin infusé au thé butterfly pea, tonic, citron — il change de couleur", price: "13" },
    { name: "Nuit Blanche", desc: "Vodka, litchi, rose, prosecco", price: "14" },
    { name: "Célestine", desc: "Rhum blanc, passion, vanille, citron vert", price: "13" },
    { name: "Le Carré", desc: "Bourbon, miel, citron, gingembre", price: "13" },
  ],
  Classiques: [
    { name: "Espresso Martini", desc: "Vodka, café, liqueur de café", price: "12" },
    { name: "Mojito", desc: "Rhum, menthe fraîche, citron vert, sucre de canne", price: "11" },
    { name: "Spritz", desc: "Apérol, prosecco, eau pétillante", price: "10" },
    { name: "Negroni", desc: "Gin, vermouth rouge, Campari", price: "12" },
    { name: "Pornstar Martini", desc: "Vodka vanille, passion, shot de prosecco", price: "13" },
  ],
  Bulles: [
    { name: "Prosecco", desc: "Verre", price: "8" },
    { name: "Champagne brut", desc: "Verre", price: "12" },
    { name: "Champagne brut", desc: "Bouteille 75 cl", price: "75" },
    { name: "Champagne rosé", desc: "Bouteille 75 cl", price: "90" },
  ],
  "Sans alcool": [
    { name: "Chenille", desc: "Concombre, basilic, citron, tonic", price: "8" },
    { name: "Virgin Passion", desc: "Passion, vanille, ananas, citron vert", price: "8" },
    { name: "Softs & jus", desc: "Sélection", price: "3,5" },
  ],
};

export const gallery = [
  { title: "Le bar", caption: "Comptoir & mixologie", hue: 220 },
  { title: "Le lounge", caption: "Banquettes & lumières", hue: 280 },
  { title: "Signatures", caption: "Cocktails d'auteur", hue: 330 },
  { title: "Les nuits", caption: "DJ sets du week-end", hue: 250 },
  { title: "Nuit Blanche", caption: "Dress code blanc", hue: 40 },
];

export const guestOptions = ["À définir", "1–4", "5–10", "11–20", "20+"];
export const requestTypes = [
  "Réservation de table",
  "Anniversaire",
  "Afterwork / entreprise",
  "Soirée privée",
  "Autre demande",
];
