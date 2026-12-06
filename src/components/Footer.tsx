import { site } from "@/data/site";
import Butterfly from "./Butterfly";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-big" aria-hidden="true">
        Papillon <span className="italic">Blanc</span>
      </div>
      <div className="container footer-row">
        <div className="footer-brand">
          <Butterfly className="logo-bf" id="foot" speed={3} />
          <span>© {new Date().getFullYear()} {site.name} · Liège</span>
        </div>
        <span className="muted">{site.address.street}, {site.address.city}</span>
        <a href="#accueil">Retour en haut ↑</a>
      </div>
    </footer>
  );
}
