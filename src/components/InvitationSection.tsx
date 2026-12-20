import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { formatWeddingDate } from '../lib/dateUtils';
import { CardCornerFiligree, FloralCorner, GoldDivider, LotusEmblem } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

export function InvitationSection() {
  const { language, t } = useLanguage();
  const dateText = formatWeddingDate(weddingConfig.brand.weddingDateISO, language, {
    includeWeekday: true,
  });
  const muhuratText = weddingConfig.brand.muhurat[language];
  const hostedBy = weddingConfig.invitationMessage.hostedBy[language];

  return (
    <section
      id="invitation"
      className="section-blush relative scroll-mt-16 overflow-x-clip px-4 py-20 sm:px-6 sm:py-24"
    >
      <FloralCorner
        position="top-left"
        className="absolute -left-6 top-6 h-24 w-24 opacity-50 sm:left-4 sm:h-36 sm:w-36"
      />
      <FloralCorner
        position="bottom-right"
        className="absolute -right-6 bottom-6 h-24 w-24 opacity-50 sm:right-4 sm:h-36 sm:w-36"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <Reveal>
          <div className="stationery-card rounded-[28px] px-6 py-12 text-center sm:px-12 sm:py-16">
            <CardCornerFiligree />

            <LotusEmblem className="mx-auto h-12 w-16 sm:h-14 sm:w-20" />

            <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#8e6f3b]">
              {weddingConfig.invitationMessage.eyebrow[language]}
            </p>

            <h2 className="font-display mt-2.5 text-3xl font-semibold text-[#7c3d4c] sm:text-4xl md:text-[2.75rem]">
              {weddingConfig.invitationMessage.heading[language]}
            </h2>

            <GoldDivider className="my-5" />

            <div className="mx-auto max-w-xl space-y-4 text-[15px] leading-[1.85] text-[#564643] sm:text-base">
              {weddingConfig.invitationMessage.paragraphs[language].map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Inner Gold-Bordered Couple Pairing Box */}
            <div className="mx-auto mt-9 grid max-w-lg grid-cols-1 items-center gap-4 rounded-2xl border border-[#c7ab7a]/45 bg-[#fdf8f5]/90 px-5 py-6 sm:grid-cols-[1fr_auto_1fr] sm:gap-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8e6f3b]">
                  {t.invitation.groomRole}
                </p>
                <p className="font-display mt-1.5 text-2xl font-semibold text-[#7c3d4c]">
                  {weddingConfig.couple.groom.firstName[language]}{' '}
                  {weddingConfig.couple.groom.surname[language]}
                </p>
              </div>

              <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#d4bc91]/70 bg-[#f8e9e8] text-[#9e5363]">
                <Heart className="h-4 w-4 fill-[#d99aa6] text-[#9e5363]" aria-hidden="true" />
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8e6f3b]">
                  {t.invitation.brideRole}
                </p>
                <p className="font-display mt-1.5 text-2xl font-semibold text-[#7c3d4c]">
                  {weddingConfig.couple.bride.firstName[language]}{' '}
                  {weddingConfig.couple.bride.surname[language]}
                </p>
              </div>
            </div>

            {/* Key Confirmed Details Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#5f4e4a]">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8e6f3b]">
                  {t.invitation.dateLabel}
                </span>
                <span className="font-display mt-0.5 block text-lg font-semibold text-[#7c3d4c]">
                  {dateText}
                </span>
              </div>

              <span className="hidden h-8 w-px bg-[#d4bc91]/60 sm:block" aria-hidden="true" />

              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8e6f3b]">
                  {t.invitation.cityLabel}
                </span>
                <span className="font-display mt-0.5 block text-lg font-semibold text-[#7c3d4c]">
                  {weddingConfig.brand.city[language]}, {weddingConfig.brand.state[language]}
                </span>
              </div>

              {muhuratText && (
                <>
                  <span className="hidden h-8 w-px bg-[#d4bc91]/60 sm:block" aria-hidden="true" />
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8e6f3b]">
                      {t.invitation.muhuratLabel}
                    </span>
                    <span className="font-display mt-0.5 block text-lg font-semibold text-[#7c3d4c]">
                      {muhuratText}
                    </span>
                  </div>
                </>
              )}
            </div>

            {hostedBy && (
              <p className="font-display mt-8 text-base italic text-[#6b5954] sm:text-lg">
                {hostedBy}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
