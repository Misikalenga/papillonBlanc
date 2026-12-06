import type { Content } from "@/lib/types";

/** Contenu par défaut, utilisé tant que rien n'a été enregistré depuis l'admin. */
export const defaultContent: Content = {
  info: {
    hoursShort: "Du mercredi au samedi · dès 18 h",
    hours: [
      { days: "Lundi – Mardi", time: "Fermé" },
      { days: "Mercredi – Jeudi", time: "18 h – 1 h" },
      { days: "Vendredi – Samedi", time: "18 h – 3 h" },
      { days: "Dimanche", time: "Fermé" },
    ],
    phone: "",
    email: "",
    instagram: "",
    facebook: "",
  },
  photos: {
    heroSlides: [
      { src: "/images/bar-lounge-wide.jpg", caption: "Le salon velours" },
      { src: "/images/bar-comptoir.jpg", caption: "Le comptoir" },
      { src: "/images/party-red.jpg", caption: "DJ sets du week-end" },
      { src: "/images/bar-salon-rouge.jpg", caption: "Lumières rouges" },
    ],
    experienceMain: "/images/bar-salon-rouge.jpg",
    experienceSecondary: "/images/bar-comptoir.jpg",
    venue: "/images/bar-lounge-wide.jpg",
    venueSpots: true,
    nuitBlanche: "/images/nuit-blanche.jpg",
    reservation: "/images/bar-banquettes.jpg",
    gallery: [
      { src: "/images/bar-lounge-wide.jpg", title: "Le salon", caption: "Velours & néons" },
      { src: "/images/bar-etageres.jpg", title: "Le bar", caption: "Les étagères dorées" },
      { src: "/images/sparklers.jpg", title: "Bottle service", caption: "Étincelles à table" },
      { src: "/images/bar-banquettes.jpg", title: "Banquettes", caption: "Ambiance tamisée" },
      { src: "/images/soiree-bouteilles.webp", title: "Red light", caption: "Après minuit" },
      { src: "/images/soiree-amis.webp", title: "Santé", caption: "Entre amis" },
    ],
  },
  nights: [
    { id: "n1", day: "Mercredi", title: "Afterwork", text: "On trinque à la fin de journée. Happy hour sur les classiques.", image: "/images/soiree-amis.webp" },
    { id: "n2", day: "Jeudi", title: "Velvet", text: "Soul, R&B et cocktails signature à la lueur des bougies.", image: "/images/cocktails.jpg" },
    { id: "n3", day: "Vendredi", title: "Red Room", text: "DJ set lounge to club. Lumières rouges, basses chaudes.", image: "/images/party-red.jpg" },
    { id: "n4", day: "Samedi", title: "Nuit Blanche", text: "La soirée signature. Dress code : une touche de blanc.", image: "/images/nuit-blanche.jpg" },
  ],
  menu: [
    {
      id: "c1",
      name: "Signatures",
      image: "/images/cocktail-pour.jpg",
      items: [
        { id: "i1", name: "Papillon Blanc", desc: "Gin, liqueur de sureau, citron, blanc d'œuf, fleur comestible", price: "13" },
        { id: "i2", name: "Red Room", desc: "Vodka, framboise, rose, citron, prosecco", price: "14" },
        { id: "i3", name: "Velvet Kiss", desc: "Rhum ambré, fruit de la passion, vanille, citron vert", price: "13" },
        { id: "i4", name: "Nuit Blanche", desc: "Vodka, litchi, eau de rose, champagne", price: "15" },
        { id: "i5", name: "Le Carré", desc: "Bourbon, miel, citron, gingembre", price: "13" },
      ],
    },
    {
      id: "c2",
      name: "Classiques",
      image: "/images/cocktails.jpg",
      items: [
        { id: "i6", name: "Espresso Martini", desc: "Vodka, café, liqueur de café", price: "12" },
        { id: "i7", name: "Pornstar Martini", desc: "Vodka vanille, passion, shot de prosecco", price: "13" },
        { id: "i8", name: "Mojito", desc: "Rhum, menthe fraîche, citron vert, sucre de canne", price: "11" },
        { id: "i9", name: "Spritz", desc: "Apérol, prosecco, eau pétillante", price: "10" },
        { id: "i10", name: "Negroni", desc: "Gin, vermouth rouge, Campari", price: "12" },
      ],
    },
    {
      id: "c3",
      name: "Bulles",
      image: "/images/champagne.jpg",
      items: [
        { id: "i11", name: "Prosecco", desc: "Verre", price: "8" },
        { id: "i12", name: "Champagne brut", desc: "Verre", price: "12" },
        { id: "i13", name: "Champagne brut", desc: "Bouteille 75 cl, servie avec étincelles", price: "75" },
        { id: "i14", name: "Champagne rosé", desc: "Bouteille 75 cl", price: "90" },
      ],
    },
    {
      id: "c4",
      name: "Sans alcool",
      image: "/images/bartender.jpg",
      items: [
        { id: "i15", name: "Chrysalide", desc: "Concombre, basilic, citron, tonic", price: "8" },
        { id: "i16", name: "Virgin Passion", desc: "Passion, vanille, ananas, citron vert", price: "8" },
        { id: "i17", name: "Softs & jus", desc: "Sélection", price: "3,5" },
      ],
    },
  ],
};
