import React, { useId } from "react";

export function LotusCrest({ className = "w-14 h-10" }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 72" fill="none" className={className} aria-hidden="true">
      <path d="M60 8C51 22 47 36 60 54C73 36 69 22 60 8Z" fill={`url(#lotusGold-${uid})`} stroke="#9C7329" strokeWidth="1.2" />
      <path d="M40 20C36 33 41 47 58 56C47 41 44 30 40 20Z" fill={`url(#lotusGoldSoft-${uid})`} stroke="#9C7329" strokeWidth="1.1" />
      <path d="M80 20C84 33 79 47 62 56C73 41 76 30 80 20Z" fill={`url(#lotusGoldSoft-${uid})`} stroke="#9C7329" strokeWidth="1.1" />
      <path d="M22 36C27 48 39 55 56 58C41 48 31 41 22 36Z" fill="#EBD095" stroke="#9C7329" strokeWidth="1" />
      <path d="M98 36C93 48 81 55 64 58C79 48 89 41 98 36Z" fill="#EBD095" stroke="#9C7329" strokeWidth="1" />
      <path d="M36 62H84" stroke="#C89E4A" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="60" cy="64" r="2.2" fill="#C89E4A" />
      <defs>
        <linearGradient id={`lotusGold-${uid}`} x1="60" y1="8" x2="60" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBE6B6" />
          <stop offset="1" stopColor="#C89D45" />
        </linearGradient>
        <linearGradient id={`lotusGoldSoft-${uid}`} x1="40" y1="20" x2="70" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F7DC9F" />
          <stop offset="1" stopColor="#D6AE5E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function DiamondDivider({ className = "w-48 h-5" }) {
  return (
    <svg viewBox="0 0 220 20" fill="none" className={className} aria-hidden="true">
      <line x1="8" y1="10" x2="88" y2="10" stroke="var(--gold-mid)" strokeWidth="1.1" strokeLinecap="round" />
      <line x1="132" y1="10" x2="212" y2="10" stroke="var(--gold-mid)" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="96" cy="10" r="2" fill="var(--gold-mid)" />
      <circle cx="124" cy="10" r="2" fill="var(--gold-mid)" />
      <path d="M110 2L118 10L110 18L102 10L110 2Z" fill="var(--gold-bright)" stroke="var(--gold-deep)" strokeWidth="1.1" />
      <circle cx="110" cy="10" r="2" fill="var(--gold-deep)" />
    </svg>
  );
}

export function CornerFlourish({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <path d="M3 41V13C3 7.5 7.5 3 13 3H41" stroke="var(--gold-mid)" strokeWidth="1.4" />
      <path d="M8 28C8 17 17 8 28 8" stroke="var(--gold-bright)" strokeWidth="1" strokeDasharray="2 2" />
      <circle cx="10" cy="10" r="2.2" fill="var(--gold-mid)" />
      <path d="M14 6C17 9 17 14 13 17" stroke="var(--gold-deep)" strokeWidth="1" />
      <path d="M6 14C9 17 14 17 17 13" stroke="var(--gold-deep)" strokeWidth="1" />
    </svg>
  );
}

export function HangingPearlTassels({ className = "w-full h-24" }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 420 96" fill="none" className={className} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d="M0 10 Q105 70 210 12 Q315 70 420 10" stroke="#F6E2AE" strokeWidth="2.4" strokeDasharray="2 5" strokeLinecap="round" />
      <path d="M0 20 Q105 56 210 20 Q315 56 420 20" stroke="#E5C170" strokeWidth="1.6" strokeDasharray="1.5 4" strokeLinecap="round" />
      {[56, 126, 294, 364].map((x, idx) => (
        <g key={x} className="animate-tassel-sway" style={{ animationDelay: `${idx * 0.6}s` }}>
          <line x1={x} y1={idx === 1 || idx === 2 ? 38 : 26} x2={x} y2="70" stroke="#F2D794" strokeWidth="1.2" strokeDasharray="2 3" />
          <circle cx={x} cy="72" r="3" fill="#FBE8B8" />
          <path d={`M${x - 6} 88 L${x - 3} 74 H${x + 3} L${x + 6} 88 Z`} fill={`url(#tasselGold-${uid})`} stroke="#9C7329" strokeWidth="0.6" />
        </g>
      ))}
      <defs>
        <linearGradient id={`tasselGold-${uid}`} x1="0" y1="74" x2="0" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBE7B4" />
          <stop offset="1" stopColor="#BA8F3E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SubtleMandalaRing({ className = "w-72 h-72 opacity-20" }) {
  return (
    <svg viewBox="0 0 240 240" fill="none" className={`animate-mandala-slow ${className}`} aria-hidden="true">
      <circle cx="120" cy="120" r="110" stroke="var(--gold-mid)" strokeWidth="1" />
      <circle cx="120" cy="120" r="88" stroke="var(--gold-mid)" strokeWidth="0.8" strokeDasharray="4 4" />
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={i}
          cx="120"
          cy="56"
          rx="18"
          ry="46"
          stroke="var(--gold-mid)"
          strokeWidth="0.9"
          transform={`rotate(${i * 30} 120 120)`}
        />
      ))}
      <circle cx="120" cy="120" r="24" stroke="var(--gold-deep)" strokeWidth="1" />
    </svg>
  );
}
