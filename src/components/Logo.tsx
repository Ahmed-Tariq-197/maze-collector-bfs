// Project logo — Pac-Man + BFS pathfinding nodes (original SVG, no Pac-Man branding).
type Props = { size?: number; className?: string };

export function Logo({ size = 36, className = "" }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-label="Pac-Man BFS Agent logo"
    >
      {/* grid path lines */}
      <g stroke="oklch(0.72 0.18 215)" strokeWidth="2" strokeLinecap="round" opacity="0.85" fill="none">
        <path d="M44 16 L52 16 L52 32" />
        <path d="M44 32 L58 32" />
        <path d="M44 48 L52 48 L52 36" />
      </g>
      {/* nodes */}
      <g fill="oklch(0.78 0.18 160)">
        <circle cx="52" cy="16" r="3" />
        <circle cx="58" cy="32" r="3" />
        <circle cx="52" cy="48" r="3" />
      </g>
      {/* Pac-Man wedge */}
      <path
        d="M32 32 L 60 14 A 28 28 0 1 0 60 50 Z"
        fill="oklch(0.88 0.19 95)"
      />
      {/* eye */}
      <circle cx="30" cy="20" r="2.6" fill="oklch(0.16 0.02 260)" />
    </svg>
  );
}
