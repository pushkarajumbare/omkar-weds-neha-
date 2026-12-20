import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { CalendarPlus, ChevronDown, Download, ExternalLink, Share2, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import {
  buildGoogleCalendarUrl,
  buildMainWeddingCalendarPayload,
  downloadIcsFile,
  formatDayNumber,
  formatMonthShort,
  formatWeekday,
  formatYear,
  shareContent,
} from '../lib/dateUtils';
import { CardCornerFiligree, SectionHeader } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

interface SaveTheDateSectionProps {
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

const BURST_PETALS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  const dist = 100 + (i % 3) * 48;
  return {
    bx: `${Math.round(Math.cos(angle) * dist)}px`,
    by: `${Math.round(Math.sin(angle) * dist)}px`,
    br: `${(i % 2 === 0 ? 1 : -1) * (140 + i * 18)}deg`,
    color: i % 3 === 0 ? '#e3b8be' : i % 3 === 1 ? '#d9c093' : '#f2d9dc',
  };
});

export function SaveTheDateSection({ onNotify }: SaveTheDateSectionProps) {
  const { language, t } = useLanguage();
  const [revealed, setRevealed] = useState(false);
  const [showBurst, setShowBurst] = useState(false);
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const dateISO = weddingConfig.brand.weddingDateISO;
  const dayNum = formatDayNumber(dateISO, language, true);
  const monthName = formatMonthShort(dateISO, language);
  const yearNum = formatYear(dateISO, language);
  const weekday = formatWeekday(dateISO, language);

  // Close calendar menu on outside click
  useEffect(() => {
    if (!calendarMenuOpen) return;
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCalendarMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [calendarMenuOpen]);

  // Paint delicate champagne-gold foil layer on canvas
  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(260, Math.round(rect.width));
    const height = Math.max(220, Math.round(rect.height));

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    // Warm champagne gold to soft blush satin foil
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#e8d8ba');
    grad.addColorStop(0.32, '#d5ba8a');
    grad.addColorStop(0.62, '#e6c9cb');
    grad.addColorStop(1, '#d3b685');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle sheen streaks
    const sheen = ctx.createLinearGradient(0, height, width, 0);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, 'rgba(255,253,248,0.34)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    // Inner dashed gold stationery border
    ctx.strokeStyle = 'rgba(255, 252, 245, 0.72)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(14, 14, width - 28, height - 28);
    ctx.setLineDash([]);

    // Small decorative sparkles
    ctx.fillStyle = 'rgba(255, 253, 248, 0.85)';
    for (const [sx, sy, sr] of [
      [38, 38, 3.5],
      [width - 38, 42, 3],
      [42, height - 42, 3],
      [width - 42, height - 38, 3.5],
    ]) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center prompt typography
    ctx.fillStyle = '#5c3c2e';
    ctx.textAlign = 'center';
    ctx.font =
      language === 'mr'
        ? '600 20px "Noto Serif Devanagari", Georgia, serif'
        : '600 25px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(t.saveTheDate.scratchTitle, width / 2, height / 2 - 6);

    ctx.fillStyle = '#6f5140';
    ctx.font =
      language === 'mr'
        ? '500 12px "Noto Sans Devanagari", system-ui, sans-serif'
        : '500 11.5px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(t.saveTheDate.scratchHint, width / 2, height / 2 + 22);
  }, [language, revealed, t.saveTheDate.scratchHint, t.saveTheDate.scratchTitle]);

  useEffect(() => {
    paintFoil();
    const onResize = () => {
      if (strokeCountRef.current === 0) paintFoil();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [paintFoil]);

  const triggerReveal = useCallback(() => {
    if (revealed) return;
    setRevealed(true);
    setScratchPercent(100);
    setShowBurst(true);
    window.setTimeout(() => setShowBurst(false), 1600);
  }, [revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = canvas.width / Math.max(1, rect.width);
    const x = (clientX - rect.left) * dpr;
    const y = (clientY - rect.top) * dpr;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26 * dpr, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    strokeCountRef.current += 1;
    // Periodically compute cleared ratio for smooth progress feedback
    if (strokeCountRef.current % 6 === 0) {
      const sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const step = 4 * 24;
      let total = 0;
      for (let i = 3; i < sample.length; i += step) {
        total += 1;
        if (sample[i] < 120) cleared += 1;
      }
      const pct = Math.min(100, Math.round((cleared / Math.max(1, total)) * 100));
      setScratchPercent(pct);
      if (pct >= 38) {
        triggerReveal();
      }
    }
  };

  const handleDownloadIcs = () => {
    const payload = buildMainWeddingCalendarPayload(language, t);
    downloadIcsFile(payload, 'omkar-weds-neha-2027-02-02.ics');
    setCalendarMenuOpen(false);
    onNotify(t.saveTheDate.calendarDownloaded, 'success');
  };

  const handleOpenGoogleCalendar = () => {
    const payload = buildMainWeddingCalendarPayload(language, t);
    const url = buildGoogleCalendarUrl(payload);
    window.open(url, '_blank', 'noopener,noreferrer');
    setCalendarMenuOpen(false);
  };

  const handleShare = async () => {
    const result = await shareContent({
      title: t.share.title,
      text: t.share.bodyTemplate,
    });
    if (result === 'copied') {
      onNotify(t.saveTheDate.linkCopied, 'success');
    } else if (result === 'failed') {
      onNotify(t.saveTheDate.shareFailed, 'info');
    }
  };

  return (
    <section
      id="save-the-date"
      className="section-blush relative scroll-mt-16 overflow-x-clip px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.saveTheDate.eyebrow}
            heading={t.saveTheDate.heading}
            subtitle={revealed ? t.saveTheDate.revealedSubtitle : t.saveTheDate.subtitle}
          />
        </Reveal>

        <Reveal delayMs={120} className="mt-10">
          {/* Interactive Scratch Card Container */}
          <div className="stationery-card relative mx-auto max-w-xl rounded-[24px] p-4 sm:p-5">
            <CardCornerFiligree />

            {/* Subtle petal burst on reveal */}
            {showBurst && (
              <div className="pointer-events-none absolute inset-0 z-30 overflow-visible" aria-hidden="true">
                {BURST_PETALS.map((p, idx) => (
                  <span
                    key={idx}
                    className="burst-petal block h-3 w-3 rounded-full"
                    style={
                      {
                        backgroundColor: p.color,
                        borderRadius: '60% 40% 60% 40%',
                        '--bx': p.bx,
                        '--by': p.by,
                        '--br': p.br,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            )}

            <div className="relative min-h-[270px] overflow-hidden rounded-[18px] bg-[#fffdfb] px-5 py-10 text-center sm:min-h-[300px] sm:px-8 sm:py-12">
              {/* Revealed Save The Date Details */}
              <div className="flex flex-col items-center justify-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8e6f3b]">
                  {language === 'mr' ? 'ओंकार आणि नेहा' : weddingConfig.brand.mainHeading.en}
                </p>

                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#d4bc91]/60 bg-[#fcf4f2] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8c4656]">
                  <Sparkles className="h-3 w-3 text-[#b99962]" aria-hidden="true" />
                  {t.saveTheDate.badge}
                </span>

                <div className="mt-5 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 text-[#7c3d4c]">
                  <span className="font-display text-5xl font-semibold leading-none sm:text-6xl">
                    {dayNum}
                  </span>
                  <span className="font-display text-3xl font-semibold uppercase tracking-wide sm:text-4xl">
                    {monthName}
                  </span>
                  <span className="font-display text-3xl font-semibold sm:text-4xl">
                    {yearNum}
                  </span>
                </div>

                <p className="mt-2 text-sm font-medium text-[#6b5954]">{weekday}</p>

                <div className="my-4 h-px w-20 bg-gradient-to-r from-transparent via-[#c7ab7a] to-transparent" />

                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#5f4e4a] sm:text-[13px]">
                  {weddingConfig.brand.city[language]}, {weddingConfig.brand.state[language]}
                </p>
              </div>

              {/* Scratch-off foil canvas overlay */}
              {!revealed && (
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 z-20 h-full w-full cursor-pointer touch-none rounded-[18px]"
                  onPointerDown={(e) => {
                    drawingRef.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    scratchAt(e.clientX, e.clientY);
                  }}
                  onPointerMove={(e) => {
                    if (!drawingRef.current) return;
                    scratchAt(e.clientX, e.clientY);
                  }}
                  onPointerUp={() => {
                    drawingRef.current = false;
                  }}
                  onPointerCancel={() => {
                    drawingRef.current = false;
                  }}
                  aria-label={t.saveTheDate.scratchTitle}
                />
              )}
            </div>

            {/* Subtle progress bar + accessible Reveal button when unrevealed */}
            {!revealed && (
              <div className="mt-4 flex flex-col items-center gap-3 px-2 pb-1">
                <div className="h-1.5 w-full max-w-[220px] overflow-hidden rounded-full bg-[#efe4de]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#d4bc91] to-[#b86c7a] transition-[width] duration-200"
                    style={{ width: `${Math.min(100, scratchPercent * 2.5)}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={triggerReveal}
                  className="btn-outline inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-medium tracking-wide"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#b99962]" aria-hidden="true" />
                  <span>{t.saveTheDate.revealButton}</span>
                </button>
              </div>
            )}
          </div>

          {/* Action buttons: Add to Calendar & Share Invitation (always accessible!) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {/* Add to Calendar Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setCalendarMenuOpen((o) => !o)}
                aria-expanded={calendarMenuOpen}
                aria-haspopup="menu"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
              >
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                <span>{t.saveTheDate.addToCalendar}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${calendarMenuOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {calendarMenuOpen && (
                <div
                  role="menu"
                  className="modal-content absolute left-1/2 z-30 mt-2 w-72 -translate-x-1/2 overflow-hidden rounded-2xl border border-[#c7ab7a]/45 bg-[#fffdfb] p-1.5 shadow-[0_18px_40px_-14px_rgba(92,54,64,0.28)]"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleOpenGoogleCalendar}
                    className="flex w-full items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#4a3b38] transition-colors hover:bg-[#f8ecea] hover:text-[#7c3d4c]"
                  >
                    <ExternalLink className="h-4 w-4 shrink-0 text-[#b99962]" aria-hidden="true" />
                    <span>{t.saveTheDate.googleCalendar}</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleDownloadIcs}
                    className="flex w-full items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#4a3b38] transition-colors hover:bg-[#f8ecea] hover:text-[#7c3d4c]"
                  >
                    <Download className="h-4 w-4 shrink-0 text-[#b99962]" aria-hidden="true" />
                    <span>{t.saveTheDate.downloadIcs}</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="btn-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.saveTheDate.shareInvitation}</span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
