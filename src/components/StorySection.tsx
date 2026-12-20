import { useState } from 'react';
import { weddingConfig, type StoryMilestone } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

function StoryPhoto({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;

  return (
    <figure className="overflow-hidden rounded-2xl border border-[#c7ab7a]/40 bg-[#fffdfb] p-1.5 shadow-sm">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="aspect-[4/3] w-full rounded-xl object-cover"
      />
      {caption && (
        <figcaption className="px-2 py-2 text-center font-display text-sm italic text-[#6b5954]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Our Story / Couple Journey timeline.
 * Gracefully stays hidden while weddingConfig.story is empty so no relationship
 * history is ever fabricated.
 */
export function StorySection() {
  const { language, t } = useLanguage();
  const milestones: StoryMilestone[] = weddingConfig.story;

  if (!milestones.length) {
    return null;
  }

  return (
    <section
      id="story"
      className="relative scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.story.eyebrow}
            heading={t.story.heading}
            subtitle={t.story.subtitle}
          />
        </Reveal>

        <div className="relative mt-14">
          {/* Vertical center line (desktop) / left line (mobile) */}
          <div
            className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-transparent via-[#c7ab7a]/70 to-transparent md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-10 md:space-y-12">
            {milestones.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const numLabel = String(idx + 1).padStart(2, '0');

              return (
                <Reveal key={item.id} delayMs={Math.min(idx * 80, 240)}>
                  <div className="relative grid grid-cols-1 gap-4 pl-14 md:grid-cols-2 md:gap-10 md:pl-0">
                    {/* Chapter node */}
                    <div
                      className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-[#c7ab7a] bg-[#fffdfb] font-display text-sm font-semibold text-[#7c3d4c] shadow-sm md:left-1/2 md:-translate-x-1/2"
                      aria-hidden="true"
                    >
                      {numLabel}
                    </div>

                    <div
                      className={`${
                        isEven ? 'md:pr-8 md:text-right' : 'md:col-start-2 md:pl-8 md:text-left'
                      }`}
                    >
                      <div className="soft-panel rounded-2xl p-6">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8e6f3b]">
                          {item.dateLabel[language] || `${t.story.chapterLabel} ${numLabel}`}
                        </p>
                        <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#7c3d4c]">
                          {item.title[language]}
                        </h3>
                        {item.description[language] && (
                          <p className="mt-2.5 text-sm leading-relaxed text-[#5f4e4a]">
                            {item.description[language]}
                          </p>
                        )}
                        {item.photos.length > 0 && (
                          <div
                            className={`mt-4 grid gap-3 ${
                              item.photos.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                            }`}
                          >
                            {item.photos.map((photo, pIdx) => (
                              <StoryPhoto
                                key={pIdx}
                                src={photo.src}
                                alt={photo.alt[language]}
                                caption={photo.caption?.[language]}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
