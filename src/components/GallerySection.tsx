import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { weddingConfig, type GalleryCategory, type GalleryPhoto } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { CardCornerFiligree, SectionHeader } from './Ornaments';
import { Reveal } from '../hooks/useReveal';

function GalleryTile({
  photo,
  onOpen,
  language,
  openLabel,
}: {
  photo: GalleryPhoto;
  onOpen: () => void;
  language: 'en' | 'mr';
  openLabel: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  const aspectClass =
    photo.orientation === 'portrait'
      ? 'aspect-[3/4]'
      : photo.orientation === 'square'
        ? 'aspect-square'
        : 'aspect-[4/3]';

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${openLabel}: ${photo.title[language]}`}
      className="group relative flex flex-col overflow-hidden rounded-[22px] border border-[#c7ab7a]/45 bg-[#fffdfb] p-2 text-left shadow-[0_14px_34px_-22px_rgba(114,54,69,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b99962]/75"
    >
      <div className={`relative w-full overflow-hidden rounded-[16px] bg-[#f7ecea] ${aspectClass}`}>
        <img
          src={photo.src}
          alt={photo.title[language]}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3c2f2d]/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="px-2 pb-1 pt-2.5">
        <p className="font-display text-lg font-semibold leading-snug text-[#7c3d4c]">
          {photo.title[language]}
        </p>
        {photo.caption[language] && (
          <p className="mt-0.5 line-clamp-1 text-xs text-[#6b5954]">{photo.caption[language]}</p>
        )}
      </div>
    </button>
  );
}

export function GallerySection() {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const photos = weddingConfig.gallery;
  const availableCategories = useMemo(() => {
    const set = new Set<GalleryCategory>();
    for (const p of photos) set.add(p.category);
    return Array.from(set);
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return photos;
    return photos.filter((p) => p.category === activeCategory);
  }, [activeCategory, photos]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentPhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex] ? filteredPhotos[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="section-blush relative scroll-mt-16 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.gallery.eyebrow}
            heading={t.gallery.heading}
            subtitle={t.gallery.subtitle}
          />
        </Reveal>

        {photos.length === 0 ? (
          /* Graceful keepsake album frame when real photographs haven't been added yet */
          <Reveal delayMs={100} className="mt-12">
            <div className="stationery-card mx-auto max-w-4xl rounded-[28px] px-6 py-12 text-center sm:px-10 sm:py-14">
              <CardCornerFiligree />
              <div className="mx-auto grid max-w-2xl grid-cols-3 items-end gap-3 sm:gap-5">
                {[
                  { label: t.gallery.frameLabels[0], aspect: 'aspect-[3/4]' },
                  { label: t.gallery.frameLabels[1], aspect: 'aspect-[3/4.3]' },
                  { label: t.gallery.frameLabels[2], aspect: 'aspect-[3/4]' },
                ].map((frame, i) => (
                  <div
                    key={i}
                    className={`arch-frame flex flex-col items-center justify-center border border-dashed border-[#c7ab7a]/65 bg-gradient-to-b from-[#fffdfb] to-[#f8ecea]/75 px-2 text-center ${frame.aspect}`}
                  >
                    <Camera className="h-5 w-5 text-[#b99962]/75 sm:h-6 sm:w-6" aria-hidden="true" />
                    <span className="mt-2.5 text-[10px] font-medium leading-tight text-[#7f6d68] sm:text-xs">
                      {frame.label}
                    </span>
                  </div>
                ))}
              </div>
              <h3 className="font-display mt-8 text-2xl font-semibold text-[#7c3d4c]">
                {t.gallery.emptyHeadline}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6b5954]">
                {t.gallery.emptyMessage}
              </p>
            </div>
          </Reveal>
        ) : (
          <>
            {/* Category filter pills */}
            {availableCategories.length > 1 && (
              <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  aria-pressed={activeCategory === 'all'}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all ${
                    activeCategory === 'all'
                      ? 'bg-[#8c4656] text-[#fffdfb] shadow-sm'
                      : 'border border-[#c7ab7a]/50 bg-[#fffdfb] text-[#5f4e4a] hover:bg-[#f8ecea]'
                  }`}
                >
                  {t.gallery.allFilter}
                </button>
                {availableCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={activeCategory === cat}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all ${
                      activeCategory === cat
                        ? 'bg-[#8c4656] text-[#fffdfb] shadow-sm'
                        : 'border border-[#c7ab7a]/50 bg-[#fffdfb] text-[#5f4e4a] hover:bg-[#f8ecea]'
                    }`}
                  >
                    {t.gallery.categories[cat]}
                  </button>
                ))}
              </div>
            )}

            {/* Balanced Responsive Grid (no orphaned half-row blanks) */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPhotos.map((photo, index) => (
                <Reveal key={photo.id} delayMs={Math.min(index * 50, 200)} variant="scale">
                  <GalleryTile
                    photo={photo}
                    language={language}
                    openLabel={t.gallery.openPhoto}
                    onOpen={() => setLightboxIndex(index)}
                  />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>

      {/* High-Contrast Accessible Lightbox with Swipe & Thumbnails */}
      {currentPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title[language]}
          className="modal-backdrop fixed inset-0 z-[90] flex flex-col items-center justify-between bg-[#2b201e]/92 p-4 backdrop-blur-md sm:p-6"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 48) {
              if (delta > 0) showPrev();
              else showNext();
            }
          }}
        >
          {/* Top bar with clear high-contrast close button */}
          <div className="flex w-full max-w-5xl items-center justify-between gap-4">
            <p className="text-xs font-medium tracking-[0.16em] text-[#f5ece6] sm:text-sm">
              {t.gallery.photoCounter
                .replace('{current}', String(lightboxIndex + 1).padStart(2, '0'))
                .replace('{total}', String(filteredPhotos.length).padStart(2, '0'))}
              <span className="mx-2 text-[#d4bc91]">·</span>
              <span className="font-display text-base sm:text-lg">
                {currentPhoto.title[language]}
              </span>
            </p>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t.gallery.closeLightbox}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e7d8bc]/70 bg-[#fffdfb] text-[#3c2f2d] shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main image stage */}
          <div className="relative flex w-full max-w-5xl flex-1 items-center justify-center py-4">
            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label={t.gallery.previousPhoto}
                className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#e7d8bc]/65 bg-[#fffdfb]/95 text-[#3c2f2d] shadow-md transition-transform hover:scale-105 sm:left-2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <figure className="modal-content flex max-h-[68vh] flex-col items-center">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.title[language]}
                className="max-h-[62vh] max-w-[88vw] rounded-2xl border border-[#d4bc91]/45 object-contain shadow-2xl"
              />
              {currentPhoto.caption[language] && (
                <figcaption className="mt-3 max-w-xl text-center text-sm text-[#f3e9e4]">
                  {currentPhoto.caption[language]}
                </figcaption>
              )}
            </figure>

            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label={t.gallery.nextPhoto}
                className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#e7d8bc]/65 bg-[#fffdfb]/95 text-[#3c2f2d] shadow-md transition-transform hover:scale-105 sm:right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom thumbnail strip */}
          {filteredPhotos.length > 1 && (
            <div className="no-scrollbar flex w-full max-w-3xl items-center justify-center gap-2 overflow-x-auto pb-1">
              {filteredPhotos.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={thumb.title[language]}
                  className={`h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:h-14 sm:w-14 ${
                    idx === lightboxIndex
                      ? 'border-[#e7d8bc] scale-105 opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
