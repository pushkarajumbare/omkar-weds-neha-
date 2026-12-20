import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { formatWeddingDate } from '../lib/dateUtils';
import { FloralCorner, GoldDivider, LotusEmblem, MandalaWatermark } from './Ornaments';
import { FloatingPetals } from './FloatingPetals';

interface WelcomeOverlayProps {
  visible: boolean;
  onOpenComplete: () => void;
  onOpenStart: () => void;
}

export function WelcomeOverlay({ visible, onOpenComplete, onOpenStart }: WelcomeOverlayProps) {
  const { language, setLanguage, t } = useLanguage();
  const [phase, setPhase] = useState<'idle' | 'opening' | 'fading'>('idle');

  useEffect(() => {
    if (visible) {
      setPhase('idle');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [visible]);

  if (!visible) return null;

  const formattedDate = formatWeddingDate(weddingConfig.brand.weddingDateISO, language, {
    includeWeekday: true,
  });

  const handleOpen = () => {
    if (phase !== 'idle') return;
    onOpenStart();
    setPhase('opening');
    // Respect reduced motion for snappy transition
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onOpenComplete();
      return;
    }
    window.setTimeout(() => setPhase('fading'), 920);
    window.setTimeout(() => onOpenComplete(), 1420);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.welcome.ariaLabel}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-4 py-8 transition-opacity duration-500 ease-out ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse 90% 80% at 50% 42%, #fffdfb 0%, #fbf0ee 54%, #f4e2e0 100%)',
      }}
    >
      {/* Ambient botanical layers */}
      <MandalaWatermark className="mandala-spin absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-55 sm:h-[680px] sm:w-[680px]" />
      <FloatingPetals variant="welcome" />

      {/* Balanced corner floral garlands (kept well clear of center card) */}
      <FloralCorner
        position="top-left"
        className="absolute -left-2 -top-2 z-10 h-28 w-28 opacity-90 sm:h-44 sm:w-44"
      />
      <FloralCorner
        position="top-right"
        className="absolute -right-2 -top-2 z-10 h-28 w-28 opacity-90 sm:h-44 sm:w-44"
      />
      <FloralCorner
        position="bottom-left"
        className="absolute -bottom-2 -left-2 z-10 h-28 w-28 opacity-85 sm:h-40 sm:w-40"
      />
      <FloralCorner
        position="bottom-right"
        className="absolute -bottom-2 -right-2 z-10 h-28 w-28 opacity-85 sm:h-40 sm:w-40"
      />

      {/* Subtle Language Switcher on Opening Screen */}
      <div className="relative z-30 mb-6 flex items-center gap-1 rounded-full border border-[#c7ab7a]/45 bg-[#fffdfb]/85 p-1 shadow-sm backdrop-blur-sm">
        <button
          type="button"
          onClick={() => setLanguage('en')}
          className={`rounded-full px-3.5 py-1 text-xs font-medium tracking-wide transition-all ${
            language === 'en'
              ? 'bg-[#8c4656] text-[#fffdfb] shadow-sm'
              : 'text-[#6b5954] hover:text-[#7c3d4c]'
          }`}
          aria-pressed={language === 'en'}
        >
          English
        </button>
        <button
          type="button"
          onClick={() => setLanguage('mr')}
          className={`rounded-full px-3.5 py-1 text-xs font-medium transition-all ${
            language === 'mr'
              ? 'bg-[#8c4656] text-[#fffdfb] shadow-sm'
              : 'text-[#6b5954] hover:text-[#7c3d4c]'
          }`}
          aria-pressed={language === 'mr'}
        >
          मराठी
        </button>
      </div>

      {/* Interactive Luxury Envelope + Rising Invitation Card */}
      <div className="relative z-20 flex w-full max-w-[440px] flex-col items-center">
        <div className="envelope-stage relative w-full">
          {/* Envelope outer shadow & body */}
          <div className="relative mx-auto w-full rounded-[22px] border border-[#c7ab7a]/55 bg-gradient-to-b from-[#fdf6f2] to-[#f4e4df] p-3 shadow-[0_28px_70px_-28px_rgba(114,54,69,0.34)] sm:p-4">
            {/* Inner pocket card (rises gently when envelope opens) */}
            <div
              className={`envelope-letter relative z-10 flex flex-col items-center rounded-[16px] border border-[#c7ab7a]/45 bg-[#fffdfb] px-6 py-8 text-center shadow-[0_8px_24px_-16px_rgba(114,54,69,0.2)] sm:px-8 sm:py-10 ${
                phase !== 'idle' ? 'is-rising' : ''
              }`}
            >
              <LotusEmblem className="animate-float-soft h-12 w-16 sm:h-14 sm:w-[4.5rem]" />

              <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#8e6f3b] sm:text-[11px]">
                {t.welcome.eyebrow}
              </p>

              <GoldDivider className="my-3" />

              {language === 'en' ? (
                <div className="mt-1">
                  <h1 className="font-display text-4xl font-semibold tracking-tight text-[#7c3d4c] sm:text-5xl">
                    {weddingConfig.couple.groom.firstName.en}
                  </h1>
                  <p className="font-script my-0.5 text-3xl text-[#b99962] sm:text-4xl">
                    {t.welcome.wedsWord}
                  </p>
                  <p className="font-display text-4xl font-semibold tracking-tight text-[#7c3d4c] sm:text-5xl">
                    {weddingConfig.couple.bride.firstName.en}
                  </p>
                </div>
              ) : (
                <div className="mt-1">
                  <h1 className="font-display text-3xl font-semibold leading-snug text-[#7c3d4c] sm:text-4xl">
                    {weddingConfig.couple.groom.firstName.mr}
                  </h1>
                  <p className="my-1 text-sm font-medium tracking-[0.18em] text-[#8e6f3b]">
                    {t.welcome.wedsWord}
                  </p>
                  <p className="font-display text-3xl font-semibold leading-snug text-[#7c3d4c] sm:text-4xl">
                    {weddingConfig.couple.bride.firstName.mr}
                  </p>
                </div>
              )}

              <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#d4bc91]/60 bg-[#fcf5f2] px-4 py-1.5 text-xs font-medium text-[#5f4e4a] sm:text-[13px]">
                <span>{formattedDate}</span>
                <span className="h-1 w-1 rounded-full bg-[#b99962]" aria-hidden="true" />
                <span>
                  {weddingConfig.brand.city[language]}, {weddingConfig.brand.state[language]}
                </span>
              </div>
            </div>

            {/* Decorative triangular envelope flap overlay at top edge */}
            <div
              className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 z-20 h-[92px] origin-top overflow-hidden rounded-t-[22px] ${
                phase !== 'idle' ? 'is-open' : ''
              }`}
              aria-hidden="true"
            >
              <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="h-full w-full">
                <path
                  d="M0 0 H400 L200 94 Z"
                  fill="url(#welcomeFlapGrad)"
                  stroke="rgba(185,153,98,0.4)"
                  strokeWidth="1.2"
                />
                <defs>
                  <linearGradient id="welcomeFlapGrad" x1="200" y1="0" x2="200" y2="96" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#f3dedc" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#fcf4f0" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Tactile wax seal placed cleanly at the flap apex */}
            <button
              type="button"
              onClick={handleOpen}
              aria-label={t.welcome.openButton}
              className={`group absolute left-1/2 top-[76px] z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#e7d8bc] bg-gradient-to-br from-[#a15566] via-[#884152] to-[#723342] text-[#fff8f0] shadow-[0_10px_22px_-8px_rgba(114,54,69,0.55)] transition-all duration-500 ${
                phase !== 'idle'
                  ? 'scale-75 opacity-0 pointer-events-none'
                  : 'hover:scale-105 active:scale-95'
              }`}
            >
              <span className="font-display text-[11px] font-semibold tracking-wider">
                {weddingConfig.brand.monogram.replace(/\s+/g, '')}
              </span>
            </button>
          </div>
        </div>

        {/* Clear Open Invitation CTA button below the envelope */}
        <div className="mt-7 flex flex-col items-center gap-2.5 text-center">
          <button
            type="button"
            onClick={handleOpen}
            disabled={phase !== 'idle'}
            className="btn-primary inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-medium tracking-[0.12em] uppercase disabled:opacity-75"
          >
            <Sparkles className="h-4 w-4 text-[#f1e1c4]" aria-hidden="true" />
            <span>{phase === 'idle' ? t.welcome.openButton : t.welcome.openingLabel}</span>
          </button>
          <p className="text-xs text-[#7f6d68]">{t.welcome.tapSealHint}</p>
        </div>
      </div>
    </div>
  );
}
