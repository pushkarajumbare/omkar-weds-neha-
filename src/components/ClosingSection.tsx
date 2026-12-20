import { ArrowUp, RotateCcw, Share2 } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { formatWeddingDate, shareContent } from '../lib/dateUtils';
import { FloralCorner, FloralSpray, GoldDivider, LotusEmblem, MandalaWatermark } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

interface ClosingSectionProps {
  onReplayWelcome: () => void;
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

export function ClosingSection({ onReplayWelcome, onNotify }: ClosingSectionProps) {
  const { language, t } = useLanguage();
  const dateText = formatWeddingDate(weddingConfig.brand.weddingDateISO, language);
  const polaroids = weddingConfig.optionalPolaroids;

  const handleShare = async () => {
    const res = await shareContent({
      title: t.share.title,
      text: t.share.bodyTemplate,
    });
    if (res === 'copied') onNotify(t.saveTheDate.linkCopied, 'success');
    else if (res === 'failed') onNotify(t.saveTheDate.shareFailed, 'info');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="section-blush relative overflow-hidden px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-24">
      <MandalaWatermark className="mandala-spin absolute left-1/2 top-1/2 -z-10 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 opacity-40 sm:h-[620px] sm:w-[620px]" />

      <FloralCorner
        position="bottom-left"
        className="absolute -bottom-3 -left-3 -z-[1] h-28 w-28 opacity-75 sm:h-40 sm:w-40"
      />
      <FloralCorner
        position="bottom-right"
        className="absolute -bottom-3 -right-3 -z-[1] h-28 w-28 opacity-75 sm:h-40 sm:w-40"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Optional tilted polaroid keepsakes when configured */}
        {polaroids.length > 0 && (
          <Reveal className="mb-14 flex flex-wrap items-center justify-center gap-6">
            {polaroids.slice(0, 2).map((p, i) => (
              <figure
                key={i}
                className={`w-52 rounded-md border border-[#e7d8bc] bg-[#fffdfb] p-2.5 pb-6 shadow-[0_16px_34px_-18px_rgba(92,54,64,0.28)] transition-transform duration-300 hover:rotate-0 ${
                  i === 0 ? '-rotate-3' : 'rotate-3'
                }`}
              >
                <img
                  src={p.src}
                  alt={p.alt[language]}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                />
                <figcaption className="font-display mt-2.5 text-sm italic text-[#6b5954]">
                  {p.caption[language]}
                </figcaption>
              </figure>
            ))}
          </Reveal>
        )}

        <Reveal>
          <LotusEmblem className="mx-auto h-14 w-20" />

          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#8e6f3b]">
            {t.closing.eyebrow}
          </p>

          <h2 className="font-script mt-3 text-5xl text-[#7c3d4c] sm:text-6xl">
            {weddingConfig.closing.heading[language]}
          </h2>

          <GoldDivider className="my-5" />

          <p className="font-display mx-auto max-w-xl text-base italic leading-relaxed text-[#5f4e4a] sm:text-lg">
            {weddingConfig.closing.message[language]}
          </p>

          <div className="mt-8">
            <p className="font-display text-3xl font-semibold tracking-wide text-[#7c3d4c] sm:text-4xl">
              {language === 'mr' ? 'ओंकार आणि नेहा' : 'Omkar Weds Neha'}
            </p>
            <p className="mt-2 inline-flex flex-wrap items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6b5954] sm:text-sm">
              <span>{dateText}</span>
              <span className="h-1 w-1 rounded-full bg-[#b99962]" aria-hidden="true" />
              <span>
                {weddingConfig.brand.city[language]}, {weddingConfig.brand.state[language]}
              </span>
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onReplayWelcome}
              className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.closing.replayWelcome}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="btn-outline inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.closing.shareButton}</span>
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="btn-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              <span>{t.closing.backToTop}</span>
            </button>
          </div>

          <div className="mt-10 flex justify-center">
            <FloralSpray className="h-10 w-52 opacity-80" />
          </div>

          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8e6f3b]">
            {t.closing.footerNote}
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
