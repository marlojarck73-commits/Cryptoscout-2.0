/**
 * Self-contained key visual: a ringworld arc around a distant star, with a
 * spiral galaxy behind it. Pure inline SVG — no external requests, no image
 * payload, scales to any viewport and stays crisp on every display.
 */
export default function GalaxyBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
    >
      <defs>
        <radialGradient id="gb-core" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="18%" stopColor="#cdf3ff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#35e6ff" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#35e6ff" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="gb-galaxy" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#ffe9c7" stopOpacity="0.55" />
          <stop offset="22%" stopColor="#9d5cff" stopOpacity="0.34" />
          <stop offset="58%" stopColor="#35e6ff" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#03050c" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="gb-neb-a" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#9d5cff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#9d5cff" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="gb-neb-b" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#ff3ea5" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ff3ea5" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="gb-ring-lit" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0%" stopColor="#35e6ff" stopOpacity="0.05" />
          <stop offset="34%" stopColor="#9fe9ff" stopOpacity="0.85" />
          <stop offset="52%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#b98cff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#9d5cff" stopOpacity="0.06" />
        </linearGradient>

        <linearGradient id="gb-ring-shadow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0a1a2e" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#122a45" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#0a1a2e" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="gb-flare" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#35e6ff" stopOpacity="0" />
          <stop offset="50%" stopColor="#d9f6ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#35e6ff" stopOpacity="0" />
        </linearGradient>

        <filter id="gb-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id="gb-softer" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="42" />
        </filter>
        <filter id="gb-tight" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>

      {/* deep field */}
      <rect width="1600" height="900" fill="#03050c" />

      {/* nebula washes */}
      <ellipse cx="300" cy="210" rx="520" ry="380" fill="url(#gb-neb-a)" filter="url(#gb-softer)" />
      <ellipse cx="1340" cy="700" rx="480" ry="340" fill="url(#gb-neb-b)" filter="url(#gb-softer)" />

      {/* distant spiral galaxy, kept far left so it never crowds the headline */}
      <g transform="translate(250 165) rotate(-24) scale(0.62)" opacity="0.75">
        <ellipse rx="330" ry="112" fill="url(#gb-galaxy)" filter="url(#gb-soft)" />
        <ellipse rx="150" ry="46" fill="url(#gb-galaxy)" filter="url(#gb-soft)" opacity="0.8" />
        {/* spiral arms */}
        <path
          d="M-300 6 C-190 -66 -60 -80 40 -44 C140 -8 250 22 312 4"
          fill="none"
          stroke="#bfe6ff"
          strokeWidth="2"
          opacity="0.18"
          filter="url(#gb-tight)"
        />
        <path
          d="M-306 -8 C-200 62 -60 84 46 46 C150 8 256 -20 306 -6"
          fill="none"
          stroke="#d9c2ff"
          strokeWidth="2"
          opacity="0.16"
          filter="url(#gb-tight)"
        />
      </g>

      {/* the ringworld: back half sits behind the star, front half in front */}
      <g transform="translate(1215 415) rotate(-17) scale(0.92)">
        {/* back arc — dimmer, occluded by the star's glow */}
        <path
          d="M-430 0 A430 128 0 0 1 430 0"
          fill="none"
          stroke="url(#gb-ring-lit)"
          strokeWidth="17"
          opacity="0.5"
        />

        {/* central star, sitting inside the ring */}
        <g>
          <circle r="230" fill="url(#gb-core)" filter="url(#gb-soft)" />
          <circle r="30" fill="#ffffff" filter="url(#gb-tight)" />
          <circle r="15" fill="#ffffff" />
          <rect x="-420" y="-1.6" width="840" height="3.2" fill="url(#gb-flare)" filter="url(#gb-tight)" />
        </g>

        {/* front arc — lit edge plus the shadowed inner band */}
        <path
          d="M-430 0 A430 128 0 0 0 430 0"
          fill="none"
          stroke="url(#gb-ring-shadow)"
          strokeWidth="22"
        />
        <path
          d="M-430 0 A430 128 0 0 0 430 0"
          fill="none"
          stroke="url(#gb-ring-lit)"
          strokeWidth="7"
        />
        {/* habitation band detail */}
        <path
          d="M-430 0 A430 128 0 0 0 430 0"
          fill="none"
          stroke="#35e6ff"
          strokeWidth="1"
          strokeDasharray="3 16"
          opacity="0.5"
        />
      </g>

      {/* fleet silhouettes crossing the foreground, clear of the copy column */}
      <g fill="#0a1424" stroke="#35e6ff" strokeWidth="0.9" opacity="0.75">
        <path d="M905 700 l58 -13 l19 8 l-19 8 z" />
        <path d="M978 735 l40 -9 l13 6 l-13 5 z" opacity="0.7" />
        <path d="M862 762 l30 -7 l10 4 l-10 4 z" opacity="0.55" />
        <path d="M1380 668 l46 -10 l15 6 l-15 6 z" opacity="0.6" />
      </g>

      {/* foreground vignette so headline text always wins */}
      <rect
        width="1600"
        height="900"
        fill="url(#gb-vignette)"
      />
      <defs>
        <linearGradient id="gb-vignette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#03050c" stopOpacity="0.55" />
          <stop offset="42%" stopColor="#03050c" stopOpacity="0.2" />
          <stop offset="82%" stopColor="#03050c" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#03050c" stopOpacity="1" />
        </linearGradient>
      </defs>
    </svg>
  );
}
