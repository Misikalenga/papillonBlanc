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
          <Butterfly size={28} speed={6} delay={1} />
          <a href="/admin/login" className="footer-admin">
            © {new Date().getFullYear()} {site.name} · Liège
          </a>
        </div>
        <span className="muted">{site.address.street}, {site.address.city}</span>
        <a href="#accueil">Retour en haut ↑</a>
      </div>
    </footer>
  );
}
