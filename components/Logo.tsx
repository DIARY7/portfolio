/**
 * "Diary" monogram: a hex frame holding a circuit-traced D
 * with NOVA's LED eye inside. Pure SVG so it scales and glows anywhere.
 */
export default function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="Logo Diary"
    >
      <defs>
        <linearGradient id="dy-grad" x1="8" y1="6" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9ff0ff" />
          <stop offset="0.5" stopColor="#4de1ff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <filter id="dy-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Hex frame */}
      <path
        d="M32 3.5 56.5 17.75v28.5L32 60.5 7.5 46.25v-28.5L32 3.5Z"
        fill="#050b14"
        stroke="url(#dy-grad)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Corner ticks */}
      <path d="M32 9v4M32 51v4" stroke="#4de1ff" strokeWidth="1.5" strokeLinecap="round" opacity=".55" />
      {/* Circuit trace into the D */}
      <path d="M12 32h8" stroke="url(#dy-grad)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="32" r="2.2" fill="#4de1ff" />
      {/* The D */}
      <path
        d="M21 18h10.5a14 14 0 0 1 0 28H21V18Z"
        stroke="url(#dy-grad)"
        strokeWidth="4.5"
        strokeLinejoin="round"
        filter="url(#dy-glow)"
      />
      {/* LED eye */}
      <rect x="27" y="28.5" width="10" height="7" rx="3.5" fill="#4de1ff" filter="url(#dy-glow)" />
    </svg>
  );
}
