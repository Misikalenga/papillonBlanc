/** Badge circulaire au texte qui tourne. */
export default function Badge({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`badge ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="badge-ring">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" textLength="488" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="badge-star">✦</span>
    </div>
  );
}
