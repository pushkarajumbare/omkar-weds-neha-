import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxPhoto {
  src: string;
  alt: string;
  caption?: string;
  grayscale?: boolean;
}

interface RoyalLightboxProps {
  photos: LightboxPhoto[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

export function RoyalLightbox({
  photos,
  index,
  onClose,
  onChangeIndex,
}: RoyalLightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const isOpen = index !== null && Boolean(photos[index]);

  useEffect(() => {
    if (!isOpen || index === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onChangeIndex((index - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight") onChangeIndex((index + 1) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, index, photos.length, onClose, onChangeIndex]);

  const current = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {isOpen && current && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption || current.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-between overflow-hidden bg-[#251816]/90 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 48 && photos.length > 1) {
              if (delta > 0) onChangeIndex((index - 1 + photos.length) % photos.length);
              else onChangeIndex((index + 1) % photos.length);
            }
          }}
        >
          {/* Top bar */}
          <div
            className="flex w-full max-w-5xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-cinzel text-xs tracking-[0.18em] text-[#FFF4DC] sm:text-sm">
              {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              {current.caption && (
                <>
                  <span className="mx-2 text-[#DFBA6B]">·</span>
                  <span className="font-royal-heading text-base normal-case tracking-normal sm:text-lg">
                    {current.caption}
                  </span>
                </>
              )}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo viewer"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EED08B] bg-[#FFFDF7] text-[#3C2418] shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative flex w-full max-w-5xl flex-1 items-center justify-center py-4"
            onClick={(e) => e.stopPropagation()}
          >
            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((index - 1 + photos.length) % photos.length)}
                aria-label="Previous photo"
                className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#DFBA6B]/80 bg-[#FFFDF7]/95 text-[#3C2418] shadow-md transition-transform hover:scale-105 sm:left-2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.figure
              key={current.src + index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28 }}
              className="flex max-h-[72vh] flex-col items-center"
            >
              <img
                src={current.src}
                alt={current.alt}
                className={`max-h-[66vh] max-w-[86vw] rounded-2xl border border-[#DFBA6B]/60 object-contain shadow-2xl ${
                  current.grayscale ? "grayscale contrast-[1.06] sepia-[0.14]" : ""
                }`}
              />
              {current.caption && (
                <figcaption className="mt-3 font-royal-script text-2xl text-[#FFF4DC] sm:text-3xl">
                  {current.caption}
                </figcaption>
              )}
            </motion.figure>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((index + 1) % photos.length)}
                aria-label="Next photo"
                className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#DFBA6B]/80 bg-[#FFFDF7]/95 text-[#3C2418] shadow-md transition-transform hover:scale-105 sm:right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Thumbnail strip */}
          {photos.length > 1 && (
            <div
              className="flex w-full max-w-2xl items-center justify-center gap-2 overflow-x-auto pb-1"
              onClick={(e) => e.stopPropagation()}
            >
              {photos.map((p, i) => (
                <button
                  key={p.src + i}
                  type="button"
                  onClick={() => onChangeIndex(i)}
                  aria-label={p.caption || p.alt}
                  className={`h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:h-14 sm:w-14 ${
                    i === index
                      ? "scale-105 border-[#F4DCA0] opacity-100"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={p.src}
                    alt=""
                    className={`h-full w-full object-cover object-top ${
                      p.grayscale ? "grayscale" : ""
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
