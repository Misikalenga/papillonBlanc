import { marquee } from "@/data/site";

export default function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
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
    </div>
  );
}
