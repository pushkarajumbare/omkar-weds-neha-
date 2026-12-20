import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { weddingData } from "../data/weddingData";
import { RoyalImage } from "./RoyalImage";
import { DiamondDivider } from "./RoyalSvgMotifs";
import type { LightboxPhoto } from "./RoyalLightbox";

interface RoyalStoryTimelineProps {
  onOpenLightbox: (photo: LightboxPhoto) => void;
}

/**
 * Scroll-drawn vertical timeline for Our Story using Framer Motion useScroll + useSpring.
 */
export function RoyalStoryTimeline({ onOpenLightbox }: RoyalStoryTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 78%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const chapters = weddingData.story.chapters;
  if (!chapters || chapters.length === 0) return null;

  return (
    <section
      id="story"
      className="relative scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <p
            className="font-cinzel text-[11px] font-semibold tracking-[0.26em]"
            style={{ color: "var(--gold-ink)" }}
          >
            {weddingData.story.eyebrow}
          </p>
          <h2
            className="font-royal-heading mt-2 text-4xl font-semibold sm:text-5xl"
            style={{ color: "var(--text-accent-rose)" }}
          >
            {weddingData.story.heading}
          </h2>
          <DiamondDivider className="mx-auto my-4 h-5 w-48" />
          <p
            className="font-royal-heading mx-auto max-w-lg text-lg italic"
            style={{ color: "var(--text-muted)" }}
          >
            {weddingData.story.subtext}
          </p>
        </motion.div>

        <div ref={containerRef} className="relative mt-14">
          {/* Static soft track */}
          <div
            className="absolute bottom-2 left-4 top-2 w-[2px] rounded-full bg-[#DFBA6B]/25 sm:left-1/2 sm:-translate-x-1/2"
            aria-hidden="true"
          />
          {/* Scroll-drawn champagne-gold vertical line */}
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute bottom-2 left-4 top-2 w-[2px] rounded-full bg-gradient-to-b from-[#DFBA6B] via-[#C99B44] to-[#E46F7F] sm:left-1/2 sm:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12 sm:space-y-14">
            {chapters.map((chapter, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={chapter.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className="relative grid grid-cols-1 gap-4 pl-11 sm:grid-cols-2 sm:gap-10 sm:pl-0"
                >
                  {/* Gold dot node */}
                  <span
                    className="absolute left-4 top-5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[#FFFDF7] bg-[#DFBA6B] shadow-[0_0_0_3px_rgba(223,186,107,0.32)] sm:left-1/2"
                    aria-hidden="true"
                  />

                  {/* Photo card */}
                  <div
                    className={`${
                      isLeft ? "sm:order-1 sm:pr-6" : "sm:order-2 sm:pl-6"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox({
                          src: chapter.image,
                          alt: chapter.imageAlt,
                          caption: chapter.title,
                        })
                      }
                      className="royal-ivory-card group block w-full overflow-hidden rounded-2xl p-2 text-left transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="aspect-[4/5] w-full overflow-hidden rounded-xl">
                        <RoyalImage
                          src={chapter.image}
                          alt={chapter.imageAlt}
                          className="group-hover:scale-[1.04]"
                        />
                      </div>
                    </button>
                  </div>

                  {/* Narrative card */}
                  <div
                    className={`flex flex-col justify-center ${
                      isLeft
                        ? "sm:order-2 sm:pl-6 sm:text-left"
                        : "sm:order-1 sm:pr-6 sm:text-right"
                    }`}
                  >
                    <p
                      className="font-cinzel text-[10px] font-semibold tracking-[0.26em]"
                      style={{ color: "var(--gold-ink)" }}
                    >
                      {chapter.label}
                    </p>
                    <h3
                      className="font-royal-heading mt-1.5 text-3xl font-semibold"
                      style={{ color: "var(--text-accent-rose)" }}
                    >
                      {chapter.title}
                    </h3>
                    <p
                      className="mt-2 font-royal-body text-sm leading-relaxed sm:text-[15px]"
                      style={{ color: "var(--text-body)" }}
                    >
                      {chapter.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
