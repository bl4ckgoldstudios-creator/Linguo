/** Simple friendly owl mascot drawn as inline SVG (no asset dependencies). */
export function Mascot({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="60" cy="112" rx="34" ry="6" fill="#000" opacity="0.08" />
      {/* body */}
      <path
        d="M60 14c-26 0-42 18-42 44 0 30 20 50 42 50s42-20 42-50c0-26-16-44-42-44Z"
        fill="#58cc02"
      />
      {/* belly */}
      <path
        d="M60 48c-16 0-26 12-26 28 0 18 12 30 26 30s26-12 26-30c0-16-10-28-26-28Z"
        fill="#89e219"
      />
      {/* eyebrows */}
      <path d="M30 36c8-8 22-8 28 0" stroke="#4b9c00" strokeWidth="6" strokeLinecap="round" />
      <path d="M62 36c6-8 20-8 28 0" stroke="#4b9c00" strokeWidth="6" strokeLinecap="round" />
      {/* eyes */}
      <circle cx="44" cy="50" r="16" fill="#fff" />
      <circle cx="76" cy="50" r="16" fill="#fff" />
      <circle cx="46" cy="52" r="7" fill="#3c3c3c" />
      <circle cx="74" cy="52" r="7" fill="#3c3c3c" />
      <circle cx="48" cy="49" r="2.4" fill="#fff" />
      <circle cx="76" cy="49" r="2.4" fill="#fff" />
      {/* beak */}
      <path d="M60 60l-8 9h16l-8-9Z" fill="#ffc800" />
      <path d="M52 69h16l-8 7-8-7Z" fill="#ff9600" />
      {/* feet */}
      <path d="M48 106l-4 8M54 107v9" stroke="#ff9600" strokeWidth="4" strokeLinecap="round" />
      <path d="M72 106l4 8M66 107v9" stroke="#ff9600" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
