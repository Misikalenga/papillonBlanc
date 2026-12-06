export type Slide = { src: string; caption: string };
export type GalleryItem = { src: string; title: string; caption: string };
export type Night = { id: string; day: string; title: string; text: string; image: string };
export type MenuItem = { id: string; name: string; desc: string; price: string };
export type MenuCategory = { id: string; name: string; image: string; items: MenuItem[] };
export type Hours = { days: string; time: string };

export type Content = {
  info: {
    hoursShort: string;
    hours: Hours[];
    phone: string;
    email: string;
    instagram: string;
    facebook: string;
  };
  photos: {
    heroSlides: Slide[];
    experienceMain: string;
    experienceSecondary: string;
    venue: string;
    venueSpots: boolean;
    nuitBlanche: string;
    reservation: string;
    gallery: GalleryItem[];
  };
  nights: Night[];
  menu: MenuCategory[];
  updatedAt?: string;
};

export const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
