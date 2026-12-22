import type { ReactNode } from 'react';

// Terrain à l'échelle 105 × 68 m
export default function Pitch({ children, label }: { children?: ReactNode; label: string }) {
  const line = { fill: 'none', stroke: 'var(--chalk-dim)', strokeWidth: 0.4 };
  return (
    <svg className="pitch" viewBox="-3 -3 111 74" role="img" aria-label={label}>
      <rect x="-3" y="-3" width="111" height="74" fill="var(--turf)" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={i * 15} y="0" width="7.5" height="68" fill="var(--turf-stripe)" />
      ))}
      <g style={line}>
        <rect x="0" y="0" width="105" height="68" {...line} />
        <line x1="52.5" y1="0" x2="52.5" y2="68" {...line} />
        <circle cx="52.5" cy="34" r="9.15" {...line} />
        <rect x="0" y="13.84" width="16.5" height="40.32" {...line} />
        <rect x="88.5" y="13.84" width="16.5" height="40.32" {...line} />
        <rect x="0" y="24.84" width="5.5" height="18.32" {...line} />
        <rect x="99.5" y="24.84" width="5.5" height="18.32" {...line} />
        <path d="M16.5 26.7 A9.15 9.15 0 0 1 16.5 41.3" {...line} />
        <path d="M88.5 26.7 A9.15 9.15 0 0 0 88.5 41.3" {...line} />
      </g>
      {children}
    </svg>
  );
}
