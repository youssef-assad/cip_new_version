// components/CipLogo.jsx
// SVG reproduit fidèlement à partir du logo officiel CIP

export default function CipLogo({ size = 48, className = "" }) {
  const h = size;
  const w = size * 1.55; // ratio original ~1.55

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 310 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CIP – Chaudro Industrie Plast"
    >
      {/* ── Lettre C (bleu) ── */}
      <path
        d="M 80 40
           C 20 40, 10 60, 10 100
           C 10 140, 20 160, 80 160
           L 140 160
           L 140 130
           L 80 130
           C 44 130, 38 118, 38 100
           C 38 82, 44 70, 80 70
           L 140 70
           L 140 40
           Z"
        fill="#2211CC"
      />
      {/* Encoche intérieure du C */}
      <rect x="90" y="88" width="55" height="24" rx="12" fill="white" />

      {/* ── Lettre P (bleu) ── */}
      <path
        d="M 170 40
           L 230 40
           C 280 40, 300 60, 300 90
           C 300 120, 280 140, 230 140
           L 200 140
           L 200 200
           L 185 180
           L 170 200
           L 170 40
           Z"
        fill="#2211CC"
      />
      {/* Encoche intérieure du P */}
      <rect x="170" y="88" width="62" height="24" rx="12" fill="white" />
      {/* Espace intérieur arrondi P */}
      <path
        d="M 200 68 L 230 68
           C 262 68 272 78 272 90
           C 272 102 262 112 230 112
           L 200 112 Z"
        fill="white"
      />

      {/* ── Lettre I (rouge) ── */}
      <rect x="147" y="60" width="16" height="120" rx="4" fill="#e63946" />

      {/* ── Engrenage (rouge) ── */}
      <g transform="translate(155, 45)">
        {/* Corps engrenage */}
        <circle cx="0" cy="0" r="20" fill="#e63946" />
        <circle cx="0" cy="0" r="10" fill="white" />
        {/* Dents engrenage */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = Math.cos(angle) * 19;
          const y1 = Math.sin(angle) * 19;
          const x2 = Math.cos(angle) * 26;
          const y2 = Math.sin(angle) * 26;
          return (
            <line
              key={i}
              x1={x1} y1={y1}
              x2={x2} y2={y2}
              stroke="#e63946"
              strokeWidth="5"
              strokeLinecap="round"
            />
          );
        })}
      </g>
    </svg>
  );
}