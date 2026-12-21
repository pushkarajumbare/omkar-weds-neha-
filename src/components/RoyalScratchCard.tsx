import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, ExternalLink, Sparkles } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { downloadWeddingIcs, getGoogleCalendarUrl } from "../lib/calendar";
import { DiamondDivider } from "./RoyalSvgMotifs";

interface RoyalScratchCardProps {
  lang: "en" | "mr";
  onRevealBurst: () => void;
}

interface CountdownParts {
  passed: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(): CountdownParts {
  const target = new Date(weddingData.event.dateISO).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { passed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    passed: false,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}

function toMrDigits(numStr: string): string {
  const map = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  return numStr.replace(/\d/g, (d) => map[Number(d)]);
}

export function RoyalScratchCard({ lang, onRevealBurst }: RoyalScratchCardProps) {
  const isMr = lang === "mr";
  const mr = weddingData.mr.scratch;

  const [revealed, setRevealed] = useState(!weddingData.theme.enableScratchReveal);
  const [percent, setPercent] = useState(0);
  const [countdown, setCountdown] = useState<CountdownParts>(() => getCountdown());
  const [calSaved, setCalSaved] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchingRef = useRef(false);
  const strokesRef = useRef(0);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(240, Math.round(rect.width));
    const h = Math.max(200, Math.round(rect.height));

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#F3D999");
    grad.addColorStop(0.35, "#D9B05B");
    grad.addColorStop(0.68, "#E8C778");
    grad.addColorStop(1, "#C6983F");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const sheen = ctx.createLinearGradient(0, h, w, 0);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(0.5, "rgba(255,250,235,0.42)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(255, 250, 232, 0.78)";
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.setLineDash([]);

    ctx.fillStyle = "#5B3816";
    ctx.textAlign = "center";
    ctx.font = isMr
      ? '600 21px "Tiro Devanagari Marathi", "Noto Serif Devanagari", Georgia, serif'
      : '600 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(isMr ? mr.foilLine1 : "Scratch Here To Reveal", w / 2, h / 2 - 8);
    ctx.font = isMr
      ? '500 12px "Noto Sans Devanagari", system-ui, sans-serif'
      : '500 11px "Cinzel", Georgia, serif';
    ctx.fillStyle = "#6B451B";
    ctx.fillText(isMr ? mr.foilLine2 : "OUR WEDDING DATE", w / 2, h / 2 + 18);
  }, [isMr, mr.foilLine1, mr.foilLine2, revealed]);

  useEffect(() => {
    paintFoil();
    const onResize = () => {
      if (strokesRef.current === 0) paintFoil();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [paintFoil]);

  const completeReveal = useCallback(() => {
    if (revealed) return;
    setRevealed(true);
    setPercent(100);
    onRevealBurst();
  }, [onRevealBurst, revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = canvas.width / Math.max(1, rect.width);
    const x = (clientX - rect.left) * dpr;
    const y = (clientY - rect.top) * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28 * dpr, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";

    strokesRef.current += 1;
    if (strokesRef.current % 5 === 0) {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      let total = 0;
      const step = 4 * 24;
      for (let i = 3; i < data.length; i += step) {
        total += 1;
        if (data[i] < 128) cleared += 1;
      }
      const pct = Math.min(100, Math.round((cleared / Math.max(1, total)) * 100));
      setPercent(pct);
      if (pct >= 42) completeReveal();
    }
  };

  const handleDownloadIcs = () => {
    downloadWeddingIcs();
    setCalSaved(true);
    window.setTimeout(() => setCalSaved(false), 2600);
  };

  const fmtVal = (n: number) => {
    const s = String(n).padStart(2, "0");
    return isMr ? toMrDigits(s) : s;
  };

  const units = [
    { label: isMr ? mr.units.days : "DAYS", value: fmtVal(countdown.days) },
    { label: isMr ? mr.units.hours : "HOURS", value: fmtVal(countdown.hours) },
    { label: isMr ? mr.units.minutes : "MINUTES", value: fmtVal(countdown.minutes) },
    { label: isMr ? mr.units.seconds : "SECONDS", value: fmtVal(countdown.seconds) },
  ];

  return (
    <section
      id="save-the-date"
      className="relative scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p
          className="font-cinzel text-[11px] font-semibold tracking-[0.26em]"
          style={{ color: "var(--gold-ink)" }}
        >
          {isMr ? mr.eyebrow : "INTERACTIVE SAVE THE DATE"}
        </p>
        <h2
          className="font-cinzel mt-2 text-2xl font-semibold tracking-[0.08em] sm:text-4xl"
          style={{ color: "var(--text-accent-rose)" }}
        >
          {isMr ? mr.heading : "A SPECIAL DATE AWAITS YOU"}
        </h2>
        <DiamondDivider className="mx-auto my-4 h-5 w-48" />
        <p
          className="font-royal-heading text-lg italic sm:text-xl"
          style={{ color: "var(--text-muted)" }}
        >
          {revealed
            ? isMr
              ? mr.subtextRevealed
              : "Kindly save this auspicious day to celebrate with us."
            : isMr
              ? mr.subtextUnrevealed
              : "Something beautiful is waiting to be revealed..."}
        </p>

        {/* Scratch-to-Reveal Card */}
        <div className="royal-ivory-card mx-auto mt-8 max-w-lg rounded-3xl p-3 sm:p-4">
          <div className="relative min-h-[250px] overflow-hidden rounded-2xl bg-[#FFFDF7] px-5 py-9 sm:min-h-[270px] sm:px-8 sm:py-11">
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p
                className="font-cinzel text-[10px] font-semibold tracking-[0.26em] sm:text-[11px]"
                style={{ color: "var(--gold-ink)" }}
              >
                {isMr ? mr.marriedBadge : "WE ARE GETTING MARRIED!"}
              </p>

              <p className="mt-3 font-cinzel text-2xl font-semibold tracking-wide sm:text-3xl">
                <span style={{ color: "var(--text-accent-rose)" }}>
                  {isMr
                    ? weddingData.mr.welcome.groomFirstName
                    : weddingData.couple.groomFirstName.toUpperCase()}
                </span>{" "}
                <span
                  className="font-royal-script text-3xl font-normal lowercase sm:text-4xl"
                  style={{ color: "var(--gold-deep)" }}
                >
                  {isMr ? "आणि" : weddingData.couple.connectorWord}
                </span>{" "}
                <span style={{ color: "var(--text-accent-rose)" }}>
                  {isMr
                    ? weddingData.mr.welcome.brideFirstName
                    : weddingData.couple.brideFirstName.toUpperCase()}
                </span>
              </p>

              <div
                className="my-4 h-px w-20"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--gold-mid), transparent)",
                }}
              />

              <p
                className="font-royal-heading text-2xl font-semibold sm:text-3xl"
                style={{ color: "var(--text-body)" }}
              >
                {isMr ? mr.dateText : weddingData.event.displayDate}
              </p>
              <p
                className="mt-1 font-cinzel text-xs font-semibold tracking-[0.2em]"
                style={{ color: "var(--gold-ink)" }}
              >
                {isMr ? mr.timeText : weddingData.event.displayTime}
              </p>
              <p
                className="mt-2 font-royal-body text-xs italic"
                style={{ color: "var(--text-muted)" }}
              >
                {isMr ? mr.traditionalDate : weddingData.event.traditionalCalendarDate}
              </p>
            </div>

            {!revealed && (
              <canvas
                ref={canvasRef}
                className="absolute inset-0 z-10 h-full w-full cursor-pointer touch-none rounded-2xl"
                onPointerDown={(e) => {
                  scratchingRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (!scratchingRef.current) return;
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  scratchingRef.current = false;
                }}
                onPointerCancel={() => {
                  scratchingRef.current = false;
                }}
                aria-label={isMr ? mr.foilLine1 : "Scratch to reveal our wedding date"}
              />
            )}
          </div>

          {!revealed && (
            <div className="mt-4 flex flex-col items-center gap-2.5 pb-1">
              <div className="h-1.5 w-44 overflow-hidden rounded-full bg-[#EFE2CD]">
                <div
                  className="h-full rounded-full transition-[width] duration-200"
                  style={{
                    width: `${Math.min(100, Math.round((percent / 42) * 100))}%`,
                    background:
                      "linear-gradient(90deg, var(--gold-mid), var(--text-accent-rose))",
                  }}
                />
              </div>
              <button
                type="button"
                onClick={completeReveal}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DFBA6B] bg-[#FFFDF7] px-5 py-1.5 font-cinzel text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors hover:bg-[#FAF0DD]"
                style={{ color: "var(--text-accent-rose)" }}
              >
                <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--gold-deep)" }} />
                <span>{isMr ? mr.revealButton : "Tap to reveal"}</span>
              </button>
            </div>
          )}
        </div>

