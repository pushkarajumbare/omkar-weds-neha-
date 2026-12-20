import { ChevronDown, Heart, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { formatDayNumber, formatMonthShort, formatWeddingDate, formatYear } from '../lib/dateUtils';
import { FloralCorner, GoldDivider, LotusEmblem, MandalaWatermark } from './Ornaments';

export function HeroSection() {
  const { language, t } = useLanguage();
  const dateISO = weddingConfig.brand.weddingDateISO;
  const fullDate = formatWeddingDate(dateISO, language, { includeWeekday: true });
  const dayNum = formatDayNumber(dateISO, language, true);
  const monthName = formatMonthShort(dateISO, language);
  const yearNum = formatYear(dateISO, language);

  const [leftFrame, centerFrame, rightFrame] = weddingConfig.heroShowcase;

  const scrollToSaveTheDate = () => {
    document.getElementById('save-the-date')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 lg:pt-28"
    >
      {/* Soft radial blush background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 80% 62% at 50% 34%, rgba(255,253,251,0.92) 0%, rgba(248,233,231,0.68) 56%, rgba(253,250,247,0.96) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Centered spinning mandala watermark */}
      <MandalaWatermark className="mandala-spin absolute left-1/2 top-[44%] -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 opacity-50 sm:h-[690px] sm:w-[690px]" />

      {/* Corner botanical accents pushed outward so they NEVER overlap headings */}
      <FloralCorner
        position="top-left"
        className="absolute -left-6 top-12 -z-[1] h-28 w-28 opacity-75 sm:left-0 sm:top-14 sm:h-44 sm:w-44"
      />
      <FloralCorner
        position="top-right"
        className="absolute -right-6 top-12 -z-[1] h-28 w-28 opacity-75 sm:right-0 sm:top-14 sm:h-44 sm:w-44"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <LotusEmblem className="h-14 w-20 sm:h-16 sm:w-22" />

        <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#8e6f3b] sm:text-xs">
          {t.hero.eyebrow}
        </p>

        {/* Main Hero Title */}
        <h1 className="font-display mt-4 flex flex-col items-center justify-center text-[#7c3d4c] sm:flex-row sm:items-baseline sm:gap-5">
          <span className="text-[3.15rem] font-semibold leading-[1.06] tracking-tight sm:text-6xl md:text-7xl">
            {weddingConfig.couple.groom.firstName[language]}
          </span>
          <span className="font-script my-1 text-4xl font-normal text-[#b99962] sm:my-0 sm:text-5xl md:text-6xl">
            {t.hero.wedsWord}
          </span>
          <span className="text-[3.15rem] font-semibold leading-[1.06] tracking-tight sm:text-6xl md:text-7xl">
            {weddingConfig.couple.bride.firstName[language]}
          </span>
        </h1>

        <p className="mt-3 text-sm font-medium tracking-[0.12em] text-[#5f4e4a] sm:text-base">
          {weddingConfig.couple.groom.firstName[language]}{' '}
          {weddingConfig.couple.groom.surname[language]}
          <span className="mx-2.5 text-[#b99962]">&amp;</span>
          {weddingConfig.couple.bride.firstName[language]}{' '}
          {weddingConfig.couple.bride.surname[language]}
        </p>

        <GoldDivider className="my-5" />

        {/* Three Arched Signature Frames (echoing the reference hero layout) */}
        <div className="mt-4 grid w-full max-w-3xl grid-cols-3 items-end gap-3 sm:gap-6">
          {/* Left Arch */}
          <figure className="flex flex-col items-center">
            <div className="arch-frame relative aspect-[3/4] w-full overflow-hidden border border-[#c7ab7a]/55 bg-gradient-to-b from-[#fffdfb] to-[#f9ecea] p-1.5 shadow-[0_18px_40px_-24px_rgba(114,54,69,0.28)] sm:p-2">
              {leftFrame.src ? (
                <img
                  src={leftFrame.src}
                  alt={leftFrame.alt[language]}
                  className="arch-frame h-full w-full object-cover"
                  loading="eager"
                />
              ) : (
                <div className="arch-frame flex h-full w-full flex-col items-center justify-center border border-[#c7ab7a]/35 bg-[#fdf8f5] px-2 text-center">
                  <Sparkles className="h-4 w-4 text-[#b99962]/75 sm:h-5 sm:w-5" aria-hidden="true" />
                  <span className="font-display mt-2 text-3xl font-semibold text-[#7c3d4c] sm:text-5xl">
                    {weddingConfig.couple.groom.firstName[language].charAt(0)}
                  </span>
                  <span className="mt-1 hidden text-[10px] uppercase tracking-[0.2em] text-[#8e6f3b] sm:block">
                    {weddingConfig.couple.groom.surname[language]}
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mt-2.5 text-[11px] font-medium text-[#6b5954] sm:text-xs">
              {leftFrame.caption[language]}
            </figcaption>
          </figure>

          {/* Center Taller Arch */}
          <figure className="flex flex-col items-center">
            <div className="arch-frame relative aspect-[3/4.3] w-full overflow-hidden border border-[#b99962]/70 bg-gradient-to-b from-[#fffdfb] via-[#fcf2ef] to-[#f6e3e1] p-1.5 shadow-[0_24px_50px_-22px_rgba(114,54,69,0.34)] sm:p-2.5">
              {centerFrame.src ? (
                <img
                  src={centerFrame.src}
                  alt={centerFrame.alt[language]}
                  className="arch-frame h-full w-full object-cover"
                  loading="eager"
                />
              ) : (
                <div className="arch-frame flex h-full w-full flex-col items-center justify-center border border-[#c7ab7a]/45 bg-[#fffdfb]/85 px-2 text-center">
                  <Heart className="h-4 w-4 text-[#b86c7a] sm:h-5 sm:w-5" aria-hidden="true" />
                  <span className="font-display mt-2 text-3xl font-semibold leading-none text-[#7c3d4c] sm:text-5xl">
                    {dayNum}
                  </span>
                  <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8e6f3b] sm:text-xs">
                    {monthName}
                  </span>
                  <span className="font-display mt-0.5 text-sm font-semibold text-[#5f4e4a] sm:text-lg">
                    {yearNum}
                  </span>
                  <span className="mt-2 hidden h-px w-8 bg-[#d4bc91] sm:block" aria-hidden="true" />
                  <span className="mt-2 hidden text-[10px] uppercase tracking-[0.2em] text-[#7f6d68] sm:block">
                    {weddingConfig.brand.city[language]}
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mt-2.5 text-[11px] font-semibold text-[#7c3d4c] sm:text-xs">
              {centerFrame.caption[language]}
            </figcaption>
          </figure>

          {/* Right Arch */}
          <figure className="flex flex-col items-center">
            <div className="arch-frame relative aspect-[3/4] w-full overflow-hidden border border-[#c7ab7a]/55 bg-gradient-to-b from-[#fffdfb] to-[#f9ecea] p-1.5 shadow-[0_18px_40px_-24px_rgba(114,54,69,0.28)] sm:p-2">
              {rightFrame.src ? (
                <img
                  src={rightFrame.src}
                  alt={rightFrame.alt[language]}
                  className="arch-frame h-full w-full object-cover"
                  loading="eager"
                />
              ) : (
                <div className="arch-frame flex h-full w-full flex-col items-center justify-center border border-[#c7ab7a]/35 bg-[#fdf8f5] px-2 text-center">
                  <Sparkles className="h-4 w-4 text-[#b99962]/75 sm:h-5 sm:w-5" aria-hidden="true" />
                  <span className="font-display mt-2 text-3xl font-semibold text-[#7c3d4c] sm:text-5xl">
                    {weddingConfig.couple.bride.firstName[language].charAt(0)}
                  </span>
                  <span className="mt-1 hidden text-[10px] uppercase tracking-[0.2em] text-[#8e6f3b] sm:block">
                    {weddingConfig.couple.bride.surname[language]}
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mt-2.5 text-[11px] font-medium text-[#6b5954] sm:text-xs">
              {rightFrame.caption[language]}
            </figcaption>
          </figure>
        </div>

        {/* Date & location pill */}
        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-[#c7ab7a]/50 bg-[#fffdfb]/90 px-5 py-2 text-xs font-medium text-[#5f4e4a] shadow-sm sm:text-sm">
          <span className="text-[#7c3d4c]">{fullDate}</span>
          <span className="h-1 w-1 rounded-full bg-[#b99962]" aria-hidden="true" />
          <span>
            {weddingConfig.brand.city[language]}, {weddingConfig.brand.state[language]}
          </span>
        </div>

        <p className="font-display mt-5 max-w-xl text-base italic leading-relaxed text-[#6b5954] sm:text-lg">
          {t.hero.tagline}
        </p>

        {/* Scroll down prompt */}
        <button
          type="button"
          onClick={scrollToSaveTheDate}
          className="mt-8 inline-flex flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#8e6f3b] transition-colors hover:text-[#7c3d4c]"
        >
          <span>{t.hero.scrollDown}</span>
          <span className="animate-float-soft flex h-9 w-9 items-center justify-center rounded-full border border-[#c7ab7a]/55 bg-[#fffdfb]/90 text-[#8c4656] shadow-sm">
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </div>
    </section>
  );
}
