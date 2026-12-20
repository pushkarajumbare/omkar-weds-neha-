import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { weddingData } from "../data/weddingData";
import {
  CornerFlourish,
  DiamondDivider,
  HangingPearlTassels,
  LotusCrest,
  SubtleMandalaRing,
} from "./RoyalSvgMotifs";

interface RoyalWelcomeCoverProps {
  visible: boolean;
  onOpen: () => void;
}

/**
 * Screen 0 — The ONE screen with the full Brightened Royal Rajasthani Heritage Palace look:
 * luminous active-palette gradient, ornate gold corners, swaying HangingPearlTassels,
 * scalloped ivory-pearl Jharokha arch card, floating LotusCrest, and shimmer TAP TO OPEN button.
 */
export function RoyalWelcomeCover({ visible, onOpen }: RoyalWelcomeCoverProps) {
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="royal-welcome-cover"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Welcome Screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="royal-outer-canvas fixed inset-0 z-50 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))]"
        >
          {/* Faint rotating mandala behind the Jharokha arch */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <SubtleMandalaRing className="h-[520px] w-[520px] opacity-25 sm:h-[680px] sm:w-[680px]" />
          </div>

          {/* Delicate outer champagne-gold filigree corner frame */}
          <div className="pointer-events-none absolute inset-3 sm:inset-5">
            <div className="h-full w-full rounded-2xl border border-[#F4DCA0]/45" />
            <CornerFlourish className="absolute -left-1 -top-1 h-10 w-10 sm:h-12 sm:w-12" />
            <CornerFlourish className="absolute -right-1 -top-1 h-10 w-10 -scale-x-100 sm:h-12 sm:w-12" />
            <CornerFlourish className="absolute -bottom-1 -left-1 h-10 w-10 -scale-y-100 sm:h-12 sm:w-12" />
            <CornerFlourish className="absolute -bottom-1 -right-1 h-10 w-10 -scale-x-100 -scale-y-100 sm:h-12 sm:w-12" />
          </div>

          {/* Swaying pearl tassels draped along the top edge (Cover ONLY) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 overflow-hidden">
            <HangingPearlTassels className="mx-auto h-20 w-full max-w-3xl opacity-90 sm:h-24" />
          </div>

          {/* Scalloped warm ivory-pearl Jharokha Arch Card */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex w-full max-w-[390px] flex-col items-center sm:max-w-[430px]"
          >
            {/* Outer gold backing halo matching the arch silhouette */}
            <div
              className="jharokha-arch-frame w-full p-[3px] shadow-[0_26px_64px_rgba(72,18,28,0.34)]"
              style={{
                background:
                  "linear-gradient(180deg, #F6E2AE 0%, #DFBA6B 48%, #B48B3E 100%)",
              }}
            >
              <div
                className="jharokha-arch-frame flex w-full flex-col items-center px-6 pb-10 pt-16 text-center sm:px-9 sm:pb-11 sm:pt-20"
                style={{
                  background:
                    "linear-gradient(180deg, #FFFDF7 0%, #FAF2E4 62%, #F3E5CE 100%)",
                }}
              >
                <LotusCrest className="animate-lotus-float h-12 w-16 sm:h-14 sm:w-[4.5rem]" />

                <p
                  className="mt-2 font-cinzel text-[10px] font-semibold tracking-[0.28em] sm:text-[11px]"
                  style={{ color: "var(--gold-ink)" }}
                >
                  {weddingData.event.eyebrow}
                </p>

                <DiamondDivider className="my-3 h-4 w-44" />

                <div className="mt-1">
                  <p
                    className="font-cinzel text-[11px] font-medium tracking-[0.2em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {weddingData.couple.groomPrefix}
                  </p>
                  <h1
                    className="font-royal-display mt-0.5 text-4xl font-bold leading-tight sm:text-[2.75rem]"
                    style={{ color: "var(--text-accent-rose)" }}
                  >
                    {weddingData.couple.groomFirstName}
                  </h1>
                  <p
                    className="my-0.5 font-royal-script text-3xl sm:text-4xl"
                    style={{ color: "var(--gold-deep)" }}
                  >
                    {weddingData.couple.connectorWord}
                  </p>
                  <p
                    className="font-cinzel text-[11px] font-medium tracking-[0.2em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {weddingData.couple.bridePrefix}
                  </p>
                  <p
                    className="font-royal-display mt-0.5 text-4xl font-bold leading-tight sm:text-[2.75rem]"
                    style={{ color: "var(--text-accent-rose)" }}
                  >
                    {weddingData.couple.brideFirstName}
                  </p>
                </div>

                {/* Date & Time Pill */}
                <div
                  className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full border px-4 py-1.5 font-royal-body text-xs font-medium sm:text-[13px]"
                  style={{
                    borderColor: "var(--gold-mid)",
                    backgroundColor: "rgba(255, 253, 247, 0.85)",
                    color: "var(--text-body)",
                  }}
                >
                  <span>{weddingData.event.displayDate}</span>
                  <span style={{ color: "var(--gold-deep)" }}>•</span>
                  <span>{weddingData.event.displayTime}</span>
                </div>

                <button
                  type="button"
                  onClick={onOpen}
                  className="royal-cta-btn mt-7 inline-flex items-center gap-2 px-8 py-3 text-xs sm:text-sm"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>TAP TO OPEN</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
