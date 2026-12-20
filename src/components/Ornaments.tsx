import { useId } from 'react';

/**
 * Refined layered lotus emblem rendered in blush rose, ivory cream & champagne gold.
 */
export function LotusEmblem({ className = 'w-14 h-14' }: { className?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-petalMain`} x1="60" y1="12" x2="60" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fdf6f4" />
          <stop offset="55%" stopColor="#ecc7ce" />
          <stop offset="100%" stopColor="#cb8997" />
        </linearGradient>
        <linearGradient id={`${id}-petalSide`} x1="20" y1="26" x2="60" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffaf7" />
          <stop offset="65%" stopColor="#f2d6d8" />
          <stop offset="100%" stopColor="#d89da9" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="18" y1="58" x2="102" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d9c39b" />
          <stop offset="50%" stopColor="#b08e54" />
          <stop offset="100%" stopColor="#d9c39b" />
        </linearGradient>
      </defs>

      {/* Subtle gold cradle leaves */}
      <path
        d="M24 62C36 62 46 66 60 72C74 66 84 62 96 62C88 73 74 79 60 77C46 79 32 73 24 62Z"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.2"
        fill="#f7ede4"
        fillOpacity="0.65"
      />
      {/* Outer wide petals */}
      <path
        d="M60 64C42 64 21 55 17 42C32 41 48 48 60 64Z"
        fill={`url(#${id}-petalSide)`}
        stroke="#c9939e"
        strokeWidth="0.6"
        strokeOpacity="0.45"
      />
      <path
        d="M60 64C78 64 99 55 103 42C88 41 72 48 60 64Z"
        fill={`url(#${id}-petalSide)`}
        stroke="#c9939e"
        strokeWidth="0.6"
        strokeOpacity="0.45"
      />
      {/* Mid petals */}
      <path
        d="M60 64C44 58 30 42 33 24C47 30 56 44 60 64Z"
        fill={`url(#${id}-petalSide)`}
        stroke="#c58b97"
        strokeWidth="0.6"
        strokeOpacity="0.45"
      />
      <path
        d="M60 64C76 58 90 42 87 24C73 30 64 44 60 64Z"
        fill={`url(#${id}-petalSide)`}
        stroke="#c58b97"
        strokeWidth="0.6"
        strokeOpacity="0.45"
      />
      {/* Center blooming petal */}
      <path
        d="M60 12C48 28 46 46 60 64C74 46 72 28 60 12Z"
        fill={`url(#${id}-petalMain)`}
        stroke="#b97b89"
        strokeWidth="0.7"
        strokeOpacity="0.5"
      />
      {/* Delicate gold stamen dots */}
      <circle cx="60" cy="57" r="2.2" fill="#b99962" />
      <circle cx="53.5" cy="55" r="1.2" fill="#d2b580" />
      <circle cx="66.5" cy="55" r="1.2" fill="#d2b580" />
      {/* Base ornament dot */}
      <path d="M40 77C48 80 54 81 60 81C66 81 72 80 80 77" stroke={`url(#${id}-gold)`} strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="60" cy="84" r="1.4" fill="#b99962" />
    </svg>
  );
}

/**
 * Elegant gold diamond separator used consistently across section headings.
 */
export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent via-[#c7ab7a] to-[#b99962]" />
      <span className="h-1 w-1 rounded-full bg-[#c9ae7d]" />
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#b99962]" fill="currentColor">
        <path d="M12 1.5l2.4 8.1L22.5 12l-8.1 2.4L12 22.5l-2.4-8.1L1.5 12l8.1-2.4L12 1.5z" />
      </svg>
      <span className="h-1 w-1 rounded-full bg-[#c9ae7d]" />
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent via-[#c7ab7a] to-[#b99962]" />
    </div>
  );
}

/**
 * Fine-art watercolor-style botanical corner garland (rose + jasmine + champagne gold leaves).
 * Mirrors gracefully into any of the four corners.
 */
export function FloralCorner({
  position = 'top-left',
  className = 'w-32 h-32 sm:w-44 sm:h-44',
}: {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}) {
  const id = useId();
  const transform =
    position === 'top-right'
      ? 'scaleX(-1)'
      : position === 'bottom-left'
        ? 'scaleY(-1)'
        : position === 'bottom-right'
          ? 'scale(-1, -1)'
          : undefined;

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      style={transform ? { transform } : undefined}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-rose`} cx="45%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#fff8f5" />
          <stop offset="48%" stopColor="#f0ccd2" />
          <stop offset="85%" stopColor="#d99fa9" />
          <stop offset="100%" stopColor="#c78390" />
        </radialGradient>
        <radialGradient id={`${id}-roseSoft`} cx="50%" cy="45%" r="58%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f5dce0" />
          <stop offset="100%" stopColor="#e3b6be" />
        </radialGradient>
        <linearGradient id={`${id}-leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ede0c8" />
          <stop offset="100%" stopColor="#c8af80" />
        </linearGradient>
      </defs>

      {/* Delicate corner stems */}
      <path
        d="M6 178C14 134 26 98 46 66C68 34 108 18 176 9"
        stroke="#c5aa79"
        strokeWidth="1.1"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <path
        d="M28 118C52 94 74 72 96 48"
        stroke="#c5aa79"
        strokeWidth="0.9"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      {/* Fine filigree corner bracket */}
      <path
        d="M12 108V18C12 14.5 14.5 12 18 12H108"
        stroke="#bfa06b"
        strokeWidth="0.8"
        strokeOpacity="0.38"
      />

      {/* Champagne-gold botanical leaves */}
      <path d="M98 22C116 6 135 8 144 17C126 27 110 28 98 22Z" fill={`url(#${id}-leaf)`} opacity="0.72" />
      <path d="M76 34C96 14 114 16 122 28C105 38 89 40 76 34Z" fill={`url(#${id}-leaf)`} opacity="0.58" />
      <path d="M24 94C8 114 11 132 21 142C31 124 32 108 24 94Z" fill={`url(#${id}-leaf)`} opacity="0.7" />
      <path d="M38 78C18 96 20 116 32 124C44 108 45 92 38 78Z" fill={`url(#${id}-leaf)`} opacity="0.55" />
      <path d="M72 68C94 64 108 74 112 88C92 92 78 82 72 68Z" fill={`url(#${id}-leaf)`} opacity="0.52" />
      <path d="M132 18C148 4 164 7 170 15C156 23 142 24 132 18Z" fill={`url(#${id}-leaf)`} opacity="0.48" />
      <path d="M16 138C4 156 7 170 16 176C24 162 24 148 16 138Z" fill={`url(#${id}-leaf)`} opacity="0.48" />

      {/* Main blush English rose */}
      <g transform="translate(46,44)">
        <circle cx="-11" cy="-9" r="14" fill={`url(#${id}-roseSoft)`} opacity="0.92" />
        <circle cx="11" cy="-10" r="14" fill={`url(#${id}-roseSoft)`} opacity="0.92" />
        <circle cx="-12" cy="10" r="14" fill={`url(#${id}-roseSoft)`} opacity="0.9" />
        <circle cx="11" cy="10" r="13.5" fill={`url(#${id}-roseSoft)`} opacity="0.9" />
        <circle cx="0" cy="-14" r="13" fill={`url(#${id}-rose)`} opacity="0.94" />
        <circle cx="0" cy="0" r="15.5" fill={`url(#${id}-rose)`} />
        <path
          d="M-7 -2C-6 -8 6 -9 7 -1C8 6 -2 10 -6 4C-8 0 -4 -5 1 -4C4 -3 4 2 0 3"
          stroke="#b97584"
          strokeWidth="1"
          strokeOpacity="0.48"
          strokeLinecap="round"
        />
      </g>

      {/* Secondary soft rose along top edge */}
      <g transform="translate(96,30) scale(0.68)">
        <circle cx="-9" cy="-6" r="11" fill={`url(#${id}-roseSoft)`} />
        <circle cx="9" cy="-6" r="11" fill={`url(#${id}-roseSoft)`} />
        <circle cx="0" cy="9" r="11" fill={`url(#${id}-roseSoft)`} />
        <circle cx="0" cy="0" r="11.5" fill={`url(#${id}-rose)`} />
        <circle cx="0" cy="0" r="3" fill="#c78b97" fillOpacity="0.55" />
      </g>

      {/* Secondary soft rose along left edge */}
      <g transform="translate(30,96) scale(0.66)">
        <circle cx="-9" cy="-6" r="11" fill={`url(#${id}-roseSoft)`} />
        <circle cx="9" cy="-6" r="11" fill={`url(#${id}-roseSoft)`} />
        <circle cx="0" cy="9" r="11" fill={`url(#${id}-roseSoft)`} />
        <circle cx="0" cy="0" r="11.5" fill={`url(#${id}-rose)`} />
        <circle cx="0" cy="0" r="3" fill="#c78b97" fillOpacity="0.55" />
      </g>

      {/* Ivory jasmine (mogra) blossoms */}
      {[
        [130, 18, 0.85],
        [18, 134, 0.85],
        [72, 62, 0.72],
        [158, 11, 0.56],
        [12, 160, 0.56],
      ].map(([cx, cy, s], i) => (
        <g key={i} transform={`translate(${cx},${cy}) scale(${s})`}>
          <circle cx="0" cy="-6" r="4.5" fill="#fffdf9" stroke="#e4d6c4" strokeWidth="0.6" />
          <circle cx="5.7" cy="-1.8" r="4.5" fill="#fffdf9" stroke="#e4d6c4" strokeWidth="0.6" />
          <circle cx="3.5" cy="4.9" r="4.5" fill="#fffdf9" stroke="#e4d6c4" strokeWidth="0.6" />
          <circle cx="-3.5" cy="4.9" r="4.5" fill="#fffdf9" stroke="#e4d6c4" strokeWidth="0.6" />
          <circle cx="-5.7" cy="-1.8" r="4.5" fill="#fffdf9" stroke="#e4d6c4" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="2.3" fill="#d3b278" />
        </g>
      ))}

      {/* Subtle antique-gold dot accents */}
      <circle cx="116" cy="40" r="1.8" fill="#c7ab7a" opacity="0.7" />
      <circle cx="42" cy="118" r="1.8" fill="#c7ab7a" opacity="0.7" />
      <circle cx="144" cy="28" r="1.3" fill="#d4bc91" opacity="0.8" />
      <circle cx="28" cy="146" r="1.3" fill="#d4bc91" opacity="0.8" />
      <circle cx="88" cy="54" r="1.4" fill="#c7ab7a" opacity="0.65" />
    </svg>
  );
}

