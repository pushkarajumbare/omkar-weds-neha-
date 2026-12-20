import type { CSSProperties } from 'react';

interface PetalConfig {
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  drift: string;
  rotate: string;
  opacity: number;
  color: string;
}

const PETALS: PetalConfig[] = [
  { left: '4%', size: 13, duration: '18s', delay: '-2s', sway: '5.5s', drift: '42px', rotate: '250deg', opacity: 0.45, color: '#ecc7ce' },
  { left: '12%', size: 10, duration: '22s', delay: '-9s', sway: '6.2s', drift: '-30px', rotate: '-210deg', opacity: 0.35, color: '#f5e6e4' },
  { left: '22%', size: 12, duration: '16s', delay: '-5s', sway: '4.8s', drift: '36px', rotate: '290deg', opacity: 0.4, color: '#e6b8c1' },
  { left: '35%', size: 9, duration: '24s', delay: '-14s', sway: '6.8s', drift: '-40px', rotate: '-190deg', opacity: 0.3, color: '#f2e0c4' },
  { left: '51%', size: 11, duration: '20s', delay: '-4s', sway: '5.2s', drift: '32px', rotate: '240deg', opacity: 0.32, color: '#f0cfd4' },
  { left: '66%', size: 13, duration: '17s', delay: '-11s', sway: '5.9s', drift: '-38px', rotate: '-260deg', opacity: 0.4, color: '#ecc7ce' },
  { left: '78%', size: 10, duration: '21s', delay: '-7s', sway: '6.4s', drift: '34px', rotate: '220deg', opacity: 0.36, color: '#f7ece8' },
  { left: '89%', size: 12, duration: '19s', delay: '-15s', sway: '5.0s', drift: '-42px', rotate: '-280deg', opacity: 0.42, color: '#e5b6bf' },
  { left: '95%', size: 9, duration: '23s', delay: '-1s', sway: '6.0s', drift: '-28px', rotate: '200deg', opacity: 0.34, color: '#eeddc0' },
];

/**
 * Lightweight CSS-only falling rose & jasmine petals.
 * Stays subtly behind text content so typography always stays crisp and readable.
 */
export function FloatingPetals({
  variant = 'ambient',
}: {
  variant?: 'ambient' | 'welcome';
}) {
  const list = variant === 'welcome' ? PETALS : PETALS.slice(0, 7);

  return (
    <div
      className={`pointer-events-none overflow-hidden ${
        variant === 'welcome' ? 'absolute inset-0 z-10' : 'fixed inset-0 z-[1]'
      }`}
      aria-hidden="true"
    >
      {list.map((p, idx) => {
        const style: CSSProperties = {
          left: p.left,
          '--petal-duration': p.duration,
          '--petal-delay': p.delay,
          '--petal-sway': p.sway,
          '--petal-drift': p.drift,
          '--petal-rotate': p.rotate,
          '--petal-opacity': String(variant === 'welcome' ? p.opacity + 0.14 : p.opacity * 0.72),
        } as CSSProperties;

        return (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            width={p.size}
            height={p.size}
            className="petal-item"
            style={style}
          >
            <path
              d="M12 2C7 5.5 3.5 11.2 6.8 17.4C8.8 21.1 14 22.5 17.5 18.8C21.2 15 19.2 7.5 12 2Z"
              fill={p.color}
            />
          </svg>
        );
      })}
    </div>
  );
}
