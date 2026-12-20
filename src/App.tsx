import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  Calendar,
  ChevronDown,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Navigation,
  RotateCcw,
  Users,
} from "lucide-react";
import { weddingData } from "./data/weddingData";
import { useAmbientAudio } from "./hooks/useAmbientAudio";
import PetalCanvas from "./components/PetalCanvas.jsx";
import {
  DiamondDivider,
  LotusCrest,
  SubtleMandalaRing,
} from "./components/RoyalSvgMotifs.jsx";
import { RoyalWelcomeCover } from "./components/RoyalWelcomeCover";
import { RoyalNavChrome } from "./components/RoyalNavChrome";
import { RoyalScratchCard } from "./components/RoyalScratchCard";
import { RoyalStoryTimeline } from "./components/RoyalStoryTimeline";
import { RoyalImage } from "./components/RoyalImage";
import { RoyalLightbox, type LightboxPhoto } from "./components/RoyalLightbox";

export function App() {
  const [coverVisible, setCoverVisible] = useState(true);
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [showFamilyDirectory, setShowFamilyDirectory] = useState(false);
  const [activePalette, setActivePalette] = useState<string>(
    weddingData.theme.activePalette || "jaipur-rose-coral"
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Sync palette attribute onto <html> before paint so gradients & PetalCanvas update instantly
  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-palette", activePalette);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const swatch =
        weddingData.theme.availablePalettes.find((p) => p.key === activePalette)
          ?.swatch || "#D15366";
      metaTheme.setAttribute("content", swatch);
    }
  }, [activePalette]);

  // Persistent root-level background audio controller (real copied reunited.mp3)
  const { audioRef, isPlaying, toggleMusic, unlockAndPlay, handleAudioError } =
    useAmbientAudio({
      src: weddingData.audio.src,
      volume: weddingData.audio.volume,
      enabled: weddingData.theme.enableAmbientMusic,
      fallbackSynthChimes: weddingData.audio.fallbackSynthChimes,
    });

  // Collect all clickable photos into one unified Lightbox gallery
  const lightboxPhotos: LightboxPhoto[] = useMemo(() => {
    const items: LightboxPhoto[] = [
      {
        src: weddingData.gallery.heroLeft.src,
        alt: weddingData.gallery.heroLeft.alt,
        caption: weddingData.gallery.heroLeft.caption,
      },
      {
        src: weddingData.gallery.heroCenter.src,
        alt: weddingData.gallery.heroCenter.alt,
        caption: weddingData.gallery.heroCenter.caption,
      },
      {
        src: weddingData.gallery.heroRight.src,
        alt: weddingData.gallery.heroRight.alt,
        caption: weddingData.gallery.heroRight.caption,
      },
      ...weddingData.story.chapters.map((ch) => ({
        src: ch.image,
        alt: ch.imageAlt,
        caption: ch.title,
      })),
      {
        src: weddingData.gallery.footerPolaroidLeft.src,
        alt: weddingData.gallery.footerPolaroidLeft.alt,
        caption: weddingData.gallery.footerPolaroidLeft.caption,
        grayscale: weddingData.gallery.footerPolaroidLeft.grayscale,
      },
      {
        src: weddingData.gallery.footerPolaroidRight.src,
        alt: weddingData.gallery.footerPolaroidRight.alt,
        caption: weddingData.gallery.footerPolaroidRight.caption,
        grayscale: weddingData.gallery.footerPolaroidRight.grayscale,
      },
    ];
    return items.filter((item) => Boolean(item.src));
  }, []);

  const openLightboxFor = useCallback(
    (photo: LightboxPhoto) => {
      const idx = lightboxPhotos.findIndex(
        (p) =>
          p.src === photo.src &&
          p.caption === photo.caption &&
          Boolean(p.grayscale) === Boolean(photo.grayscale)
      );
      setLightboxIndex(idx >= 0 ? idx : 0);
    },
    [lightboxPhotos]
  );

  const handleOpenInvitation = useCallback(() => {
    setBurstTrigger((n) => n + 1);
    unlockAndPlay();
    setCoverVisible(false);
  }, [unlockAndPlay]);

  const handleReplayWelcome = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCoverVisible(true);
  }, []);

  const handleRevealBurst = useCallback(() => {
    setBurstTrigger((n) => n + 1);
  }, []);

  const enabledSubEvents = weddingData.subEvents.filter((ev) => ev.enabled);
  const fullVenueAddress = [
    weddingData.venue.addressLine1,
    weddingData.venue.addressLine2,
  ]
    .filter(Boolean)
    .join(" ");

  const rsvpHref =
    weddingData.optionalRsvp.enabled && weddingData.optionalRsvp.whatsappNumber
      ? `https://wa.me/${weddingData.optionalRsvp.whatsappNumber.replace(
          /\D/g,
          ""
        )}?text=${encodeURIComponent(weddingData.optionalRsvp.prefillMessage)}`
      : "";

  return (
    <MotionConfig reducedMotion="user">
      <div className="airy-scroll-canvas royal-paper-grain relative min-h-[100dvh] w-full">
        {/* Persistent Root-Level Audio Element (real copied reunited.mp3) */}
        {weddingData.theme.enableAmbientMusic && weddingData.audio.src && (
          <audio
            ref={audioRef}
            src={weddingData.audio.src}
            loop
            preload="auto"
            playsInline
            onError={handleAudioError}
          />
        )}

        {/* 60fps Multi-Color Petals, Butterflies & Champagne Sparkles */}
        <PetalCanvas
          paletteKey={activePalette}
          enablePetals={weddingData.theme.enablePetals}
          enableButterflies={weddingData.theme.enableButterflies}
          enableSparkles={weddingData.theme.enableGoldSparkles}
          density={weddingData.theme.petalDensity}
          burstTrigger={burstTrigger}
        />

        {/* Screen 0 — Full Brightened Royal Palace Welcome Cover Overlay */}
        <RoyalWelcomeCover
          visible={coverVisible}
          onOpen={handleOpenInvitation}
        />

        {/* Persistent Minimal Top-Right Pill + Slide-Over Drawer + Small Music Toggle */}
        <RoyalNavChrome
          activePalette={activePalette}
          onSelectPalette={setActivePalette}
          onReplayWelcome={handleReplayWelcome}
          isMusicPlaying={isPlaying}
          onToggleMusic={toggleMusic}
          coverVisible={coverVisible}
        />

        {/* ================================================================
            SEAMLESS SINGLE-PAGE VERTICAL SCROLL (Sections 1 – 7)
            ================================================================ */}
        <main className="relative z-10 w-full">
          {/* ---------------- SECTION 1: Hero & Three-Arch Showcase ---------------- */}
          <section
            id="hero"
            className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-20 sm:px-6 sm:pt-24"
          >
            {/* Soft rotating mandala watermark */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
              <SubtleMandalaRing className="h-[460px] w-[460px] opacity-[0.14] sm:h-[680px] sm:w-[680px]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center"
            >
              <LotusCrest className="animate-lotus-float h-12 w-16 sm:h-14 sm:w-[4.5rem]" />

              <p
                className="mt-2 font-cinzel text-[11px] font-semibold tracking-[0.28em]"
                style={{ color: "var(--gold-ink)" }}
              >
                {weddingData.event.eyebrow}
              </p>

              <DiamondDivider className="my-3 h-5 w-48" />

              <h1 className="font-royal-display mt-1 text-4xl font-bold leading-tight sm:text-6xl">
                <span style={{ color: "var(--text-accent-rose)" }}>
                  {weddingData.couple.groomFirstName.toUpperCase()}
                </span>{" "}
                <span
                  className="font-royal-script text-4xl font-normal lowercase sm:text-6xl"
                  style={{ color: "var(--gold-deep)" }}
                >
                  {weddingData.couple.connectorWord}
                </span>{" "}
                <span style={{ color: "var(--text-accent-rose)" }}>
                  {weddingData.couple.brideFirstName.toUpperCase()}
                </span>
              </h1>

              <p
                className="mt-2.5 font-royal-heading text-lg font-medium tracking-wide sm:text-xl"
                style={{ color: "var(--text-body)" }}
              >
                {weddingData.couple.groomFullName}
                <span className="mx-2" style={{ color: "var(--gold-deep)" }}>
                  &amp;
                </span>
                {weddingData.couple.brideFullName}
              </p>

              {/* Three Side-by-Side Gold-Trimmed Photo Arches */}
              <div className="mt-9 grid w-full max-w-2xl grid-cols-3 items-end gap-2.5 sm:gap-5">
                {/* Left Arch */}
                <figure className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() =>
                      openLightboxFor({
                        src: weddingData.gallery.heroLeft.src,
                        alt: weddingData.gallery.heroLeft.alt,
                        caption: weddingData.gallery.heroLeft.caption,
                      })
                    }
                    className="royal-photo-arch group block aspect-[3/4] w-full bg-[#FAF2E4] p-0 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <RoyalImage
                      src={weddingData.gallery.heroLeft.src}
                      alt={weddingData.gallery.heroLeft.alt}
                      loading="eager"
                      className="group-hover:scale-[1.04]"
                    />
                  </button>
                  <figcaption
                    className="mt-2 font-royal-script text-base sm:text-xl"
                    style={{ color: "var(--text-heading)" }}
                  >
                    {weddingData.gallery.heroLeft.caption}
                  </figcaption>
                </figure>

                {/* Center Elevated Arch */}
                <figure className="flex flex-col items-center -translate-y-2 sm:-translate-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      openLightboxFor({
                        src: weddingData.gallery.heroCenter.src,
                        alt: weddingData.gallery.heroCenter.alt,
                        caption: weddingData.gallery.heroCenter.caption,
                      })
                    }
                    className="royal-photo-arch group block aspect-[3/4.35] w-full bg-[#FAF2E4] p-0 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <RoyalImage
                      src={weddingData.gallery.heroCenter.src}
                      alt={weddingData.gallery.heroCenter.alt}
                      loading="eager"
                      className="group-hover:scale-[1.04]"
                    />
                  </button>
                  <figcaption
                    className="mt-2 font-royal-script text-lg sm:text-2xl"
                    style={{ color: "var(--text-accent-rose)" }}
                  >
                    {weddingData.gallery.heroCenter.caption}
                  </figcaption>
                </figure>

                {/* Right Arch */}
                <figure className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() =>
                      openLightboxFor({
                        src: weddingData.gallery.heroRight.src,
                        alt: weddingData.gallery.heroRight.alt,
                        caption: weddingData.gallery.heroRight.caption,
                      })
                    }
                    className="royal-photo-arch group block aspect-[3/4] w-full bg-[#FAF2E4] p-0 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <RoyalImage
                      src={weddingData.gallery.heroRight.src}
                      alt={weddingData.gallery.heroRight.alt}
                      loading="eager"
                      className="group-hover:scale-[1.04]"
                    />
                  </button>
                  <figcaption
                    className="mt-2 font-royal-script text-base sm:text-xl"
                    style={{ color: "var(--text-heading)" }}
                  >
                    {weddingData.gallery.heroRight.caption}
                  </figcaption>
                </figure>
              </div>

              <p
                className="font-royal-heading mt-7 max-w-lg text-lg italic leading-relaxed sm:text-xl"
                style={{ color: "var(--text-muted)" }}
              >
                {weddingData.couple.heroQuote}
              </p>

              {/* Bouncing Scroll Down Cue */}
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("save-the-date")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-8 inline-flex flex-col items-center gap-1.5 font-cinzel text-[10px] font-semibold tracking-[0.26em] transition-opacity hover:opacity-80"
                style={{ color: "var(--gold-ink)" }}
              >
                <span>SCROLL DOWN</span>
                <span className="animate-scroll-bounce flex h-8 w-8 items-center justify-center rounded-full border border-[#DFBA6B]/80 bg-[#FFFDF7]/85">
                  <ChevronDown
                    className="h-4 w-4"
                    style={{ color: "var(--text-accent-rose)" }}
                  />
                </span>
              </button>
            </motion.div>
          </section>

          {/* ---------------- SECTION 2: Interactive Save The Date & Countdown ---------------- */}
          <RoyalScratchCard onRevealBurst={handleRevealBurst} />

          {/* ---------------- SECTION 3: Cordial Invitation ---------------- */}
          <section
            id="invitation"
            className="relative scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7 }}
              className="mx-auto max-w-2xl"
            >
              <div className="royal-ivory-card rounded-3xl px-6 py-11 text-center sm:px-11 sm:py-14">
                <LotusCrest className="mx-auto h-11 w-16" />

                {/* Traditional subtle invocation lines from their Marathi card */}
                <div
                  className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 font-royal-body text-[11px] italic"
                  style={{ color: "var(--gold-ink)" }}
                >
                  {weddingData.families.invocationLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>

                <p
                  className="mt-4 font-cinzel text-[11px] font-semibold tracking-[0.26em]"
                  style={{ color: "var(--gold-ink)" }}
                >
                  {weddingData.event.eyebrow}
                </p>

                <DiamondDivider className="mx-auto my-3.5 h-5 w-48" />

                <h2
                  className="font-royal-heading text-4xl font-semibold sm:text-5xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {weddingData.families.invitationTitle}
                </h2>

                <p
                  className="mx-auto mt-5 max-w-lg font-royal-body text-[15px] leading-[1.85]"
                  style={{ color: "var(--text-body)" }}
                >
                  {weddingData.families.invitationBody}
                </p>

                <p
                  className="mx-auto mt-3 max-w-md font-royal-heading text-lg italic"
                  style={{ color: "var(--text-muted)" }}
                >
                  {weddingData.families.invitationNote}
                </p>

                {/* Hairline Groom ♥ Bride Pairing Box */}
                <div className="mx-auto mt-8 grid max-w-lg grid-cols-1 items-center gap-4 rounded-2xl border border-[#DFBA6B]/55 bg-[#FFFDF7]/80 px-5 py-6 sm:grid-cols-[1fr_auto_1fr]">
                  <div>
                    <p
                      className="font-cinzel text-[10px] font-semibold tracking-[0.22em]"
                      style={{ color: "var(--gold-ink)" }}
                    >
                      {weddingData.families.groomSide.label}
                    </p>
                    <p
                      className="font-royal-heading mt-1 text-2xl font-semibold"
                      style={{ color: "var(--text-accent-rose)" }}
                    >
                      {weddingData.couple.groomFullName}
                    </p>
                  </div>

                  <motion.div
                    animate={{ scale: [1, 1.14, 1] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.4,
                      ease: "easeInOut",
                    }}
                    className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#DFBA6B]/60 bg-[#FAF2E4]"
                  >
                    <Heart
                      className="h-4 w-4"
                      style={{
                        color: "var(--text-accent-rose)",
                        fill: "var(--text-accent-rose)",
                      }}
                    />
                  </motion.div>

                  <div>
                    <p
                      className="font-cinzel text-[10px] font-semibold tracking-[0.22em]"
                      style={{ color: "var(--gold-ink)" }}
                    >
                      {weddingData.families.brideSide.label}
                    </p>
                    <p
                      className="font-royal-heading mt-1 text-2xl font-semibold"
                      style={{ color: "var(--text-accent-rose)" }}
                    >
                      {weddingData.couple.brideFullName}
                    </p>
                  </div>
                </div>

                {/* Date & Muhurat Details */}
                <div className="mt-7 space-y-1 font-royal-body text-sm">
                  <p
                    className="font-royal-heading text-2xl font-semibold"
                    style={{ color: "var(--text-body)" }}
                  >
                    {weddingData.event.displayDate}
                  </p>
                  <p
                    className="font-cinzel text-xs font-semibold tracking-[0.18em]"
                    style={{ color: "var(--gold-ink)" }}
                  >
                    {weddingData.event.auspiciousTimeLabel}:{" "}
                    {weddingData.event.displayTime}
                  </p>
                  <p className="text-xs italic" style={{ color: "var(--text-muted)" }}>
                    {weddingData.event.traditionalCalendarDate}
                  </p>
                </div>

                <p
                  className="mt-5 font-royal-body text-xs italic"
                  style={{ color: "var(--text-muted)" }}
                >
                  {weddingData.families.giftNote}
                </p>

                <div
                  className="mx-auto my-5 h-px w-24"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, var(--gold-mid), transparent)",
                  }}
                />

                <p
                  className="font-cinzel text-[11px] font-semibold tracking-[0.18em]"
                  style={{ color: "var(--text-heading)" }}
                >
                  With Warm Regards, {weddingData.families.hostFamilyName}
                </p>
                <p
                  className="mt-1 font-royal-body text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  Inviter: {weddingData.families.inviter.name}
                </p>
              </div>
            </motion.div>
          </section>

          {/* ---------------- SECTION 4: With Blessings From Both Families ---------------- */}
          <section
            id="families"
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
                  {weddingData.families.blessingsEyebrow}
                </p>
                <h2
                  className="font-royal-heading mt-2 text-3xl font-semibold sm:text-5xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {weddingData.families.blessingsHeading}
                </h2>
                <DiamondDivider className="mx-auto my-4 h-5 w-48" />
              </motion.div>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {[
                  {
                    side: weddingData.families.groomSide,
                    name: weddingData.couple.groomFullName,
                  },
                  {
                    side: weddingData.families.brideSide,
                    name: weddingData.couple.brideFullName,
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={item.side.label}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.65, delay: idx * 0.12 }}
                    className="royal-ivory-card flex flex-col items-center rounded-3xl px-6 py-8 text-center"
                  >
                    <p
                      className="font-cinzel text-[10px] font-semibold tracking-[0.24em]"
                      style={{ color: "var(--gold-ink)" }}
                    >
                      {item.side.familyLabel.toUpperCase()}
                    </p>
                    <h3
                      className="font-royal-heading mt-2 text-3xl font-semibold"
                      style={{ color: "var(--text-accent-rose)" }}
                    >
                      {item.name}
                    </h3>
                    <div
                      className="my-4 h-px w-16"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, var(--gold-mid), transparent)",
                      }}
                    />
                    <p
                      className="font-royal-body text-sm leading-relaxed"
                      style={{ color: "var(--text-body)" }}
                    >
                      {item.side.lineage}
                    </p>
                    <span
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#DFBA6B]/55 bg-[#FFFDF7] px-3.5 py-1.5 font-royal-body text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: "var(--gold-deep)" }}
                      />
                      <span>{item.side.residence}</span>
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Clean Expandable Family Directory (Extended Family, Welcome Committee, Coordinators) */}
              <div className="mt-7 text-center">
                <button
                  type="button"
                  onClick={() => setShowFamilyDirectory((v) => !v)}
                  aria-expanded={showFamilyDirectory}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFBA6B]/65 bg-[#FFFDF7]/90 px-5 py-2 font-cinzel text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors hover:bg-[#FAF0DD]"
                  style={{ color: "var(--text-heading)" }}
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>
                    {showFamilyDirectory
                      ? "Hide Extended Family & Hosts"
                      : "View Extended Family & Hosts"}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      showFamilyDirectory ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {showFamilyDirectory && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="royal-ivory-card mt-5 rounded-3xl px-6 py-8 text-left sm:px-8">
                        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                          <div>
                            <h4
                              className="font-cinzel text-[11px] font-semibold tracking-[0.22em] uppercase"
                              style={{ color: "var(--gold-ink)" }}
                            >
                              With Best Compliments From
                            </h4>
                            <ul
                              className="mt-3 space-y-1.5 font-royal-body text-xs leading-relaxed sm:text-[13px]"
                              style={{ color: "var(--text-body)" }}
                            >
                              {weddingData.families.extendedFamily.map((m) => (
                                <li key={m}>{m}</li>
                              ))}
                            </ul>
                            <p
                              className="mt-3 font-royal-body text-xs italic"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {weddingData.families.familyChildren}
                            </p>
                          </div>

                          <div className="space-y-5">
                            <div>
                              <h4
                                className="font-cinzel text-[11px] font-semibold tracking-[0.22em] uppercase"
                                style={{ color: "var(--gold-ink)" }}
                              >
                                Welcome Committee
                              </h4>
                              <ul
                                className="mt-2.5 space-y-1 font-royal-body text-xs sm:text-[13px]"
                                style={{ color: "var(--text-body)" }}
                              >
                                {weddingData.welcomeCommittee.map((m) => (
                                  <li key={m}>{m}</li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4
                                className="font-cinzel text-[11px] font-semibold tracking-[0.22em] uppercase"
                                style={{ color: "var(--gold-ink)" }}
                              >
                                Event Coordinators
                              </h4>
                              <p
                                className="mt-2 font-royal-body text-xs leading-relaxed sm:text-[13px]"
                                style={{ color: "var(--text-body)" }}
                              >
                                {weddingData.eventCoordinators.join(" · ")}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* ---------------- SECTION 5: Our Story (Scroll-Drawn Vertical Timeline) ---------------- */}
          <RoyalStoryTimeline onOpenLightbox={openLightboxFor} />

          {/* ---------------- SECTION 6: Wedding Details (When & Where + Map) ---------------- */}
          <section
            id="venue"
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
                  {weddingData.venue.eyebrow}
                </p>
                <h2
                  className="font-royal-heading mt-2 text-4xl font-semibold sm:text-5xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {weddingData.venue.heading}
                </h2>
                <DiamondDivider className="mx-auto my-4 h-5 w-48" />
                <p
                  className="font-royal-heading text-lg italic"
                  style={{ color: "var(--text-muted)" }}
                >
                  {weddingData.venue.subtext}
                </p>
              </motion.div>

              {/* Side-by-Side Wedding Date & Auspicious Time Cards */}
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="royal-ivory-card flex flex-col items-center rounded-2xl px-6 py-7 text-center">
                  <Calendar
                    className="h-6 w-6"
                    style={{ color: "var(--gold-deep)" }}
                  />
                  <p
                    className="mt-2.5 font-cinzel text-[10px] font-semibold tracking-[0.24em]"
                    style={{ color: "var(--gold-ink)" }}
                  >
                    WEDDING DATE
                  </p>
                  <p
                    className="font-royal-heading mt-1.5 text-2xl font-semibold"
                    style={{ color: "var(--text-accent-rose)" }}
                  >
                    {weddingData.event.displayDate}
                  </p>
                  <p
                    className="mt-1 font-royal-body text-xs italic"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {weddingData.event.traditionalCalendarDate}
                  </p>
                </div>

                <div className="royal-ivory-card flex flex-col items-center rounded-2xl px-6 py-7 text-center">
                  <Clock
                    className="h-6 w-6"
                    style={{ color: "var(--gold-deep)" }}
                  />
                  <p
                    className="mt-2.5 font-cinzel text-[10px] font-semibold tracking-[0.24em]"
                    style={{ color: "var(--gold-ink)" }}
                  >
                    AUSPICIOUS TIME
                  </p>
                  <p
                    className="font-royal-heading mt-1.5 text-3xl font-semibold"
                    style={{ color: "var(--text-accent-rose)" }}
                  >
                    {weddingData.event.displayTime}
                  </p>
                  <p
                    className="mt-1 font-royal-body text-xs italic"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Please join us with your blessings
                  </p>
                </div>
              </div>

              {/* Dynamic Sub-Events Cards (Haldi & Devkarya, Wedding Ceremony) */}
              {enabledSubEvents.length > 1 && (
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {enabledSubEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="royal-ivory-card rounded-2xl px-6 py-6 text-center"
                    >
                      <p
                        className="font-cinzel text-[10px] font-semibold tracking-[0.22em] uppercase"
                        style={{ color: "var(--gold-ink)" }}
                      >
                        {ev.date} · {ev.time}
                      </p>
                      <h3
                        className="font-royal-heading mt-1.5 text-2xl font-semibold"
                        style={{ color: "var(--text-accent-rose)" }}
                      >
                        {ev.name}
                      </h3>
                      <p
                        className="mt-1.5 font-royal-body text-xs leading-relaxed sm:text-sm"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {ev.note}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Full-Width Venue Card + Interactive Google Maps Embed */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.7 }}
                className="royal-ivory-card mt-5 rounded-3xl p-6 text-center sm:p-9"
              >
                <MapPin
                  className="mx-auto h-7 w-7"
                  style={{ color: "var(--gold-deep)" }}
                />
                <p
                  className="mt-2 font-cinzel text-[10px] font-semibold tracking-[0.24em]"
                  style={{ color: "var(--gold-ink)" }}
                >
                  WEDDING VENUE
                </p>
                <h3
                  className="font-royal-heading mt-1.5 text-3xl font-semibold sm:text-4xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {weddingData.venue.name}
                </h3>
                <p
                  className="mx-auto mt-2 max-w-md font-royal-body text-sm leading-relaxed"
                  style={{ color: "var(--text-body)" }}
                >
                  {fullVenueAddress}
                </p>

                <div className="mt-6 overflow-hidden rounded-2xl border border-[#DFBA6B]/65 bg-[#FAF2E4] shadow-inner">
                  <iframe
                    src={weddingData.venue.googleMapsEmbedUrl}
                    title={`${weddingData.venue.name} map`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-64 w-full border-0 sm:h-72"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={weddingData.venue.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="royal-cta-btn inline-flex items-center gap-2 px-7 py-3 text-xs"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>GET DIRECTIONS</span>
                  </a>
                  <a
                    href={weddingData.venue.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFBA6B]/80 bg-[#FFFDF7]/90 px-5 py-2.5 font-cinzel text-[11px] font-semibold tracking-[0.14em] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#FAF2E4]"
                    style={{ color: "var(--text-heading)" }}
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ---------------- SECTION 7: Closing Polaroids, Gratitude & Footer ---------------- */}
          <footer
            id="gratitude"
            className="relative scroll-mt-16 overflow-hidden px-4 pb-[max(3.5rem,env(safe-area-inset-bottom))] pt-16 sm:px-6 sm:pt-24"
          >
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
              <SubtleMandalaRing className="h-[380px] w-[380px] opacity-[0.15] sm:h-[520px] sm:w-[520px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-2xl text-center">
              {/* Two Subtly Tilted Polaroid Frames (straighten on hover) */}
              <div className="mb-14 flex flex-wrap items-center justify-center gap-6 sm:gap-9">
                <button
                  type="button"
                  onClick={() =>
                    openLightboxFor({
                      src: weddingData.gallery.footerPolaroidLeft.src,
                      alt: weddingData.gallery.footerPolaroidLeft.alt,
                      caption: weddingData.gallery.footerPolaroidLeft.caption,
                      grayscale: weddingData.gallery.footerPolaroidLeft.grayscale,
                    })
                  }
                  className="group w-48 -rotate-3 rounded-md border border-[#DFBA6B]/60 bg-[#FFFDF7] p-2.5 pb-6 shadow-[0_14px_30px_rgba(120,48,36,0.16)] transition-transform duration-300 hover:rotate-0 sm:w-56"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-sm">
                    <RoyalImage
                      src={weddingData.gallery.footerPolaroidLeft.src}
                      alt={weddingData.gallery.footerPolaroidLeft.alt}
                      grayscale={weddingData.gallery.footerPolaroidLeft.grayscale}
                      className="group-hover:scale-[1.04]"
                    />
                  </div>
                  <p
                    className="mt-2.5 font-royal-script text-xl"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {weddingData.gallery.footerPolaroidLeft.caption}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openLightboxFor({
                      src: weddingData.gallery.footerPolaroidRight.src,
                      alt: weddingData.gallery.footerPolaroidRight.alt,
                      caption: weddingData.gallery.footerPolaroidRight.caption,
                      grayscale: weddingData.gallery.footerPolaroidRight.grayscale,
                    })
                  }
                  className="group w-48 rotate-3 rounded-md border border-[#DFBA6B]/60 bg-[#FFFDF7] p-2.5 pb-6 shadow-[0_14px_30px_rgba(120,48,36,0.16)] transition-transform duration-300 hover:rotate-0 sm:w-56"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-sm">
                    <RoyalImage
                      src={weddingData.gallery.footerPolaroidRight.src}
                      alt={weddingData.gallery.footerPolaroidRight.alt}
                      grayscale={weddingData.gallery.footerPolaroidRight.grayscale}
                      className="group-hover:scale-[1.04]"
                    />
                  </div>
                  <p
                    className="mt-2.5 font-royal-script text-xl"
                    style={{ color: "var(--text-accent-rose)" }}
                  >
                    {weddingData.gallery.footerPolaroidRight.caption}
                  </p>
                </button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.7 }}
              >
                <LotusCrest className="animate-lotus-float mx-auto h-12 w-16" />

                <h2
                  className="mt-3 font-royal-script text-5xl sm:text-6xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {weddingData.footer.heading}
                </h2>

                <DiamondDivider className="mx-auto my-4 h-5 w-48" />

                <p
                  className="font-royal-heading mx-auto max-w-lg text-lg italic leading-relaxed sm:text-xl"
                  style={{ color: "var(--text-body)" }}
                >
                  {weddingData.footer.blessingQuote}
                </p>

                <p
                  className="mt-7 font-royal-heading text-3xl font-semibold sm:text-4xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {weddingData.couple.groomFirstName}{" "}
                  <Heart
                    className="mx-1 inline h-5 w-5 align-middle"
                    style={{
                      color: "var(--text-accent-rose)",
                      fill: "var(--text-accent-rose)",
                    }}
                  />{" "}
                  {weddingData.couple.brideFirstName}
                </p>

                <p
                  className="mt-2 font-cinzel text-[11px] font-semibold tracking-[0.2em] uppercase sm:text-xs"
                  style={{ color: "var(--gold-ink)" }}
                >
                  {weddingData.event.displayDate} •{" "}
                  {weddingData.event.displayTime}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  {rsvpHref && (
                    <a
                      href={rsvpHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="royal-cta-btn inline-flex items-center gap-2 px-6 py-2.5 text-xs"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>RSVP ON WHATSAPP</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={handleReplayWelcome}
                    className="inline-flex items-center gap-2 rounded-full border border-[#DFBA6B] bg-[#FFFDF7]/90 px-6 py-2.5 font-cinzel text-[11px] font-semibold tracking-[0.18em] uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#FAF2E4]"
                    style={{ color: "var(--text-heading)" }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{weddingData.footer.replayButtonLabel}</span>
                  </button>
                </div>

                <div
                  className="mx-auto my-8 h-px w-28"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, var(--gold-mid), transparent)",
                  }}
                />

                <p
                  className="font-cinzel text-[10px] font-semibold tracking-[0.22em] sm:text-[11px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {weddingData.footer.footerCreditLine}
                </p>

                {weddingData.footer.designerCredit && (
                  <p
                    className="mt-2 font-royal-ui text-[11px] opacity-75"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {weddingData.footer.designerCredit}
                  </p>
                )}
              </motion.div>
            </div>
          </footer>
        </main>

        {/* Unified High-Contrast Lightbox Modal */}
        <RoyalLightbox
          photos={lightboxPhotos}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(next) => setLightboxIndex(next)}
        />
      </div>
    </MotionConfig>
  );
}
export default App;
