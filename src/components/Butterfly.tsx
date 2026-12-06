/**
 * Papillon en trait doré, ailes en vraie 3D (CSS rotateY).
 * Battement irrégulier : quelques battements puis repos, comme un vrai papillon.
 */
type Props = { size?: number; className?: string; delay?: number; speed?: number };

function Wing() {
  return (
    <svg viewBox="0 0 100 120" aria-hidden="true">
      <g fill="currentColor" fillOpacity=".07" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M1 52 C 6 26, 30 4, 64 3 C 90 2, 99 18, 92 34 C 86 48, 64 56, 40 58 C 24 59, 10 58, 1 56 Z" />
        <path d="M1 62 C 18 62, 44 66, 58 80 C 72 94, 66 116, 48 116 C 34 116, 24 104, 16 92 C 10 82, 4 72, 1 66 Z" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth=".7" opacity=".7">
        <path d="M8 50 C 14 30, 34 12, 62 10 C 82 9, 90 20, 85 32" />
        <path d="M2 54 C 24 42, 46 22, 70 10" />
        <path d="M2 55 C 30 50, 60 40, 88 30" />
        <path d="M2 64 C 22 76, 36 92, 44 110" />
        <path d="M2 63 C 28 70, 48 80, 60 92" />
      </g>
      <g fill="currentColor">
        <circle cx="80" cy="14" r="2.2" />
        <circle cx="88" cy="24" r="1.6" />
        <circle cx="72" cy="9" r="1.3" />
        <circle cx="50" cy="108" r="2" />
        <circle cx="58" cy="100" r="1.4" />
      </g>
    </svg>
  );
}

export default function Butterfly({ size = 40, className = "", delay = 0, speed = 4 }: Props) {
  return (
    <span
      className={`bfly ${className}`}
      aria-hidden="true"
      style={{
        ["--size" as string]: `${size}px`,
        ["--delay" as string]: `${delay}s`,
        ["--speed" as string]: `${speed}s`,
      }}
    >
      <span className="bfly-inner">
        <span className="bfly-wing l">
          <Wing />
        </span>
        <span className="bfly-wing r">
          <Wing />
        </span>
        <svg className="bfly-body" viewBox="0 0 20 120">
          <path d="M10 40 C 6 22, 2 14, 0 10 M10 40 C 14 22, 18 14, 20 10" stroke="currentColor" strokeWidth="1" fill="none" />
          <ellipse cx="10" cy="62" rx="2.4" ry="26" fill="currentColor" />
          <circle cx="10" cy="38" r="3" fill="currentColor" />
        </svg>
      </span>
    </span>
  );
}
