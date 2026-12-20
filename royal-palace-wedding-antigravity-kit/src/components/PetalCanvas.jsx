import React, { useEffect, useRef } from "react";

/**
 * 60fps HTML5 Canvas Particle Engine
 * Renders:
 *  - Fresh marigold orange & crimson/blush rose petals with 3D tumble physics
 *  - Delicate pastel fluttering butterflies with animated wing flaps
 *  - Shimmering champagne-gold dust motes
 * Reads active colors dynamically from CSS variables so palette switching updates instantly!
 */
export default function PetalCanvas({
  paletteKey = "jaipur-rose-coral",
  enablePetals = true,
  enableButterflies = true,
  enableSparkles = true,
  density = "medium",
  burstTrigger = 0,
}) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      const get = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
      return {
        petals: [
          get("--petal-1", "#F59E0B"),
          get("--petal-2", "#EA7A16"),
          get("--petal-3", "#E1496B"),
          get("--petal-4", "#F5A3B7"),
          get("--petal-5", "#FFF3D9"),
        ],
        sparkle: get("--sparkle-color", "#F6DE9B"),
        butterflies: [
          get("--butterfly-a", "#E89EB8"),
          get("--butterfly-b", "#C4A3E0"),
          get("--butterfly-c", "#F7C77A"),
        ],
      };
    };

    let colors = readPalette();
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const countMap = { low: 18, medium: 30, high: 46 };
    const petalCount = enablePetals ? countMap[density] || 30 : 0;
    const butterflyCount = enableButterflies ? 5 : 0;
    const sparkleCount = enableSparkles ? 22 : 0;

    const makePetal = (fromTop = false) => ({
      kind: "petal",
      x: Math.random() * width,
      y: fromTop ? -30 - Math.random() * 80 : Math.random() * height,
      rx: 6 + Math.random() * 7,
      ry: 10 + Math.random() * 9,
      vy: 0.55 + Math.random() * 1.15,
      vx: -0.4 + Math.random() * 0.8,
      swayAmp: 0.5 + Math.random() * 1.2,
      swaySpeed: 0.012 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      tilt: Math.random() * Math.PI * 2,
      vTilt: 0.018 + Math.random() * 0.032,
      opacity: 0.55 + Math.random() * 0.4,
      color: colors.petals[Math.floor(Math.random() * colors.petals.length)],
    });

    const makeButterfly = () => ({
      kind: "butterfly",
      x: Math.random() * width,
      y: Math.random() * height,
      size: 7 + Math.random() * 6,
      vx: (Math.random() > 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.65),
      vy: -0.25 + Math.random() * 0.5,
      wingPhase: Math.random() * Math.PI * 2,
      wingSpeed: 0.14 + Math.random() * 0.08,
      opacity: 0.6 + Math.random() * 0.35,
      color: colors.butterflies[Math.floor(Math.random() * colors.butterflies.length)],
    });

    const makeSparkle = () => ({
      kind: "sparkle",
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.2,
      vy: -0.12 - Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: 0.025 + Math.random() * 0.035,
    });

    particlesRef.current = [
      ...Array.from({ length: petalCount }, () => makePetal(false)),
      ...Array.from({ length: butterflyCount }, () => makeButterfly()),
      ...Array.from({ length: sparkleCount }, () => makeSparkle()),
    ];

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const flip = Math.max(0.28, Math.abs(Math.cos(p.tilt)));
      ctx.scale(flip, 1);
      ctx.globalAlpha = p.opacity;

      // Heart-like rose/marigold petal path
      const grad = ctx.createRadialGradient(-p.rx * 0.2, -p.ry * 0.2, 1, 0, 0, p.ry);
      grad.addColorStop(0, "#FFF9EE");
      grad.addColorStop(0.32, p.color);
      grad.addColorStop(1, p.color);
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(0, p.ry);
      ctx.bezierCurveTo(p.rx * 1.35, p.ry * 0.3, p.rx * 1.2, -p.ry * 0.9, 0, -p.ry * 0.72);
      ctx.bezierCurveTo(-p.rx * 1.2, -p.ry * 0.9, -p.rx * 1.35, p.ry * 0.3, 0, p.ry);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawButterfly = (b) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      const angle = Math.atan2(b.vy, b.vx) * 0.2;
      ctx.rotate(angle);
      const flap = 0.28 + Math.abs(Math.sin(b.wingPhase)) * 0.85;
      ctx.globalAlpha = b.opacity;
      ctx.fillStyle = b.color;

      // Left wings
      ctx.beginPath();
      ctx.ellipse(-b.size * 0.65 * flap, -b.size * 0.35, b.size * 0.85 * flap, b.size * 0.55, -0.4, 0, Math.PI * 2);
      ctx.ellipse(-b.size * 0.48 * flap, b.size * 0.35, b.size * 0.58 * flap, b.size * 0.42, 0.35, 0, Math.PI * 2);
      ctx.fill();

      // Right wings
      ctx.beginPath();
      ctx.ellipse(b.size * 0.65 * flap, -b.size * 0.35, b.size * 0.85 * flap, b.size * 0.55, 0.4, 0, Math.PI * 2);
      ctx.ellipse(b.size * 0.48 * flap, b.size * 0.35, b.size * 0.58 * flap, b.size * 0.42, -0.35, 0, Math.PI * 2);
      ctx.fill();

      // Tiny gold body
      ctx.fillStyle = "#8C6220";
      ctx.beginPath();
      ctx.ellipse(0, 0, 1.3, b.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawSparkle = (s) => {
      const alpha = 0.2 + 0.65 * Math.abs(Math.sin(s.phase));
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = colors.sparkle;
      ctx.beginPath();
      ctx.arc(0, 0, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    let rafId;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];

        if (p.kind === "petal") {
          p.phase += p.swaySpeed;
          p.x += p.vx + Math.sin(p.phase) * p.swayAmp;
          p.y += p.vy;
          p.rot += p.vRot;
          p.tilt += p.vTilt;

          if (p.y > height + 40 || p.x < -50 || p.x > width + 50) {
            if (p.isBurst) {
              particlesRef.current.splice(i, 1);
              continue;
            }
            Object.assign(p, makePetal(true));
          }
          drawPetal(p);
        } else if (p.kind === "butterfly") {
          p.wingPhase += p.wingSpeed;
          p.x += p.vx;
          p.y += p.vy + Math.sin(p.wingPhase * 0.25) * 0.35;
          if (p.x < -60) p.x = width + 50;
          if (p.x > width + 60) p.x = -50;
          if (p.y < -40) p.y = height + 30;
          if (p.y > height + 40) p.y = -30;
          drawButterfly(p);
        } else {
          p.phase += p.speed;
          p.y += p.vy;
          if (p.y < -15) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          drawSparkle(p);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [paletteKey, enablePetals, enableButterflies, enableSparkles, density]);

  // Extra festive petal shower when user clicks "TAP TO OPEN" or reveals date
  useEffect(() => {
    if (!burstTrigger) return;
    const styles = getComputedStyle(document.documentElement);
    const palette = [
      styles.getPropertyValue("--petal-1").trim() || "#F59E0B",
      styles.getPropertyValue("--petal-3").trim() || "#E1496B",
      styles.getPropertyValue("--petal-4").trim() || "#F5A3B7",
      styles.getPropertyValue("--petal-5").trim() || "#FFF3D9",
    ];
    const w = window.innerWidth;
    for (let i = 0; i < 36; i++) {
      particlesRef.current.push({
        kind: "petal",
        isBurst: true,
        x: w * 0.5 + (Math.random() - 0.5) * 180,
        y: window.innerHeight * 0.38,
        rx: 7 + Math.random() * 8,
        ry: 10 + Math.random() * 10,
        vx: (Math.random() - 0.5) * 6.5,
        vy: -3.2 + Math.random() * 5.2,
        swayAmp: 1.2,
        swaySpeed: 0.03,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        tilt: Math.random() * Math.PI * 2,
        vTilt: 0.06,
        opacity: 0.92,
        color: palette[i % palette.length],
      });
    }
  }, [burstTrigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
