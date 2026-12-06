type Props = { className?: string; speed?: number; id?: string };

function Wings({ gid }: { gid: string }) {
  return (
    <>
      <path
        d="M100 72 C 84 26, 34 2, 14 22 C -2 40, 22 74, 100 80 Z"
        fill={`url(#${gid}-up)`}
        stroke="rgba(228,233,241,.7)"
        strokeWidth=".8"
      />
      <path
        d="M100 84 C 64 86, 26 104, 36 136 C 46 160, 86 132, 100 92 Z"
        fill={`url(#${gid}-low)`}
        stroke="rgba(228,233,241,.55)"
        strokeWidth=".8"
      />
      <g stroke="rgba(174,183,197,.45)" strokeWidth=".6" fill="none">
        <path d="M100 76 C 74 58, 48 34, 26 24" />
        <path d="M100 76 C 70 66, 40 58, 14 44" />
        <path d="M100 88 C 76 100, 56 116, 44 136" />
      </g>
      <circle cx="44" cy="40" r="5" fill="rgba(255,255,255,.55)" />
      <circle cx="58" cy="120" r="3.5" fill="rgba(255,255,255,.45)" />
    </>
  );
}

export default function Butterfly({ className = "", speed = 1.8, id = "bf" }: Props) {
  return (
    <svg
      className={`butterfly ${className}`}
      viewBox="0 0 200 160"
      aria-hidden="true"
      style={{ ["--flap" as string]: `${speed}s` }}
    >
      <defs>
        <linearGradient id={`${id}-up`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".6" stopColor="#e4e9f1" stopOpacity=".7" />
          <stop offset="1" stopColor="#aeb7c5" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`${id}-low`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".8" />
          <stop offset="1" stopColor="#c2cad7" stopOpacity=".35" />
        </linearGradient>
      </defs>
      <g className="wing wing-l">
        <Wings gid={id} />
      </g>
      <g transform="translate(200 0) scale(-1 1)">
        <g className="wing wing-r">
          <Wings gid={id} />
        </g>
      </g>
      <ellipse cx="100" cy="84" rx="3" ry="24" fill="#f3f5f9" />
      <circle cx="100" cy="58" r="4" fill="#f3f5f9" />
      <path d="M99 56 C 94 44, 88 38, 82 36 M101 56 C 106 44, 112 38, 118 36" stroke="#e4e9f1" strokeWidth="1" fill="none" />
    </svg>
  );
}
