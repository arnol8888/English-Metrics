/**
 * The PolyMetrics logo: two speech bubbles, "A" and "é", for learning languages.
 * In the app the bubbles pop in and then float gently, each at its own pace.
 * The same drawing, as a file, is build/logo.svg and the app icon build/icon.png.
 */
export default function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg className="pm-logo" width={size} height={size} viewBox="0 0 512 512" role="img" aria-label="PolyMetrics">
      <defs>
        <linearGradient id="pm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="0.55" stopColor="#6366f1" />
          <stop offset="1" stopColor="#22c5e8" />
        </linearGradient>
        <linearGradient id="pm-ink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c5cff" />
          <stop offset="1" stopColor="#1fb6e0" />
        </linearGradient>
        <radialGradient id="pm-shine" cx="0.25" cy="0.15" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="16" y="16" width="480" height="480" rx="116" fill="url(#pm-bg)" />
      <rect x="16" y="16" width="480" height="480" rx="116" fill="url(#pm-shine)" />
      <g className="pm-bubble pm-back">
        <path
          d="M124 80h128a50 50 0 0 1 50 50v74a50 50 0 0 1-50 50h-74l-52 42 10-44a50 50 0 0 1-62-48v-74a50 50 0 0 1 50-50z"
          fill="#fff"
          fillOpacity="0.28"
        />
        <text x="188" y="210" textAnchor="middle" fontFamily="Fredoka Variable, sans-serif" fontWeight="700" fontSize="124" fill="#fff">
          A
        </text>
      </g>
      <g className="pm-bubble pm-front">
        <path
          d="M262 214h124a50 50 0 0 1 50 50v74a50 50 0 0 1-50 50h-6l10 44-52-44h-76a50 50 0 0 1-50-50v-74a50 50 0 0 1 50-50z"
          fill="#fff"
        />
        <text x="324" y="350" textAnchor="middle" fontFamily="Fredoka Variable, sans-serif" fontWeight="700" fontSize="150" fill="url(#pm-ink)">
          é
        </text>
      </g>
    </svg>
  );
}
