import { useState } from 'react';
import { MapPin, Users } from 'lucide-react';
import { weddingConfig, type FamilyInfo } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { CardCornerFiligree, GoldDivider, SectionHeader } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

function FamilyCard({
  family,
  tag,
  delayMs,
}: {
  family: FamilyInfo;
  tag: string;
  delayMs: number;
}) {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const parents = family.parentsNames[language].trim();
  const residence = family.residence[language].trim();
  const intro = family.introMessage[language].trim();
  const hasPhoto = Boolean(family.photo.trim()) && !imgError;
  const hasMembers = family.members.length > 0;
  const hasDetails = Boolean(parents || residence || intro || hasPhoto || hasMembers);

  return (
    <Reveal delayMs={delayMs}>
      <article className="stationery-card flex h-full flex-col items-center rounded-[26px] px-6 py-9 text-center sm:px-9 sm:py-11">
        <CardCornerFiligree />

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4bc91]/60 bg-[#fcf4f2] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8c4656]">
          <Users className="h-3.5 w-3.5 text-[#b99962]" aria-hidden="true" />
          {tag}
        </span>

        <h3 className="font-display mt-4 text-3xl font-semibold text-[#7c3d4c]">
          {family.title[language]}
        </h3>

        <GoldDivider className="my-4" />

        {hasPhoto && (
          <div className="mb-5 aspect-[4/3] w-full max-w-xs overflow-hidden rounded-2xl border border-[#c7ab7a]/45 bg-[#fdf8f5] p-1.5">
            <img
              src={family.photo}
              alt={family.photoAlt[language] || family.title[language]}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        )}

        {parents && (
          <div className="mt-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8e6f3b]">
              {t.families.parentsLabel}
            </p>
            <p className="font-display mt-1 text-xl font-medium text-[#4a3b38]">{parents}</p>
          </div>
        )}

        {intro && (
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#6b5954]">{intro}</p>
        )}

        {hasMembers && (
          <ul className="mt-5 w-full max-w-xs space-y-2 border-t border-[#c7ab7a]/25 pt-4 text-sm text-[#5f4e4a]">
            {family.members.map((member, idx) => (
              <li key={idx} className="flex items-baseline justify-between gap-3">
                <span className="font-medium text-[#4a3b38]">{member.name[language]}</span>
                <span className="text-xs text-[#8e6f3b]">{member.relation[language]}</span>
              </li>
            ))}
          </ul>
        )}

        {residence && (
          <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#7f6d68]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#b99962]" aria-hidden="true" />
            <span>
              {t.families.residenceLabel}: {residence}
            </span>
          </p>
        )}

        {!hasDetails && (
          <p className="font-display mt-2 max-w-xs text-base italic leading-relaxed text-[#6b5954]">
            {t.families.blessingNote}
          </p>
        )}
      </article>
    </Reveal>
  );
}

export function FamilySection() {
  const { t } = useLanguage();

  return (
    <section
      id="families"
      className="section-blush relative scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.families.eyebrow}
            heading={t.families.heading}
            subtitle={t.families.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          <FamilyCard
            family={weddingConfig.families.groom}
            tag={t.families.groomFamilyTag}
            delayMs={80}
          />
          <FamilyCard
            family={weddingConfig.families.bride}
            tag={t.families.brideFamilyTag}
            delayMs={160}
          />
        </div>
      </div>
    </section>
  );
}
