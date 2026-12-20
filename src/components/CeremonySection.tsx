import { Calendar, CalendarPlus, Clock, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import {
  buildMainWeddingCalendarPayload,
  downloadIcsFile,
  formatDayNumber,
  formatMonthShort,
  formatTime24,
  formatWeekday,
  formatYear,
} from '../lib/dateUtils';
import { CardCornerFiligree, SectionHeader } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

interface CeremonySectionProps {
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

export function CeremonySection({ onNotify }: CeremonySectionProps) {
  const { language, t } = useLanguage();
  const dateISO = weddingConfig.brand.weddingDateISO;
  const dayNum = formatDayNumber(dateISO, language, true);
  const monthName = formatMonthShort(dateISO, language);
  const yearNum = formatYear(dateISO, language);
  const weekday = formatWeekday(dateISO, language);

  const muhurat = weddingConfig.brand.muhurat[language].trim();
  const startTime = formatTime24(weddingConfig.brand.ceremonyStartTime24, language);
  const endTime = formatTime24(weddingConfig.brand.ceremonyEndTime24, language);
  const timingNote = weddingConfig.brand.timingNote[language].trim();
  const timeRange = startTime && endTime ? `${startTime} – ${endTime}` : startTime;

  const handleSaveCalendar = () => {
    const payload = buildMainWeddingCalendarPayload(language, t);
    downloadIcsFile(payload, 'omkar-weds-neha-2027-02-02.ics');
    onNotify(t.saveTheDate.calendarDownloaded, 'success');
  };

  return (
    <section
      id="ceremony"
      className="section-blush relative scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.ceremony.eyebrow}
            heading={t.ceremony.heading}
            subtitle={t.ceremony.subtitle}
          />
        </Reveal>

        <Reveal delayMs={100} className="mt-12">
          <div className="stationery-card rounded-[28px] p-6 sm:p-10">
            <CardCornerFiligree />

            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[220px_1fr] md:gap-10">
              {/* Traditional Decorative Calendar Leaf */}
              <div className="mx-auto w-full max-w-[220px] overflow-hidden rounded-2xl border border-[#c7ab7a]/65 bg-[#fffdfb] text-center shadow-[0_16px_36px_-22px_rgba(114,54,69,0.28)]">
                <div className="bg-gradient-to-r from-[#984f5f] to-[#803e4e] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#fff8f0]">
                  {monthName}
                </div>
                <div className="px-4 py-6">
                  <p className="font-display text-6xl font-semibold leading-none text-[#7c3d4c]">
                    {dayNum}
                  </p>
                  <p className="mt-2 font-display text-xl font-medium text-[#5f4e4a]">{yearNum}</p>
                  <div className="mx-auto my-3 h-px w-12 bg-[#d4bc91]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8e6f3b]">
                    {weekday}
                  </p>
                </div>
              </div>

              {/* Confirmed & Conditional Timing Details */}
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3.5 rounded-2xl border border-[#c7ab7a]/30 bg-[#fffdfb]/85 p-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8ecea] text-[#8c4656]">
                    <Calendar className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8e6f3b]">
                      {t.ceremony.dateTitle}
                    </p>
                    <p className="font-display mt-0.5 text-2xl font-semibold text-[#7c3d4c]">
                      {dayNum} {monthName} {yearNum}
                    </p>
                    <p className="text-sm text-[#6b5954]">
                      {t.ceremony.dayLabel}: {weekday}
                    </p>
                  </div>
                </div>

                {muhurat && (
                  <div className="flex items-start gap-3.5 rounded-2xl border border-[#c7ab7a]/30 bg-[#fffdfb]/85 p-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8ecea] text-[#8c4656]">
                      <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8e6f3b]">
                        {t.ceremony.muhuratTitle}
                      </p>
                      <p className="font-display mt-0.5 text-2xl font-semibold text-[#7c3d4c]">
                        {muhurat}
                      </p>
                    </div>
                  </div>
                )}

                {timeRange && (
                  <div className="flex items-start gap-3.5 rounded-2xl border border-[#c7ab7a]/30 bg-[#fffdfb]/85 p-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8ecea] text-[#8c4656]">
                      <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8e6f3b]">
                        {t.ceremony.timeTitle}
                      </p>
                      <p className="font-display mt-0.5 text-2xl font-semibold text-[#7c3d4c]">
                        {timeRange}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#c7ab7a]/30 bg-[#fffdfb]/85 p-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8ecea] text-[#8c4656]">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8e6f3b]">
                      {t.ceremony.locationTitle}
                    </p>
                    <p className="font-display mt-0.5 text-2xl font-semibold text-[#7c3d4c]">
                      {weddingConfig.brand.city[language]}, {weddingConfig.brand.state[language]}
                    </p>
                  </div>
                </div>

                {timingNote ? (
                  <p className="px-1 text-sm italic text-[#6b5954]">
                    {t.ceremony.noteLabel}: {timingNote}
                  </p>
                ) : (
                  !muhurat &&
                  !timeRange && (
                    <p className="px-1 text-sm italic text-[#6b5954]">
                      {t.ceremony.awaitingScheduleNote}
                    </p>
                  )
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleSaveCalendar}
                    className="btn-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                  >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    <span>{t.ceremony.addToCalendar}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