/**
 * Delicate horizontal floral spray divider for major section transitions.
 */
export function FloralSpray({ className = 'w-56 h-12' }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 320 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-r`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#fff8f5" />
          <stop offset="58%" stopColor="#f0ccd2" />
          <stop offset="100%" stopColor="#d4939f" />
        </radialGradient>
        <linearGradient id={`${id}-stem`} x1="16" y1="32" x2="304" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c5aa79" stopOpacity="0" />
          <stop offset="25%" stopColor="#c5aa79" stopOpacity="0.65" />
          <stop offset="75%" stopColor="#c5aa79" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#c5aa79" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path d="M22 33C76 28 118 36 160 32C202 36 244 28 298 33" stroke={`url(#${id}-stem)`} strokeWidth="1" />
      {/* Leaves */}
      <path d="M114 31C100 18 88 21 82 28C96 34 108 35 114 31Z" fill="#dec8a2" opacity="0.65" />
      <path d="M206 31C220 18 232 21 238 28C224 34 212 35 206 31Z" fill="#dec8a2" opacity="0.65" />
      <path d="M126 35C116 47 104 45 96 38C108 34 120 32 126 35Z" fill="#d3b98e" opacity="0.52" />
      <path d="M194 35C204 47 216 45 224 38C212 34 200 32 194 35Z" fill="#d3b98e" opacity="0.52" />

      {/* Trio of center roses */}
      <g transform="translate(136,32) scale(0.7)">
        <circle r="11" fill={`url(#${id}-r)`} />
        <circle r="3.2" fill="#be7f8d" fillOpacity="0.45" />
      </g>
      <g transform="translate(184,32) scale(0.7)">
        <circle r="11" fill={`url(#${id}-r)`} />
        <circle r="3.2" fill="#be7f8d" fillOpacity="0.45" />
      </g>
      <g transform="translate(160,30)">
        <circle cx="-6" cy="-5" r="8" fill="#f5dce0" />
        <circle cx="6" cy="-5" r="8" fill="#f5dce0" />
        <circle cx="0" cy="6" r="8" fill="#f5dce0" />
        <circle r="10.5" fill={`url(#${id}-r)`} />
        <path d="M-4 -1C-3 -5 4 -5 4 0C4 4 -2 6 -4 2" stroke="#b97584" strokeWidth="0.9" strokeOpacity="0.5" strokeLinecap="round" />
      </g>

      {/* Jasmine buds */}
      {[72, 248].map((x) => (
        <g key={x} transform={`translate(${x},31)`}>
          <circle cx="0" cy="-3.5" r="2.7" fill="#fffdf9" stroke="#e4d6c4" strokeWidth="0.5" />
          <circle cx="3.3" cy="1" r="2.7" fill="#fffdf9" stroke="#e4d6c4" strokeWidth="0.5" />
          <circle cx="-3.3" cy="1" r="2.7" fill="#fffdf9" stroke="#e4d6c4" strokeWidth="0.5" />
          <circle cx="0" cy="0" r="1.4" fill="#c9a56b" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Subtle traditional Indian geometric mandala watermark rendered in ultra-light champagne gold.
 */
export function MandalaWatermark({ className = 'w-[520px] h-[520px]' }: { className?: string }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <g transform="translate(200,200)" stroke="#bfa06b" strokeOpacity="0.22" strokeWidth="0.8">
        <circle r="186" strokeDasharray="3 5" />
        <circle r="172" />
        <circle r="144" strokeOpacity="0.18" />
        <circle r="110" />
        <circle r="76" strokeDasharray="2 4" />
        <circle r="44" />

        {petals.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <path d="M0 -110C-13 -128 -11 -154 0 -170C11 -154 13 -128 0 -110Z" />
            <circle cx="0" cy="-152" r="2.2" fill="#bfa06b" fillOpacity="0.16" />
          </g>
        ))}

        {innerPetals.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <path d="M0 -44C-12 -64 -9 -88 0 -106C9 -88 12 -64 0 -44Z" strokeOpacity="0.26" />
            <circle cx="0" cy="-110" r="1.8" fill="#d89da9" fillOpacity="0.24" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/**
 * Tiny fine-line corner filigree accents placed inside stationery cards.
 */
export function CardCornerFiligree() {
  return (
    <>
      <svg
        viewBox="0 0 44 44"
        className="pointer-events-none absolute top-2.5 left-2.5 h-7 w-7 text-[#bfa06b]/60"
        fill="none"
        aria-hidden="true"
      >
        <path d="M3 28V7C3 4.8 4.8 3 7 3H28" stroke="currentColor" strokeWidth="1.1" />
        <path d="M9 19V11C9 9.9 9.9 9 11 9H19" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
        <circle cx="5.5" cy="5.5" r="1.4" fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 44 44"
        className="pointer-events-none absolute top-2.5 right-2.5 h-7 w-7 text-[#bfa06b]/60"
        style={{ transform: 'scaleX(-1)' }}
        fill="none"
        aria-hidden="true"
      >
        <path d="M3 28V7C3 4.8 4.8 3 7 3H28" stroke="currentColor" strokeWidth="1.1" />
        <path d="M9 19V11C9 9.9 9.9 9 11 9H19" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
        <circle cx="5.5" cy="5.5" r="1.4" fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 44 44"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-7 w-7 text-[#bfa06b]/60"
        style={{ transform: 'scaleY(-1)' }}
        fill="none"
        aria-hidden="true"
      >
        <path d="M3 28V7C3 4.8 4.8 3 7 3H28" stroke="currentColor" strokeWidth="1.1" />
        <path d="M9 19V11C9 9.9 9.9 9 11 9H19" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
        <circle cx="5.5" cy="5.5" r="1.4" fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 44 44"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-7 w-7 text-[#bfa06b]/60"
        style={{ transform: 'scale(-1, -1)' }}
        fill="none"
        aria-hidden="true"
      >
        <path d="M3 28V7C3 4.8 4.8 3 7 3H28" stroke="currentColor" strokeWidth="1.1" />
        <path d="M9 19V11C9 9.9 9.9 9 11 9H19" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
        <circle cx="5.5" cy="5.5" r="1.4" fill="currentColor" />
      </svg>
    </>
  );
}

/**
 * Reusable centered section header block with consistent typography and diamond divider.
 */
export function SectionHeader({
  eyebrow,
  heading,
  subtitle,
  as = 'h2',
  className = '',
}: {
  eyebrow: string;
  heading: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  const HeadingTag = as;
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] text-[#8e6f3b]">
        {eyebrow}
      </p>
      <HeadingTag className="font-display mt-2.5 text-3xl sm:text-4xl md:text-[2.85rem] font-semibold leading-[1.18] tracking-tight text-[#7c3d4c]">
        {heading}
      </HeadingTag>
      <GoldDivider className="my-4" />
      {subtitle && (
        <p className="font-display mx-auto max-w-xl text-base sm:text-lg italic leading-relaxed text-[#6b5954]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
