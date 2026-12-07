/** "100% Wyze satisfaction guarantee" seal: scalloped edge with circular text. */

function scallopPath(cx, cy, outer, inner, bumps) {
  const points = [];
  for (let i = 0; i < bumps * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / bumps - Math.PI / 2;
    points.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  // Quadratic curves through the "outer" points give soft, rounded scallops.
  let d = `M ${points[1][0].toFixed(2)} ${points[1][1].toFixed(2)}`;
  for (let i = 1; i < points.length; i += 2) {
    const ctrl = points[(i + 1) % points.length];
    const end = points[(i + 2) % points.length];
    d += ` Q ${ctrl[0].toFixed(2)} ${ctrl[1].toFixed(2)} ${end[0].toFixed(2)} ${end[1].toFixed(2)}`;
  }
  return `${d} Z`;
}

const SCALLOP = scallopPath(60, 60, 59, 54, 18);

export function GuaranteeBadge({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label="100% Wyze satisfaction guarantee. Try worry-free for 30 days.">
      <defs>
        <path id="seal-ring" d="M60 60 m -43 0 a 43 43 0 1 1 86 0 a 43 43 0 1 1 -86 0" />
      </defs>
      <path d={SCALLOP} fill="#4C2BD6" />
      <text fill="#fff" fontSize="7" letterSpacing="0.3" fontFamily="Outfit, sans-serif">
        <textPath href="#seal-ring" startOffset="0">
          Try worry-free for 30 days · Try worry-free for 30 days ·
        </textPath>
      </text>
      <g transform="rotate(-12 60 60)" fill="#fff" fontFamily="Outfit, sans-serif" textAnchor="middle">
        <text x="60" y="52" fontSize="17" fontWeight="500">100%</text>
        <path d="M38 57 H82" stroke="#fff" strokeWidth="1" />
        <text x="60" y="68" fontSize="11">Wyze</text>
        <text x="60" y="79" fontSize="10.5">satisfaction</text>
        <text x="60" y="90" fontSize="10.5">guarantee</text>
      </g>
    </svg>
  );
}
