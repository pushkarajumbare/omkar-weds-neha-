import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { weddingConfig, type PersonProfile } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { CardCornerFiligree, SectionHeader } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

function CoupleCard({
  profile,
  roleLabel,
  delayMs,
}: {
  profile: PersonProfile;
  roleLabel: string;
  delayMs: number;
}) {
  const { language } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const hasPhoto = Boolean(profile.photo.trim()) && !imgError;
  const fullName = `${profile.firstName[language]} ${profile.surname[language]}`;
  const description = profile.description[language].trim();
  const familyLine = profile.familyLine[language].trim();

  return (
    <Reveal delayMs={delayMs} variant="scale">
      <article className="stationery-card flex h-full flex-col items-center rounded-[26px] p-6 text-center transition-transform duration-300 hover:-translate-y-1 sm:p-8">
        <CardCornerFiligree />

        {/* Graceful Arched Portrait Frame */}
        <div className="arch-frame relative aspect-[4/5] w-full max-w-[260px] overflow-hidden border border-[#c7ab7a]/60 bg-gradient-to-b from-[#fffdfb] to-[#f8ebe9] p-2 shadow-[0_18px_38px_-22px_rgba(114,54,69,0.24)]">
          {hasPhoto ? (
            <img
              src={profile.photo}
              alt={profile.photoAlt[language] || fullName}
              loading="lazy"
              onError={() => setImgError(true)}
              className="arch-frame h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          ) : (
            <div className="arch-frame flex h-full w-full flex-col items-center justify-center border border-[#c7ab7a]/35 bg-[#fdf8f5] px-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#c7ab7a]/55 bg-[#f8ecea]/80 shadow-inner">
                <span className="font-display text-4xl font-semibold text-[#7c3d4c]">
                  {profile.firstName[language].charAt(0)}
                </span>
              </div>
              <Sparkles className="mt-4 h-4 w-4 text-[#b99962]/80" aria-hidden="true" />
              <p className="font-display mt-2 text-sm italic text-[#7f6d68]">
                {profile.surname[language]}
              </p>
            </div>
          )}
        </div>

        {/* Role & Confirmed Name */}
        <span className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#d4bc91]/60 bg-[#fcf4f2] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8c4656]">
          {roleLabel}
        </span>

        <h3 className="font-display mt-3 text-3xl font-semibold text-[#7c3d4c] sm:text-[2.1rem]">
          {profile.firstName[language]}
          <span className="mt-0.5 block text-2xl font-medium text-[#5f4e4a]">
            {profile.surname[language]}
          </span>
        </h3>

        {familyLine && (
          <p className="mt-3 text-sm font-medium text-[#8e6f3b]">{familyLine}</p>
        )}

        {description && (
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#6b5954]">{description}</p>
        )}
      </article>
    </Reveal>
  );
}

export function CoupleSection() {
  const { t } = useLanguage();

  return (
    <section
      id="couple"
      className="relative scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.couple.eyebrow}
            heading={t.couple.heading}
            subtitle={t.couple.subtitle}
          />
        </Reveal>

        <div className="relative mt-12 grid grid-cols-1 items-stretch gap-7 md:grid-cols-[1fr_auto_1fr] md:gap-6 lg:gap-8">
          <CoupleCard
            profile={weddingConfig.couple.groom}
            roleLabel={t.couple.groomLabel}
            delayMs={80}
          />

          <div className="hidden items-center justify-center md:flex" aria-hidden="true">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c7ab7a]/55 bg-[#fffdfb] shadow-sm">
              <Heart className="h-5 w-5 fill-[#e3b8be] text-[#8c4656]" />
            </div>
          </div>

          <CoupleCard
            profile={weddingConfig.couple.bride}
            roleLabel={t.couple.brideLabel}
            delayMs={180}
          />
        </div>
      </div>
    </section>
  );
}
