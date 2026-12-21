import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { weddingData } from "../data/weddingData";

interface RoyalNavChromeProps {
  lang: "en" | "mr";
  onChangeLang: (next: "en" | "mr") => void;
  activePalette: string;
  onSelectPalette: (paletteKey: string) => void;
  onReplayWelcome: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  coverVisible: boolean;
}

export function RoyalNavChrome({
  lang,
  onChangeLang,
  activePalette,
  onSelectPalette,
  onReplayWelcome,
  isMusicPlaying,
  onToggleMusic,
  coverVisible,
}: RoyalNavChromeProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isMr = lang === "mr";
  const mrNav = weddingData.mr.nav;

  const navLinks = [
    { id: "hero", label: isMr ? mrNav.links.hero : "Top" },
    { id: "save-the-date", label: isMr ? mrNav.links.saveTheDate : "Save The Date" },
    { id: "invitation", label: isMr ? mrNav.links.invitation : "Invitation" },
    { id: "families", label: isMr ? mrNav.links.families : "Families" },
    { id: "venue", label: isMr ? mrNav.links.venue : "Venue" },
    { id: "gratitude", label: isMr ? mrNav.links.gratitude : "Gratitude" },
  ];

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const scrollTo = (id: string) => {
    setDrawerOpen(false);
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Top-Right Compact Pill: EN | मराठी + WELCOME + Menu */}
      <div className="fixed right-[max(0.65rem,env(safe-area-inset-right))] top-[max(0.7rem,env(safe-area-inset-top))] z-[60] flex items-center gap-0.5 rounded-full border border-[#DFBA6B]/65 bg-[#FFFDF7]/90 p-1 shadow-[0_8px_24px_rgba(120,48,36,0.12)] backdrop-blur-md">
        {/* Compact Segmented Language Toggle */}
        <div
          className="flex items-center rounded-full bg-[#FAF0DD]/75 p-0.5"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => onChangeLang("en")}
            aria-pressed={!isMr}
            className={`rounded-full px-2 py-1 font-royal-ui text-[10px] font-semibold leading-none transition-all sm:px-2.5 sm:text-[11px] ${
              !isMr
                ? "bg-[#91304C] text-[#FFF8EE] shadow-xs"
                : "text-[#6D4C34] hover:text-[#8A2E4B]"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onChangeLang("mr")}
            aria-pressed={isMr}
            className={`rounded-full px-2 py-1 text-[10px] font-semibold leading-none transition-all sm:px-2.5 sm:text-[11px] ${
              isMr
                ? "bg-[#91304C] text-[#FFF8EE] shadow-xs"
                : "text-[#6D4C34] hover:text-[#8A2E4B]"
            }`}
            style={{ fontFamily: '"Noto Sans Devanagari", system-ui, sans-serif' }}
          >
            मराठी
          </button>
        </div>

        {!coverVisible && (
          <>
            <span className="mx-0.5 h-4 w-px bg-[#DFBA6B]/45" aria-hidden="true" />
            <button
              type="button"
              onClick={onReplayWelcome}
              className="rounded-full px-2 py-1.5 font-cinzel text-[9.5px] font-semibold tracking-[0.12em] transition-colors hover:bg-[#FAF0DD] sm:px-2.5 sm:text-[11px]"
              style={{ color: "var(--text-heading)" }}
            >
              {isMr ? mrNav.welcome : "WELCOME"}
            </button>
            <span className="h-4 w-px bg-[#DFBA6B]/45" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={isMr ? mrNav.openMenu : "Open navigation menu"}
              className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-[#FAF0DD]"
              style={{ color: "var(--text-accent-rose)" }}
            >
              <Menu className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {/* Slide-Over Navigation & Palette Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Invitation menu"
          >
            <div
              className="absolute inset-0 bg-[#2C1B18]/35 backdrop-blur-[2px]"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              className="relative flex h-full w-[min(85vw,320px)] flex-col border-l border-[#DFBA6B]/60 bg-[#FFFDF7] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#DFBA6B]/30 pb-4">
                <div>
                  <p
                    className="font-royal-heading text-2xl font-semibold"
                    style={{ color: "var(--text-accent-rose)" }}
                  >
                    {isMr
                      ? `${weddingData.mr.welcome.groomFirstName} आणि ${weddingData.mr.welcome.brideFirstName}`
                      : `${weddingData.couple.groomFirstName} & ${weddingData.couple.brideFirstName}`}
                  </p>
                  <p className="font-royal-body text-xs" style={{ color: "var(--text-muted)" }}>
                    {isMr ? weddingData.mr.welcome.dateLine : weddingData.event.displayDate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={isMr ? mrNav.closeMenu : "Close navigation menu"}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFBA6B]/55 bg-[#FAF2E4] text-[#5C4026]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-5 flex flex-1 flex-col gap-1 overflow-y-auto">
                {navLinks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="rounded-xl px-4 py-2.5 text-left font-cinzel text-xs font-semibold tracking-[0.14em] uppercase transition-colors hover:bg-[#FAF0DD]"
                    style={{ color: "var(--text-body)" }}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* 4 Festive Palette Swatches */}
              {weddingData.theme.showPaletteSwitcher && (
                <div className="mt-4 border-t border-[#DFBA6B]/30 pt-4">
                  <p
                    className="font-cinzel text-[10px] font-semibold tracking-[0.22em] uppercase"
                    style={{ color: "var(--gold-ink)" }}
                  >
                    {isMr ? mrNav.paletteHeading : "Color Palette"}
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {weddingData.theme.availablePalettes.map((pal) => {
                      const active = activePalette === pal.key;
                      return (
                        <button
                          key={pal.key}
                          type="button"
                          onClick={() => onSelectPalette(pal.key)}
                          aria-pressed={active}
                          className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all ${
                            active
                              ? "border-[#B48B3E] bg-[#FAF0DD] shadow-sm"
                              : "border-[#DFBA6B]/35 bg-[#FFFDF7] hover:bg-[#FAF6EE]"
                          }`}
                          style={{ color: "var(--text-body)" }}
                        >
                          <span
                            className="h-4 w-4 shrink-0 rounded-full border border-white shadow-sm"
                            style={{ backgroundColor: pal.swatch }}
                          />
                          <span>{isMr ? pal.labelMr : pal.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Single SMALL Bottom-Right Circular Music On/Off Toggle (w-10 h-10) — UNTOUCHED */}
      {weddingData.theme.enableAmbientMusic && (
        <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40">
          {isMusicPlaying && (
            <span
              className="music-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-[#DFBA6B]"
              aria-hidden="true"
            />
          )}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={
              isMusicPlaying
                ? isMr
                  ? mrNav.musicOff
                  : "Turn music off"
                : isMr
                  ? mrNav.musicOn
                  : "Turn music on"
            }
            title={
              isMusicPlaying
                ? isMr
                  ? mrNav.musicOff
                  : "Turn music off"
                : isMr
                  ? mrNav.musicOn
                  : "Turn music on"
            }
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#DFBA6B]/85 bg-[#FFFDF7]/90 shadow-[0_8px_22px_rgba(120,48,36,0.18)] backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
            style={{ color: isMusicPlaying ? "var(--text-accent-rose)" : "var(--text-muted)" }}
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>
        </div>
      )}
    </>
  );
}
