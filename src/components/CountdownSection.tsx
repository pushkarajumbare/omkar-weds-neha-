import { useEffect, useState } from 'react';
import { Clock, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatDigit, getCountdownState, type CountdownState } from '../lib/dateUtils';
import { FloralSpray, SectionHeader } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

function TimeUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="soft-panel flex flex-col items-center justify-center rounded-2xl px-3 py-5 sm:px-5 sm:py-6">
      <div className="relative h-12 overflow-hidden sm:h-14">
        <span
          key={value}
          className="digit-animate font-display block text-4xl font-semibold tabular-nums leading-[3rem] text-[#7c3d4c] sm:text-5xl sm:leading-[3.5rem]"
        >
          {value}
        </span>
      </div>
      <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8e6f3b] sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export function CountdownSection() {
  const { language, t } = useLanguage();
  const [countdown, setCountdown] = useState<CountdownState>(() => getCountdownState());

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdownState());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="countdown"
      className="relative px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <SectionHeader
            eyebrow={t.countdown.eyebrow}
            heading={
              countdown.status === 'today'
                ? t.countdown.todayTitle
                : countdown.status === 'passed'
                  ? t.countdown.passedTitle
                  : t.countdown.heading
            }
            subtitle={
              countdown.status === 'today'
                ? t.countdown.todayMessage
                : countdown.status === 'passed'
                  ? t.countdown.passedMessage
                  : t.countdown.subtitle
            }
          />
        </Reveal>

        <Reveal delayMs={120} className="mt-10">
          {countdown.status === 'upcoming' ? (
            <>
              <div
                className="mx-auto grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
                role="timer"
                aria-live="off"
                aria-label={`${countdown.days} ${t.countdown.days}, ${countdown.hours} ${t.countdown.hours}, ${countdown.minutes} ${t.countdown.minutes}, ${countdown.seconds} ${t.countdown.seconds}`}
              >
                <TimeUnit value={formatDigit(countdown.days, language)} label={t.countdown.days} />
                <TimeUnit value={formatDigit(countdown.hours, language)} label={t.countdown.hours} />
                <TimeUnit
                  value={formatDigit(countdown.minutes, language)}
                  label={t.countdown.minutes}
                />
                <TimeUnit
                  value={formatDigit(countdown.seconds, language)}
                  label={t.countdown.seconds}
                />
              </div>
              <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#7f6d68]">
                <Clock className="h-3.5 w-3.5 text-[#b99962]" aria-hidden="true" />
                <span>{t.countdown.timezoneNote}</span>
              </p>
            </>
          ) : countdown.status === 'today' ? (
            <div className="stationery-card mx-auto max-w-md rounded-[22px] px-8 py-10">
              <Heart className="mx-auto h-9 w-9 text-[#b86c7a]" aria-hidden="true" />
              <p className="font-display mt-3 text-2xl font-semibold text-[#7c3d4c]">
                {t.countdown.todayTitle}
              </p>
            </div>
          ) : (
            <div className="stationery-card mx-auto max-w-md rounded-[22px] px-8 py-10">
              <Heart className="mx-auto h-8 w-8 text-[#b86c7a]" aria-hidden="true" />
              <p className="font-display mt-2 text-5xl font-semibold text-[#7c3d4c]">
                {formatDigit(countdown.days, language)}
              </p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#8e6f3b]">
                {t.countdown.daysSinceLabel}
              </p>
            </div>
          )}
        </Reveal>

        <Reveal delayMs={180} className="mt-14 flex justify-center">
          <FloralSpray className="h-12 w-60 opacity-85" />
        </Reveal>
      </div>
    </section>
  );
}
