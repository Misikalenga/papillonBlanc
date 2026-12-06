import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Experience from "@/components/Experience";
import Venue from "@/components/Venue";
import Nights from "@/components/Nights";
import NuitBlanche from "@/components/NuitBlanche";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Reservation from "@/components/Reservation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import { getContent } from "@/lib/content";

export default async function Home() {
  const c = await getContent();
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero slides={c.photos.heroSlides} hoursShort={c.info.hoursShort} />
        <Marquee />
        <Experience main={c.photos.experienceMain} secondary={c.photos.experienceSecondary} />
        <Venue image={c.photos.venue} showSpots={c.photos.venueSpots} />
        <Nights nights={c.nights} hoursShort={c.info.hoursShort} />
        <NuitBlanche image={c.photos.nuitBlanche} />
        <Menu categories={c.menu} />
        {c.photos.gallery.length > 0 && <Gallery items={c.photos.gallery} />}
        <Reservation background={c.photos.reservation} />
        <Contact info={c.info} />
      </main>
      <Footer />
    </>
  );
}
