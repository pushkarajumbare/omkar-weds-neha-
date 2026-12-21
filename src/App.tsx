import { useCallback, useLayoutEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  Calendar,
  ChevronDown,
  Clock,
  ExternalLink,
  Heart,
  Instagram,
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
import { RoyalImage } from "./components/RoyalImage";
import { RoyalLightbox, type LightboxPhoto } from "./components/RoyalLightbox";

const LANG_STORAGE_KEY = "omkar-neha-lang";

export function App() {
  const [lang, setLang] = useState<"en" | "mr">(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "mr" || saved === "en") return saved;
    } catch {
      // ignore storage errors
    }
    return "en";
  });

  const [coverVisible, setCoverVisible] = useState(true);
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [showFamilyDirectory, setShowFamilyDirectory] = useState(false);
  const [activePalette, setActivePalette] = useState<string>(
    weddingData.theme.activePalette || "pushkar-lotus-blush"
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const isMr = lang === "mr";
  const mr = weddingData.mr;

  const handleChangeLang = useCallback((next: "en" | "mr") => {
    setLang(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
  }, [lang]);

  // Sync palette attribute onto <html> before paint so gradients & PetalCanvas update instantly
  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-palette", activePalette);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const swatch =
        weddingData.theme.availablePalettes.find((p) => p.key === activePalette)
          ?.swatch || "#DF93A4";
      metaTheme.setAttribute("content", swatch);
    }
  }, [activePalette]);

  // Persistent root-level background audio controller (real copied reunited.mp3 — UNTOUCHED)
  const { audioRef, isPlaying, toggleMusic, unlockAndPlay, handleAudioError } =
    useAmbientAudio({
      src: weddingData.audio.src,
      volume: weddingData.audio.volume,
      enabled: weddingData.theme.enableAmbientMusic,
      fallbackSynthChimes: weddingData.audio.fallbackSynthChimes,
    });

  // Single hero photo ONLY for Lightbox (no prev/next arrows since photos.length === 1)
  const singleHeroPhoto: LightboxPhoto[] = [
    {
      src: weddingData.gallery.heroSingle.src,
      alt: weddingData.gallery.heroSingle.alt,
      caption: isMr ? mr.hero.photoCaption : weddingData.gallery.heroSingle.caption,
    },
  ];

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

  const enabledSubEvents = isMr
    ? mr.venue.subEvents
    : weddingData.subEvents.filter((ev) => ev.enabled);

  const fullVenueAddress = isMr
    ? mr.venue.venueAddress
    : [weddingData.venue.addressLine1, weddingData.venue.addressLine2]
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

        {/* Calm Ambient Petals & 2 Edge Butterflies (lively burst on TAP TO OPEN / Scratch) */}
        <PetalCanvas
          paletteKey={activePalette}
          enablePetals={weddingData.theme.enablePetals}
          enableButterflies={weddingData.theme.enableButterflies}
          enableSparkles={weddingData.theme.enableGoldSparkles}
          density={weddingData.theme.petalDensity}
          burstTrigger={burstTrigger}
          coverActive={coverVisible}
        />

        {/* Screen 0 — Full Brightened Royal Palace Welcome Cover Overlay */}
        <RoyalWelcomeCover
          visible={coverVisible}
          lang={lang}
          onOpen={handleOpenInvitation}
        />

        {/* Top-Right Pill (EN | मराठी + WELCOME + ≡) & Small Bottom-Right Music Toggle */}
        <RoyalNavChrome
          lang={lang}
          onChangeLang={handleChangeLang}
          activePalette={activePalette}
          onSelectPalette={setActivePalette}
          onReplayWelcome={handleReplayWelcome}
          isMusicPlaying={isPlaying}
          onToggleMusic={toggleMusic}
          coverVisible={coverVisible}
        />

        {/* ================================================================
            SEAMLESS SINGLE-PAGE VERTICAL SCROLL
            ================================================================ */}
        <main className="relative z-10 w-full">
          {/* ---------------- SECTION 1: Hero & SINGLE Framed Couple Photo ---------------- */}
          <section
            id="hero"
            className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pt-28"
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
                {isMr ? mr.hero.eyebrow : weddingData.event.eyebrow}
              </p>

              <DiamondDivider className="my-3 h-5 w-48" />

              <h1 className="font-royal-display mt-1 text-4xl font-bold leading-tight sm:text-6xl">
                <span style={{ color: "var(--text-accent-rose)" }}>
                  {isMr
                    ? mr.welcome.groomFirstName
                    : weddingData.couple.groomFirstName.toUpperCase()}
                </span>{" "}
                <span
                  className="font-royal-script text-4xl font-normal lowercase sm:text-6xl"
                  style={{ color: "var(--gold-deep)" }}
                >
                  {isMr ? mr.welcome.connectorWord : weddingData.couple.connectorWord}
                </span>{" "}
                <span style={{ color: "var(--text-accent-rose)" }}>
                  {isMr
                    ? mr.welcome.brideFirstName
                    : weddingData.couple.brideFirstName.toUpperCase()}
                </span>
              </h1>

              <p
                className="mt-2.5 font-royal-heading text-lg font-medium tracking-wide sm:text-xl"
                style={{ color: "var(--text-body)" }}
              >
                {isMr ? mr.hero.groomFullName : weddingData.couple.groomFullName}
                <span className="mx-2" style={{ color: "var(--gold-deep)" }}>
                  &amp;
                </span>
                {isMr ? mr.hero.brideFullName : weddingData.couple.brideFullName}
              </p>

              {/* ONE Single Elegantly Framed Hero Photo */}
              <figure className="mt-8 flex w-full max-w-[290px] flex-col items-center sm:max-w-[340px]">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={isMr ? mr.hero.photoCaption : weddingData.gallery.heroSingle.caption}
                  className="royal-photo-arch group block aspect-[2/3] w-full bg-[#FAF2E4] p-0 shadow-[0_18px_42px_rgba(140,62,82,0.18)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <RoyalImage
                    src={weddingData.gallery.heroSingle.src}
                    alt={weddingData.gallery.heroSingle.alt}
                    loading="eager"
                    className="group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption
                  className="mt-3 font-royal-script text-2xl sm:text-3xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {isMr ? mr.hero.photoCaption : weddingData.gallery.heroSingle.caption}
                </figcaption>
              </figure>

              <p
                className="font-royal-heading mt-6 max-w-lg text-lg italic leading-relaxed sm:text-xl"
                style={{ color: "var(--text-muted)" }}
              >
                {isMr ? mr.hero.quote : weddingData.couple.heroQuote}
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
                <span>{isMr ? mr.hero.scrollDown : "SCROLL DOWN"}</span>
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
          <RoyalScratchCard lang={lang} onRevealBurst={handleRevealBurst} />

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

                <div
                  className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 font-royal-body text-[11px] italic"
                  style={{ color: "var(--gold-ink)" }}
                >
                  {(isMr ? mr.invitation.invocationLines : weddingData.families.invocationLines).map(
                    (line) => (
                      <span key={line}>{line}</span>
                    )
                  )}
                </div>

                <p
                  className="mt-4 font-cinzel text-[11px] font-semibold tracking-[0.26em]"
                  style={{ color: "var(--gold-ink)" }}
                >
                  {isMr ? mr.invitation.eyebrow : weddingData.event.eyebrow}
                </p>

                <DiamondDivider className="mx-auto my-3.5 h-5 w-48" />

                <h2
                  className="font-royal-heading text-4xl font-semibold sm:text-5xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {isMr ? mr.invitation.title : weddingData.families.invitationTitle}
                </h2>

                <p
                  className="mx-auto mt-5 max-w-lg font-royal-body text-[15px] leading-[1.85]"
                  style={{ color: "var(--text-body)" }}
                >
                  {isMr ? mr.invitation.body : weddingData.families.invitationBody}
                </p>

                <p
                  className="mx-auto mt-3 max-w-md font-royal-heading text-lg italic"
                  style={{ color: "var(--text-muted)" }}
                >
                  {isMr ? mr.invitation.note : weddingData.families.invitationNote}
                </p>

                {/* Hairline Groom ♥ Bride Pairing Box */}
                <div className="mx-auto mt-8 grid max-w-lg grid-cols-1 items-center gap-4 rounded-2xl border border-[#DFBA6B]/55 bg-[#FFFDF7]/80 px-5 py-6 sm:grid-cols-[1fr_auto_1fr]">
                  <div>
                    <p
                      className="font-cinzel text-[10px] font-semibold tracking-[0.22em]"
                      style={{ color: "var(--gold-ink)" }}
                    >
                      {isMr ? mr.invitation.groomRole : weddingData.families.groomSide.label}
                    </p>
                    <p
                      className="font-royal-heading mt-1 text-2xl font-semibold"
                      style={{ color: "var(--text-accent-rose)" }}
                    >
                      {isMr ? mr.hero.groomFullName : weddingData.couple.groomFullName}
                    </p>
                  </div>

                  <motion.div
                    animate={{ scale: [1, 1.14, 1] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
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
                      {isMr ? mr.invitation.brideRole : weddingData.families.brideSide.label}
                    </p>
                    <p
                      className="font-royal-heading mt-1 text-2xl font-semibold"
                      style={{ color: "var(--text-accent-rose)" }}
                    >
                      {isMr ? mr.hero.brideFullName : weddingData.couple.brideFullName}
                    </p>
                  </div>
                </div>

                {/* Date & Muhurat Details */}
                <div className="mt-7 space-y-1 font-royal-body text-sm">
                  <p
                    className="font-royal-heading text-2xl font-semibold"
                    style={{ color: "var(--text-body)" }}
                  >
                    {isMr ? mr.scratch.dateText : weddingData.event.displayDate}
                  </p>
                  <p
                    className="font-cinzel text-xs font-semibold tracking-[0.18em]"
                    style={{ color: "var(--gold-ink)" }}
                  >
                    {isMr
                      ? `${mr.invitation.muhuratLabel}: ${mr.scratch.timeText}`
                      : `${weddingData.event.auspiciousTimeLabel}: ${weddingData.event.displayTime}`}
                  </p>
                  <p className="text-xs italic" style={{ color: "var(--text-muted)" }}>
                    {isMr
                      ? mr.scratch.traditionalDate
                      : weddingData.event.traditionalCalendarDate}
                  </p>
                </div>

                <p
                  className="mt-5 font-royal-body text-xs italic"
                  style={{ color: "var(--text-muted)" }}
                >
                  {isMr ? mr.invitation.giftNote : weddingData.families.giftNote}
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
                  {isMr
                    ? mr.invitation.warmRegards
                    : `With Warm Regards, ${weddingData.families.hostFamilyName}`}
                </p>
                <p
                  className="mt-1 font-royal-body text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  {isMr
                    ? mr.invitation.inviterLabel
                    : `Inviter: ${weddingData.families.inviter.name}`}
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
                  {isMr ? mr.families.eyebrow : weddingData.families.blessingsEyebrow}
                </p>
                <h2
                  className="font-royal-heading mt-2 text-3xl font-semibold sm:text-5xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {isMr ? mr.families.heading : weddingData.families.blessingsHeading}
                </h2>
                <DiamondDivider className="mx-auto my-4 h-5 w-48" />
              </motion.div>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {[
                  {
                    familyLabel: isMr
                      ? mr.families.groomFamilyLabel
                      : weddingData.families.groomSide.familyLabel.toUpperCase(),
                    name: isMr ? mr.hero.groomFullName : weddingData.couple.groomFullName,
                    lineage: isMr
                      ? mr.families.groomLineage
                      : weddingData.families.groomSide.lineage,
                    residence: isMr
                      ? mr.families.groomResidence
                      : weddingData.families.groomSide.residence,
                  },
                  {
                    familyLabel: isMr
                      ? mr.families.brideFamilyLabel
                      : weddingData.families.brideSide.familyLabel.toUpperCase(),
                    name: isMr ? mr.hero.brideFullName : weddingData.couple.brideFullName,
                    lineage: isMr
                      ? mr.families.brideLineage
                      : weddingData.families.brideSide.lineage,
                    residence: isMr
                      ? mr.families.brideResidence
                      : weddingData.families.brideSide.residence,
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={item.familyLabel}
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
                      {item.familyLabel}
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
                      {item.lineage}
                    </p>
                    <span
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#DFBA6B]/55 bg-[#FFFDF7] px-3.5 py-1.5 font-royal-body text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: "var(--gold-deep)" }}
                      />
                      <span>{item.residence}</span>
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Clean Expandable Family Directory */}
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
                      ? isMr
                        ? mr.families.hideDirectory
                        : "Hide Extended Family & Hosts"
                      : isMr
                        ? mr.families.showDirectory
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
                              {isMr ? mr.families.extendedHeading : "With Best Compliments From"}
                            </h4>
                            <ul
                              className="mt-3 space-y-1.5 font-royal-body text-xs leading-relaxed sm:text-[13px]"
                              style={{ color: "var(--text-body)" }}
                            >
                              {(isMr
                                ? mr.families.extendedFamily
                                : weddingData.families.extendedFamily
                              ).map((m) => (
                                <li key={m}>{m}</li>
                              ))}
                            </ul>
                            <p
                              className="mt-3 font-royal-body text-xs italic"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {isMr
                                ? mr.families.familyChildren
                                : weddingData.families.familyChildren}
                            </p>
                          </div>

                          <div className="space-y-5">
                            <div>
                              <h4
                                className="font-cinzel text-[11px] font-semibold tracking-[0.22em] uppercase"
                                style={{ color: "var(--gold-ink)" }}
                              >
                                {isMr ? mr.families.committeeHeading : "Welcome Committee"}
                              </h4>
                              <ul
                                className="mt-2.5 space-y-1 font-royal-body text-xs sm:text-[13px]"
                                style={{ color: "var(--text-body)" }}
                              >
                                {(isMr
                                  ? mr.families.welcomeCommittee
                                  : weddingData.welcomeCommittee
                                ).map((m) => (
                                  <li key={m}>{m}</li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4
                                className="font-cinzel text-[11px] font-semibold tracking-[0.22em] uppercase"
                                style={{ color: "var(--gold-ink)" }}
                              >
                                {isMr ? mr.families.coordinatorsHeading : "Event Coordinators"}
                              </h4>
                              <p
                                className="mt-2 font-royal-body text-xs leading-relaxed sm:text-[13px]"
                                style={{ color: "var(--text-body)" }}
                              >
                                {(isMr
                                  ? mr.families.eventCoordinators
                                  : weddingData.eventCoordinators
                                ).join(" · ")}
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

          {/* ---------------- SECTION 5: Wedding Details (When & Where + Map) ---------------- */}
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
                  {isMr ? mr.venue.eyebrow : weddingData.venue.eyebrow}
                </p>
                <h2
                  className="font-royal-heading mt-2 text-4xl font-semibold sm:text-5xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {isMr ? mr.venue.heading : weddingData.venue.heading}
                </h2>
                <DiamondDivider className="mx-auto my-4 h-5 w-48" />
                <p
                  className="font-royal-heading text-lg italic"
                  style={{ color: "var(--text-muted)" }}
                >
                  {isMr ? mr.venue.subtext : weddingData.venue.subtext}
                </p>
              </motion.div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="royal-ivory-card flex flex-col items-center rounded-2xl px-6 py-7 text-center">
                  <Calendar className="h-6 w-6" style={{ color: "var(--gold-deep)" }} />
                  <p
                    className="mt-2.5 font-cinzel text-[10px] font-semibold tracking-[0.24em]"
                    style={{ color: "var(--gold-ink)" }}
                  >
                    {isMr ? mr.venue.dateTitle : "WEDDING DATE"}
                  </p>
                  <p
                    className="font-royal-heading mt-1.5 text-2xl font-semibold"
                    style={{ color: "var(--text-accent-rose)" }}
                  >
                    {isMr ? mr.scratch.dateText : weddingData.event.displayDate}
                  </p>
                  <p
                    className="mt-1 font-royal-body text-xs italic"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {isMr
                      ? mr.scratch.traditionalDate
                      : weddingData.event.traditionalCalendarDate}
                  </p>
                </div>

                <div className="royal-ivory-card flex flex-col items-center rounded-2xl px-6 py-7 text-center">
                  <Clock className="h-6 w-6" style={{ color: "var(--gold-deep)" }} />
                  <p
                    className="mt-2.5 font-cinzel text-[10px] font-semibold tracking-[0.24em]"
                    style={{ color: "var(--gold-ink)" }}
                  >
                    {isMr ? mr.venue.timeTitle : "AUSPICIOUS TIME"}
                  </p>
                  <p
                    className="font-royal-heading mt-1.5 text-3xl font-semibold"
                    style={{ color: "var(--text-accent-rose)" }}
                  >
                    {isMr ? mr.scratch.timeText : weddingData.event.displayTime}
                  </p>
                  <p
                    className="mt-1 font-royal-body text-xs italic"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {isMr ? mr.venue.timeNote : "Please join us with your blessings"}
                  </p>
                </div>
              </div>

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
                <MapPin className="mx-auto h-7 w-7" style={{ color: "var(--gold-deep)" }} />
                <p
                  className="mt-2 font-cinzel text-[10px] font-semibold tracking-[0.24em]"
                  style={{ color: "var(--gold-ink)" }}
                >
                  {isMr ? mr.venue.venueTitle : "WEDDING VENUE"}
                </p>
                <h3
                  className="font-royal-heading mt-1.5 text-3xl font-semibold sm:text-4xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {isMr ? mr.venue.venueName : weddingData.venue.name}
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
                    <span>{isMr ? mr.venue.getDirections : "GET DIRECTIONS"}</span>
                  </a>
                  <a
                    href={weddingData.venue.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFBA6B]/80 bg-[#FFFDF7]/90 px-5 py-2.5 font-cinzel text-[11px] font-semibold tracking-[0.14em] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#FAF2E4]"
                    style={{ color: "var(--text-heading)" }}
                  >
                    <span>{isMr ? mr.venue.openInMaps : "Open in Maps"}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ---------------- SECTION 6: Love & Gratitude Footer (NO Polaroids) ---------------- */}
          <footer
            id="gratitude"
            className="relative scroll-mt-16 overflow-hidden px-4 pb-[max(3.5rem,env(safe-area-inset-bottom))] pt-16 sm:px-6 sm:pt-24"
          >
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
              <SubtleMandalaRing className="h-[380px] w-[380px] opacity-[0.15] sm:h-[520px] sm:w-[520px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-2xl text-center">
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
                  {isMr ? mr.footer.heading : weddingData.footer.heading}
                </h2>

                <DiamondDivider className="mx-auto my-4 h-5 w-48" />

                <p
                  className="font-royal-heading mx-auto max-w-lg text-lg italic leading-relaxed sm:text-xl"
                  style={{ color: "var(--text-body)" }}
                >
                  {isMr ? mr.footer.blessingQuote : weddingData.footer.blessingQuote}
                </p>

                <p
                  className="mt-7 font-royal-heading text-3xl font-semibold sm:text-4xl"
                  style={{ color: "var(--text-accent-rose)" }}
                >
                  {isMr ? (
                    mr.footer.coupleLine
                  ) : (
                    <>
                      {weddingData.couple.groomFirstName}{" "}
                      <Heart
                        className="mx-1 inline h-5 w-5 align-middle"
                        style={{
                          color: "var(--text-accent-rose)",
                          fill: "var(--text-accent-rose)",
                        }}
                      />{" "}
                      {weddingData.couple.brideFirstName}
                    </>
                  )}
                </p>

                <p
                  className="mt-2 font-cinzel text-[11px] font-semibold tracking-[0.2em] uppercase sm:text-xs"
                  style={{ color: "var(--gold-ink)" }}
                >
                  {isMr
                    ? mr.footer.dateLine
                    : `${weddingData.event.displayDate} • ${weddingData.event.displayTime}`}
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
                      <span>{isMr ? mr.footer.rsvpButton : "RSVP ON WHATSAPP"}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={handleReplayWelcome}
                    className="inline-flex items-center gap-2 rounded-full border border-[#DFBA6B] bg-[#FFFDF7]/90 px-6 py-2.5 font-cinzel text-[11px] font-semibold tracking-[0.18em] uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#FAF2E4]"
                    style={{ color: "var(--text-heading)" }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>
                      {isMr ? mr.footer.replayButton : weddingData.footer.replayButtonLabel}
                    </span>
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
                  {isMr ? mr.footer.creditLine : weddingData.footer.footerCreditLine}
                </p>

                <div className="mt-4 flex justify-center">
                  <a
                    href="https://www.instagram.com/pushkaraj_umbare/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-royal-ui text-[10px] font-normal tracking-[0.04em] opacity-55 transition-opacity hover:opacity-85"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Instagram className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>@pushakaj umbare</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </footer>
        </main>

        {/* Single-Photo Lightbox Zoom Modal (no prev/next arrows since only 1 photo exists) */}
        <RoyalLightbox
          photos={singleHeroPhoto}
          index={lightboxOpen ? 0 : null}
          onClose={() => setLightboxOpen(false)}
          onChangeIndex={() => {}}
        />
      </div>
    </MotionConfig>
  );
}
export default App;
