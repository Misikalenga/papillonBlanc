import { site } from "@/data/site";
import Reveal from "./Reveal";
import SplitText from "./SplitText";

export default function Contact() {
  const q = encodeURIComponent(site.mapsQuery);
  return (
    <section id="contact" className="section">
      <div className="container split">
        <div>
          <Reveal>
            <p className="eyebrow">On se retrouve ?</p>
          </Reveal>
          <h2 className="h2">
            <SplitText text="Au cœur" />
            <br />
            <SplitText text="du Carré." delay={0.15} className="italic" />
          </h2>

          <Reveal delay={0.15} className="info-block">
            <h3>Adresse</h3>
            <p>
              {site.address.street}
              <br />
              {site.address.city}
            </p>
          </Reveal>

          <Reveal delay={0.25} className="info-block">
            <h3>Horaires</h3>
            <ul className="hours">
              {site.hours.map((h) => (
                <li key={h.days}>
                  <span>{h.days}</span>
                  <span className={h.time === "Fermé" ? "closed" : ""}>{h.time}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {(site.phone || site.email || site.instagram || site.facebook) && (
            <Reveal delay={0.3} className="info-block">
              <h3>Contact</h3>
              <p className="contact-links">
                {site.phone && <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>}
                {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
                {site.instagram && <a href={site.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>}
                {site.facebook && <a href={site.facebook} target="_blank" rel="noreferrer">Facebook ↗</a>}
              </p>
            </Reveal>
          )}

          <Reveal delay={0.35}>
            <a
              className="btn btn-primary"
              href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
              target="_blank"
              rel="noreferrer"
            >
              Itinéraire Google Maps <span>↗</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="map-wrap">
          <iframe
            title={`Plan d'accès : ${site.name}`}
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-pin" aria-hidden="true">✦</div>
        </Reveal>
      </div>
    </section>
  );
}
