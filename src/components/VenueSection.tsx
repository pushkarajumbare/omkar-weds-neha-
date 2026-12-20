import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { getGoogleMapsDirectionsUrl, getGoogleMapsEmbedSrc } from '../lib/dateUtils';
import { CardCornerFiligree, GoldDivider, SectionHeader } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

export function VenueSection() {
  const { language, t } = useLanguage();
  const { venue } = weddingConfig;

  const hasVenueName = Boolean(venue.name.trim());
  const hasAddress = Boolean(venue.addressLine.trim());
  const directionsUrl = getGoogleMapsDirectionsUrl();
  const embedSrc = getGoogleMapsEmbedSrc();
  const arrivalNote = venue.directionsNote[language].trim();

  const fullAddress = [
    venue.addressLine,
    `${venue.city[language]}, ${venue.state[language]}`,
    venue.postalCode,
    venue.country[language],
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <section
      id="venue"
      className="section-blush relative scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.venue.eyebrow}
            heading={t.venue.heading}
            subtitle={t.venue.subtitle}
          />
        </Reveal>

        <Reveal delayMs={110} className="mt-12">
          <div className="stationery-card rounded-[28px] p-7 text-center sm:p-11">
            <CardCornerFiligree />

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c7ab7a]/55 bg-[#f8ecea] text-[#8c4656] shadow-inner">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>

            {hasVenueName ? (
              <>
                <h3 className="font-display mt-5 text-3xl font-semibold text-[#7c3d4c] sm:text-4xl">
                  {venue.name}
                </h3>
                <GoldDivider className="my-4" />
                <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#5f4e4a] sm:text-base">
                  {hasAddress ? (
                    <>
                      <span className="sr-only">{t.venue.addressLabel}: </span>
                      {fullAddress}
                    </>
                  ) : (
                    t.venue.cityHeading
                  )}
                </p>

                {arrivalNote && (
                  <p className="mx-auto mt-3 max-w-lg text-xs italic text-[#7f6d68] sm:text-sm">
                    {t.venue.arrivalNoteLabel}: {arrivalNote}
                  </p>
                )}

                {embedSrc && (
                  <div className="mt-8 overflow-hidden rounded-2xl border border-[#c7ab7a]/45 bg-[#fdf8f5] shadow-sm">
                    <iframe
                      src={embedSrc}
                      title={t.venue.mapTitle}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-64 w-full border-0 sm:h-80"
                    />
                  </div>
                )}

                {directionsUrl && (
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium"
                    >
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                      <span>{t.venue.getDirections}</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </>
            ) : (
              /* Confirmed city ONLY — never show a fake hall or arbitrary pin */
              <>
                <h3 className="font-display mt-5 text-3xl font-semibold text-[#7c3d4c] sm:text-4xl">
                  {t.venue.cityHeading}
                </h3>
                <GoldDivider className="my-4" />
                <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#6b5954] sm:text-base">
                  {t.venue.cityOnlyNote}
                </p>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
