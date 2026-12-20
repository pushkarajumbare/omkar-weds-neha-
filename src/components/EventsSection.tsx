import { Calendar, CalendarPlus, Clock, MapPin, Share2, Sparkles } from 'lucide-react';
import { weddingConfig, type WeddingEvent } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import {
  buildEventCalendarPayload,
  downloadIcsFile,
  formatTime24,
  formatWeddingDate,
  shareContent,
} from '../lib/dateUtils';
import { CardCornerFiligree, SectionHeader } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

interface EventsSectionProps {
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

export function EventsSection({ onNotify }: EventsSectionProps) {
  const { language, t } = useLanguage();

  // Only show genuinely confirmed events with a date — never show empty placeholder cards
  const confirmedEvents: WeddingEvent[] = weddingConfig.events.filter(
    (ev) => ev.confirmed && Boolean(ev.date.trim())
  );

  const hasUnconfirmed = weddingConfig.events.some((ev) => !ev.confirmed);

  const handleCalendar = (event: WeddingEvent) => {
    const payload = buildEventCalendarPayload(event, language);
    downloadIcsFile(payload, `${event.id}-${event.date}.ics`);
    onNotify(t.saveTheDate.calendarDownloaded, 'success');
  };

  const handleShareEvent = async (event: WeddingEvent) => {
    const dateStr = formatWeddingDate(event.date, language, { includeWeekday: true });
    const startFmt = formatTime24(event.startTime, language);
    const endFmt = formatTime24(event.endTime, language);
    const timeStr =
      event.displayTime[language] ||
      (startFmt && endFmt ? `${startFmt} – ${endFmt}` : startFmt);
    const venueStr = [event.venueName, event.address, event.city[language]]
      .filter(Boolean)
      .join(', ');

    const body = t.share.eventBodyTemplate
      .replace('{title}', event.title[language])
      .replace('{date}', dateStr)
      .replace('{time}', timeStr ? `\n${t.events.timeLabel}: ${timeStr}` : '')
      .replace('{venue}', venueStr ? `\n${t.events.venueLabel}: ${venueStr}` : '');

    const res = await shareContent({ title: event.title[language], text: body });
    if (res === 'copied') onNotify(t.events.eventShared, 'success');
    else if (res === 'failed') onNotify(t.saveTheDate.shareFailed, 'info');
  };

  if (confirmedEvents.length === 0) return null;

  return (
    <section
      id="events"
      className="relative scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.events.eyebrow}
            heading={t.events.heading}
            subtitle={t.events.subtitle}
          />
        </Reveal>

        <div className="mt-12 space-y-6">
          {confirmedEvents.map((event, idx) => {
            const dateStr = formatWeddingDate(event.date, language, { includeWeekday: true });
            const startFmt = formatTime24(event.startTime, language);
            const endFmt = formatTime24(event.endTime, language);
            const timeLabel =
              event.displayTime[language] ||
              (startFmt && endFmt ? `${startFmt} – ${endFmt}` : startFmt);
            const venueLine = [event.venueName, event.address].filter(Boolean).join(', ');

            return (
              <Reveal key={event.id} delayMs={idx * 90}>
                <article className="stationery-card rounded-[26px] p-6 sm:p-8">
                  <CardCornerFiligree />

                  <div
                    className={`grid gap-6 ${
                      event.photo ? 'md:grid-cols-[200px_1fr] md:items-center' : ''
                    }`}
                  >
                    {event.photo && (
                      <div className="overflow-hidden rounded-2xl border border-[#c7ab7a]/45 bg-[#fdf8f5] p-1">
                        <img
                          src={event.photo}
                          alt={event.title[language]}
                          loading="lazy"
                          className="aspect-[4/3] w-full rounded-xl object-cover"
                        />
                      </div>
                    )}

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4bc91]/60 bg-[#fcf4f2] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8c4656]">
                          <Sparkles className="h-3 w-3 text-[#b99962]" aria-hidden="true" />
                          {t.events.confirmedLabel}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-3xl font-semibold text-[#7c3d4c]">
                        {event.title[language]}
                      </h3>

                      {event.description[language] && (
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5f4e4a]">
                          {event.description[language]}
                        </p>
                      )}

                      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-[#4f413e]">
                        <span className="inline-flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-[#b99962]" aria-hidden="true" />
                          <span>{dateStr}</span>
                        </span>

                        {timeLabel && (
                          <span className="inline-flex items-center gap-2">
                            <Clock className="h-4 w-4 text-[#b99962]" aria-hidden="true" />
                            <span>{timeLabel}</span>
                          </span>
                        )}

                        <span className="inline-flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-[#b99962]" aria-hidden="true" />
                          <span>
                            {venueLine ? `${venueLine}, ${event.city[language]}` : event.city[language]}
                          </span>
                        </span>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => handleCalendar(event)}
                          className="btn-outline inline-flex items-center gap-2 rounded-full px-4.5 py-2 text-xs font-medium sm:text-sm"
                        >
                          <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                          <span>{t.events.addToCalendar}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleShareEvent(event)}
                          className="btn-outline inline-flex items-center gap-2 rounded-full px-4.5 py-2 text-xs font-medium sm:text-sm"
                        >
                          <Share2 className="h-4 w-4" aria-hidden="true" />
                          <span>{t.events.shareEvent}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {hasUnconfirmed && (
          <Reveal delayMs={180}>
            <p className="font-display mt-8 text-center text-base italic text-[#6b5954]">
              {t.events.moreCelebrationsNote}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
