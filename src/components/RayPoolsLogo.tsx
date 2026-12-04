import React from 'react';

interface RayPoolsLogoProps {
  variant?: 'navbar' | 'footer' | 'hero-badge';
  lightText?: boolean;
}

/**
 * High-resolution vector emblem faithful to the original @rayspoolservice artwork
 * (blue water backdrop, outlined ice-blue "POOL", 6-panel beach ball, pink script
 * "Service" with aqua waves) paired with clean architectural "RAY POOLS" typography.
 */
export const RayPoolsLogo: React.FC<RayPoolsLogoProps> = ({
  variant = 'navbar',
  lightText = false,
}) => {
  const isFooter = variant === 'footer';
  const crestSize = isFooter ? 'w-20 h-20 md:w-24 md:h-24' : 'w-14 h-14 sm:w-16 sm:h-16 md:w-[68px] md:h-[68px]';
  const titleColor = lightText ? 'text-white' : 'text-[#073B63]';
  const subColor = lightText ? 'text-[#48D8CF]' : 'text-[#087FC0]';

  return (
    <span className="inline-flex items-center gap-3.5 sm:gap-4 select-none shrink-0">
      <svg
        viewBox="0 0 120 120"
        className={`${crestSize} shrink-0 drop-shadow-sm`}
        role="img"
        aria-label="Ray Pools original emblem"
      >
        <defs>
          <linearGradient id={`rp-water-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="55%" stopColor="#087FC0" />
            <stop offset="100%" stopColor="#073B63" />
          </linearGradient>
          <radialGradient id={`rp-ball-shade-${variant}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
          </radialGradient>
          <clipPath id={`rp-crest-clip-${variant}`}>
            <rect x="4" y="4" width="112" height="112" rx="18" />
          </clipPath>
        </defs>

        {/* Crest outer frame matching original proportions */}
        <g clipPath={`url(#rp-crest-clip-${variant})`}>
          {/* Pool water top zone */}
          <rect x="4" y="4" width="112" height="76" fill={`url(#rp-water-${variant})`} />
          {/* Subtle water caustic highlights */}
          <path
            d="M8 22 Q28 14 48 24 T92 20 T116 26"
            fill="none"
            stroke="#48D8CF"
            strokeOpacity="0.35"
            strokeWidth="2.5"
          />
          <path
            d="M4 44 Q32 34 60 44 T116 40"
            fill="none"
            stroke="#E7F5FB"
            strokeOpacity="0.28"
            strokeWidth="2"
          />

          {/* Bold inline "POOL" typography matching original ice-blue letters */}
          <text
            x="60"
            y="43"
            textAnchor="middle"
            fontFamily="Barlow, sans-serif"
            fontWeight="800"
            fontSize="31"
            letterSpacing="1.5"
            fill="#E7F5FB"
            stroke="#073B63"
            strokeWidth="1.2"
          >
            POOL
          </text>

          {/* White base band */}
          <rect x="4" y="76" width="112" height="40" fill="#FFFFFF" />

          {/* Pink script-style "Service" ribbon */}
          <path
            d="M14 68 Q26 63 36 68"
            fill="none"
            stroke="#29C9D3"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M84 68 Q96 63 106 68"
            fill="none"
            stroke="#29C9D3"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text
            x="60"
            y="77"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontWeight="700"
            fontSize="24"
            fill="#E61E7A"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            paintOrder="stroke"
          >
            Service
          </text>

          {/* Iconic Center Beach Ball from original @rayspoolservice logo */}
          <g transform="translate(60, 48)">
            <circle r="19" fill="#FFFFFF" stroke="#073B63" strokeWidth="1" />
            {/* Blue left segment */}
            <path d="M0,0 L-16,-10 A19,19 0 0,0 -4,18.5 Z" fill="#0EA5E9" />
            {/* Yellow bottom-right segment */}
            <path d="M0,0 L-4,18.5 A19,19 0 0,0 16,10 Z" fill="#FACC15" />
            {/* Green right segment */}
            <path d="M0,0 L16,10 A19,19 0 0,0 15,-11 Z" fill="#16A34A" />
            {/* Red/Magenta top segment */}
            <path d="M0,0 L15,-11 A19,19 0 0,0 -4,-18.5 Z" fill="#DC2626" />
            {/* Top cap */}
            <circle cx="5" cy="-5" r="3.4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.6" />
            {/* Glossy ball shading */}
            <circle r="19" fill={`url(#rp-ball-shade-${variant})`} />
          </g>

          {/* Clean bottom label inside original crest */}
          <text
            x="60"
            y="98"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10"
            letterSpacing="0.3"
            fill="#263A49"
          >
            Ray&apos;s Pool Service
          </text>
          {/* Subtle water drop ripple motif at base */}
          <ellipse cx="60" cy="109" rx="18" ry="2.2" fill="none" stroke="#087FC0" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="60" cy="105" r="1.4" fill="#087FC0" />
        </g>

        {/* Crisp frame border */}
        <rect
          x="4"
          y="4"
          width="112"
          height="112"
          rx="18"
          fill="none"
          stroke={lightText ? 'rgba(255,255,255,0.45)' : 'rgba(7,59,99,0.22)'}
          strokeWidth="1.5"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap ${
            isFooter ? 'text-2xl md:text-3xl' : 'text-xl sm:text-2xl md:text-[28px]'
          } ${titleColor}`}
        >
          RAY POOLS
        </span>
        {isFooter && (
          <span className={`text-xs font-semibold tracking-[0.14em] uppercase mt-1 whitespace-nowrap ${subColor}`}>
            San Antonio, Texas
          </span>
        )}
      </span>
    </span>
  );
};
