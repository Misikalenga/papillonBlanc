// ─────────────────────────────────────────────────────────────
//  Toutes les infos du site sont ici : modifie ce fichier pour
//  mettre à jour horaires, carte, soirées, téléphone, réseaux…
//  ⚠️ Les éléments marqués "À CONFIRMER" sont des exemples.
//  Photos : /public/images (remplaçables par tes propres photos).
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
  // À CONFIRMER
  phone: "",
  email: "",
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
  { href: "#lieu", label: "Le lieu" },
  { href: "#soirees", label: "Les soirées" },
  { href: "#carte", label: "La carte" },
  { href: "#contact", label: "Accès" },
];

export const heroSlides = [
  { src: "/images/bar-lounge-wide.jpg", caption: "Le salon velours" },
  { src: "/images/bar-comptoir.jpg", caption: "Le comptoir" },
  { src: "/images/party-red.jpg", caption: "DJ sets du week-end" },
  { src: "/images/bar-salon-rouge.jpg", caption: "Lumières rouges" },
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
export const nights = [
  {
    n: "01",
    day: "Mercredi",
    title: "Afterwork",
    text: "On trinque à la fin de journée. Happy hour sur les classiques.",
    image: "/images/toast.jpg",
  },
  {
    n: "02",
    day: "Jeudi",
    title: "Velvet",
    text: "Soul, R&B et cocktails signature à la lueur des bougies.",
    image: "/images/cocktails.jpg",
  },
  {
    n: "03",
    day: "Vendredi",
    title: "Red Room",
    text: "DJ set lounge to club. Lumières rouges, basses chaudes.",
    image: "/images/party-red.jpg",
  },
  {
    n: "04",
    day: "Samedi",
    title: "Nuit Blanche",
    text: "La soirée signature. Dress code : une touche de blanc.",
    image: "/images/nuit-blanche.jpg",
  },
];

export type MenuItem = { name: string; desc: string; price: string };

// À CONFIRMER : carte d'exemple (noms et prix à adapter)
export const menu: Record<string, { image: string; items: MenuItem[] }> = {
  Signatures: {
    image: "/images/cocktail-pour.jpg",
    items: [
      { name: "Papillon Blanc", desc: "Gin, liqueur de sureau, citron, blanc d'œuf, fleur comestible", price: "13" },
      { name: "Red Room", desc: "Vodka, framboise, rose, citron, prosecco", price: "14" },
      { name: "Velvet Kiss", desc: "Rhum ambré, fruit de la passion, vanille, citron vert", price: "13" },
      { name: "Nuit Blanche", desc: "Vodka, litchi, eau de rose, champagne", price: "15" },
      { name: "Le Carré", desc: "Bourbon, miel, citron, gingembre", price: "13" },
    ],
  },
  Classiques: {
    image: "/images/cocktails.jpg",
    items: [
      { name: "Espresso Martini", desc: "Vodka, café, liqueur de café", price: "12" },
      { name: "Pornstar Martini", desc: "Vodka vanille, passion, shot de prosecco", price: "13" },
      { name: "Mojito", desc: "Rhum, menthe fraîche, citron vert, sucre de canne", price: "11" },
      { name: "Spritz", desc: "Apérol, prosecco, eau pétillante", price: "10" },
      { name: "Negroni", desc: "Gin, vermouth rouge, Campari", price: "12" },
    ],
  },
  Bulles: {
    image: "/images/champagne.jpg",
    items: [
      { name: "Prosecco", desc: "Verre", price: "8" },
      { name: "Champagne brut", desc: "Verre", price: "12" },
      { name: "Champagne brut", desc: "Bouteille 75 cl, servie avec étincelles", price: "75" },
      { name: "Champagne rosé", desc: "Bouteille 75 cl", price: "90" },
    ],
  },
  "Sans alcool": {
    image: "/images/bartender.jpg",
    items: [
      { name: "Chrysalide", desc: "Concombre, basilic, citron, tonic", price: "8" },
      { name: "Virgin Passion", desc: "Passion, vanille, ananas, citron vert", price: "8" },
      { name: "Softs & jus", desc: "Sélection", price: "3,5" },
    ],
  },
};

export const gallery = [
  { src: "/images/bar-lounge-wide.jpg", title: "Le salon", caption: "Velours & néons" },
  { src: "/images/bar-etageres.jpg", title: "Le bar", caption: "Les étagères dorées" },
  { src: "/images/sparklers.jpg", title: "Bottle service", caption: "Étincelles à table" },
  { src: "/images/bar-banquettes.jpg", title: "Banquettes", caption: "Ambiance tamisée" },
  { src: "/images/neon.jpg", title: "Red light", caption: "Après minuit" },
  { src: "/images/toast.jpg", title: "Santé", caption: "Entre amis" },
];

export const guestOptions = ["À définir", "1–4", "5–10", "11–20", "20+"];
export const requestTypes = [
  "Réservation de table",
  "Bottle service",
  "Anniversaire",
  "Afterwork / entreprise",
  "Soirée privée",
];
