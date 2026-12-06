import { marquee } from "@/data/site";

function Row({ reverse = false, outline = false }: { reverse?: boolean; outline?: boolean }) {
  const row = [...marquee, ...marquee];
  return (
    <div className={`marquee-track ${reverse ? "reverse" : ""} ${outline ? "outline" : ""}`}>
      {[0, 1].map((k) => (
        <div key={k} className="marquee-group">
          {row.map((w, i) => (
            <span key={i}>
              {w} <b>✦</b>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <Row />
      <Row reverse outline />
    </div>
  );
}
