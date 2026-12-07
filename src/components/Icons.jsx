// Decorative icons (aria-hidden), the text next to them carries the label.

const base = { 'aria-hidden': true, focusable: 'false' };

export function CameraIcon(props) {
  return (
    <svg {...base} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <rect x="6" y="3" width="20" height="21" rx="5" />
      <circle cx="16" cy="12" r="4.2" />
      <circle cx="16" cy="12" r="1.4" />
      <path d="M11 20h10M13 24v3.5M19 24v3.5M9 28.5h14" strokeLinecap="round" />
    </svg>
  );
}

export function ShieldIcon(props) {
  return (
    <svg {...base} viewBox="0 0 32 32" fill="none" {...props}>
      <defs>
        <linearGradient id="shield-fill" x1="8" y1="4" x2="24" y2="30">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D9DBE2" />
        </linearGradient>
      </defs>
      <path
        d="M16 3.5 26 7v8.6c0 6.3-4.1 11.3-10 13.4C10.1 26.9 6 21.9 6 15.6V7l10-3.5Z"
        fill="url(#shield-fill)"
        stroke="#8F929C"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SensorIcon(props) {
  return (
    <svg {...base} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" {...props}>
      <rect x="11" y="2.5" width="10" height="9" rx="2" />
      <path d="M14 6h.01M18 6h.01" strokeWidth="2" />
      <path d="M8.5 14.5c2 2.2 4.6 3.2 7.5 3.2s5.5-1 7.5-3.2" />
      <path d="M5.5 18.5c2.8 3 6.4 4.5 10.5 4.5s7.7-1.5 10.5-4.5" />
      <path d="M2.5 22.5c3.6 3.8 8.2 5.8 13.5 5.8s9.9-2 13.5-5.8" />
    </svg>
  );
}

export function ExtrasIcon(props) {
  const dots = [];
  const rows = [[16], [10, 16, 22], [7, 13, 19, 25], [7, 13, 19, 25], [7, 13, 19, 25]];
  rows.forEach((xs, row) => xs.forEach((x) => dots.push([x, 4 + row * 6])));
  return (
    <svg {...base} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" {...props}>
      {dots.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.1" />
      ))}
    </svg>
  );
}

export const stepIcons = {
  camera: CameraIcon,
  shield: ShieldIcon,
  sensor: SensorIcon,
  extras: ExtrasIcon,
};

export function TriangleIcon({ direction = 'down', ...props }) {
  return (
    <svg {...base} viewBox="0 0 12 10" fill="currentColor" {...props}>
      {direction === 'up' ? <path d="M6 1 11.5 9H.5L6 1Z" /> : <path d="M6 9 .5 1h11L6 9Z" />}
    </svg>
  );
}

export function MinusIcon(props) {
  return (
    <svg {...base} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...props}>
      <path d="M2.5 6h7" />
    </svg>
  );
}

export function PlusIcon(props) {
  return (
    <svg {...base} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...props}>
      <path d="M2.5 6h7M6 2.5v7" />
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <svg {...base} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  );
}

export function TruckIcon(props) {
  return (
    <svg {...base} viewBox="0 0 40 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 5h16v18H16" />
      <path d="M28 11h5.5l4.5 6v6h-3" />
      <circle cx="13" cy="25" r="3.2" />
      <circle cx="31.5" cy="25" r="3.2" />
      <path d="M2 10h9M4 15h9M2 20h7" />
      <path d="M28 17h10" />
    </svg>
  );
}

export function PlanShieldIcon(props) {
  return (
    <svg {...base} viewBox="0 0 28 32" fill="none" {...props}>
      <path
        d="M14 1.8 25.5 5.6v9.2c0 7.1-4.7 12.7-11.5 15.3C7.2 27.5 2.5 21.9 2.5 14.8V5.6L14 1.8Z"
        fill="#fff"
        stroke="#4C6BDB"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <text x="14" y="17.5" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="#4C6BDB" fontFamily="Arial, sans-serif">
        WYZE
      </text>
    </svg>
  );
}