        {/* Calendar Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="royal-cta-btn inline-flex items-center gap-2 px-6 py-2.5 text-xs"
          >
            <CalendarPlus className="h-4 w-4" />
            <span>
              {calSaved
                ? isMr
                  ? mr.calendarSaved
                  : "INVITE SAVED (.ICS)"
                : isMr
                  ? mr.addToCalendar
                  : "ADD TO CALENDAR"}
            </span>
          </button>

          <a
            href={getGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFBA6B]/80 bg-[#FFFDF7]/90 px-5 py-2.5 font-cinzel text-[11px] font-semibold tracking-[0.14em] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#FAF2E4]"
            style={{ color: "var(--text-heading)" }}
          >
            <span>{isMr ? mr.googleCalendar : "Google Calendar"}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Live 4-Column Countdown Pill */}
        <div className="royal-ivory-card mx-auto mt-9 max-w-xl rounded-full px-4 py-5 sm:px-7">
          {countdown.passed ? (
            <p
              className="font-royal-script text-3xl sm:text-4xl"
              style={{ color: "var(--text-accent-rose)" }}
            >
              {isMr ? mr.countdownDone : "Celebrating Together!"}
            </p>
          ) : (
            <div
              className="grid grid-cols-4 divide-x divide-[#DFBA6B]/45"
              role="timer"
              aria-label="Countdown to wedding ceremony"
            >
              {units.map((u) => (
                <div key={u.label} className="px-1 text-center sm:px-2">
                  <p
                    className="font-cinzel text-2xl font-semibold tabular-nums sm:text-3xl"
                    style={{ color: "var(--text-accent-rose)" }}
                  >
                    {u.value}
                  </p>
                  <p
                    className="mt-1 font-royal-ui text-[9px] font-semibold tracking-[0.18em] sm:text-[10px]"
                    style={{ color: "var(--gold-ink)" }}
                  >
                    {u.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
