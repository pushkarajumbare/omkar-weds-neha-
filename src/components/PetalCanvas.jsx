import React, { useEffect, useRef } from "react";

const MAX_BURST_PARTICLES = 60;

/**
 * High-performance 60fps HTML5 Canvas Particle Engine:
 *  - Pre-renders petal sprites onto tiny offscreen canvases ONCE per palette
 *    (eliminates thousands of per-frame CanvasGradient allocations that caused slowdowns/freezing)
 *  - Pauses automatically on hidden tabs (`visibilitychange`) and resumes cleanly
 *  - Debounces window resize events so mobile URL-bar changes stay smooth
 *  - Caps burst particles so repeated Replay Welcome clicks never accumulate memory
 */
export default function PetalCanvas({
  paletteKey = "pushkar-lotus-blush",
  enablePetals = true,
  enableButterflies = true,
  enableSparkles = true,
  density = "low",
  burstTrigger = 0,
  coverActive = false,
}) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const spritesRef = useRef([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      const get = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
      return {
        petals: [
          get("--petal-1", "#F472B6"),
          get("--petal-2", "#FBCFE8"),
          get("--petal-3", "#F59E0B"),
          get("--petal-4", "#E3A7B8"),
          get("--petal-5", "#FFF8F0"),
        ],
        sparkle: get("--sparkle-color", "#E8C772"),
        butterflies: [
          get("--butterfly-a", "#C4A3E0"),
          get("--butterfly-b", "#F4A7BA"),
          get("--butterfly-c", "#E8C77A"),
        ],
      };
    };

    const colors = readPalette();

    // Pre-render each petal color once onto a small reusable offscreen canvas sprite
    const buildPetalSprite = (color) => {
      const spriteSize = 48;
      const half = spriteSize / 2;
      const rx = 11;
      const ry = 16;
      const off = document.createElement("canvas");
      off.width = spriteSize;
      off.height = spriteSize;
      const octx = off.getContext("2d");
      if (!octx) return off;

      octx.translate(half, half);
      const grad = octx.createRadialGradient(-rx * 0.2, -ry * 0.2, 1, 0, 0, ry);
      grad.addColorStop(0, "#FFF9EE");
      grad.addColorStop(0.32, color);
      grad.addColorStop(1, color);
      octx.fillStyle = grad;

      octx.beginPath();
      octx.moveTo(0, ry);
      octx.bezierCurveTo(rx * 1.35, ry * 0.3, rx * 1.2, -ry * 0.9, 0, -ry * 0.72);
      octx.bezierCurveTo(-rx * 1.2, -ry * 0.9, -rx * 1.35, ry * 0.3, 0, ry);
      octx.closePath();
      octx.fill();
      return off;
    };

    spritesRef.current = colors.petals.map(buildPetalSprite);

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let resizeTimer = null;
    const handleResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        resizeTimer = null;
      }, 150);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    const isMobile = width < 640;
    const countMap = {
      low: isMobile ? 13 : 18,
      medium: isMobile ? 15 : 20,
      high: isMobile ? 17 : 22,
    };
    const petalCount = enablePetals ? countMap[density] || (isMobile ? 13 : 18) : 0;
    const butterflyCount = enableButterflies ? 3 : 0;
    const sparkleCount = enableSparkles ? 13 : 0;

    const makePetal = (fromTop = false) => ({
      kind: "petal",
      x: Math.random() * width,
      y: fromTop ? -28 - Math.random() * 80 : Math.random() * height,
      scale: 0.48 + Math.random() * 0.42,
      vy: 0.4 + Math.random() * 0.62,
      vx: -0.25 + Math.random() * 0.5,
      swayAmp: 0.4 + Math.random() * 0.78,
      swaySpeed: 0.009 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.022,
      tilt: Math.random() * Math.PI * 2,
      vTilt: 0.014 + Math.random() * 0.024,
      opacity: 0.34 + Math.random() * 0.18,
      spriteIdx: Math.floor(Math.random() * spritesRef.current.length),
    });

    const makeButterfly = (idx) => {
      const onLeft = idx % 2 === 0;
      return {
        kind: "butterfly",
        side: onLeft ? "left" : "right",
        x: onLeft ? width * (0.04 + Math.random() * 0.12) : width * (0.84 + Math.random() * 0.12),
        y: height * (0.18 + Math.random() * 0.64),
        size: 6 + Math.random() * 3.5,
        vx: (onLeft ? 1 : -1) * (0.2 + Math.random() * 0.25),
        vy: -0.14 + Math.random() * 0.28,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: 0.1 + Math.random() * 0.06,
        opacity: 0.38 + Math.random() * 0.12,
        color: colors.butterflies[idx % colors.butterflies.length],
      };
    };

    const makeSparkle = () => ({
      kind: "sparkle",
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.4,
      vy: -0.08 - Math.random() * 0.14,
      phase: Math.random() * Math.PI * 2,
      speed: 0.018 + Math.random() * 0.022,
    });

    particlesRef.current = [
      ...Array.from({ length: petalCount }, () => makePetal(false)),
      ...Array.from({ length: butterflyCount }, (_, i) => makeButterfly(i)),
      ...Array.from({ length: sparkleCount }, () => makeSparkle()),
    ];

    const drawPetal = (p) => {
      const sprite = spritesRef.current[p.spriteIdx];
      if (!sprite) return;
      const drawSize = sprite.width * p.scale;
      const half = drawSize / 2;
      const flip = Math.max(0.3, Math.abs(Math.cos(p.tilt)));

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(flip, 1);
      ctx.globalAlpha = p.opacity;
      ctx.drawImage(sprite, -half, -half, drawSize, drawSize);
      ctx.restore();
    };

    const drawButterfly = (b) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      const angle = Math.atan2(b.vy, b.vx) * 0.18;
      ctx.rotate(angle);
      const flap = 0.28 + Math.abs(Math.sin(b.wingPhase)) * 0.85;
      ctx.globalAlpha = b.opacity;
      ctx.fillStyle = b.color;

      ctx.beginPath();
      ctx.ellipse(-b.size * 0.65 * flap, -b.size * 0.35, b.size * 0.85 * flap, b.size * 0.55, -0.4, 0, Math.PI * 2);
      ctx.ellipse(-b.size * 0.48 * flap, b.size * 0.35, b.size * 0.58 * flap, b.size * 0.42, 0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(b.size * 0.65 * flap, -b.size * 0.35, b.size * 0.85 * flap, b.size * 0.55, 0.4, 0, Math.PI * 2);
      ctx.ellipse(b.size * 0.48 * flap, b.size * 0.35, b.size * 0.58 * flap, b.size * 0.42, -0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#8C6220";
      ctx.beginPath();
      ctx.ellipse(0, 0, 1.1, b.size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawSparkle = (s) => {
      const alpha = 0.12 + 0.32 * Math.abs(Math.sin(s.phase));
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = colors.sparkle;
      ctx.beginPath();
      ctx.arc(0, 0, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    let rafId = null;
    let isRunning = false;

    const render = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];

        if (p.kind === "petal") {
          p.phase += p.swaySpeed;
          p.x += p.vx + Math.sin(p.phase) * p.swayAmp;
          p.y += p.vy;
          p.rot += p.vRot;
          p.tilt += p.vTilt;

          if (p.isBurst) {
            p.opacity = Math.max(0, p.opacity - 0.0028);
          }

          if (p.y > height + 40 || p.x < -50 || p.x > width + 50 || (p.isBurst && p.opacity <= 0.02)) {
            if (p.isBurst) {
              list.splice(i, 1);
              continue;
            }
            Object.assign(p, makePetal(true));
          }
          drawPetal(p);
        } else if (p.kind === "butterfly") {
          p.wingPhase += p.wingSpeed;
          p.x += p.vx;
          p.y += p.vy + Math.sin(p.wingPhase * 0.25) * 0.28;

          if (p.side === "left") {
            if (p.x < 10) p.vx = Math.abs(p.vx);
            if (p.x > width * 0.22) p.vx = -Math.abs(p.vx);
          } else {
            if (p.x < width * 0.78) p.vx = Math.abs(p.vx);
            if (p.x > width - 10) p.vx = -Math.abs(p.vx);
          }
          if (p.y < height * 0.08) p.vy = Math.abs(p.vy);
          if (p.y > height * 0.92) p.vy = -Math.abs(p.vy);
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

    const startLoop = () => {
      if (isRunning || document.hidden) return;
      isRunning = true;
      rafId = requestAnimationFrame(render);
    };

    const stopLoop = () => {
      isRunning = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [paletteKey, enablePetals, enableButterflies, enableSparkles, density]);

  // Celebratory 44-petal burst shower (capped to prevent unbounded memory growth)
  useEffect(() => {
    if (!burstTrigger || !spritesRef.current.length) return;
    const list = particlesRef.current;
    const currentBursts = list.reduce((acc, p) => (p.isBurst ? acc + 1 : acc), 0);
    const toAdd = Math.max(0, Math.min(44, MAX_BURST_PARTICLES - currentBursts));
    if (toAdd === 0) return;

    const w = window.innerWidth;
    for (let i = 0; i < toAdd; i++) {
      list.push({
        kind: "petal",
        isBurst: true,
        x: w * 0.5 + (Math.random() - 0.5) * 220,
        y: window.innerHeight * 0.36,
        scale: 0.65 + Math.random() * 0.45,
        vx: (Math.random() - 0.5) * 6.5,
        vy: -3.0 + Math.random() * 5.0,
        swayAmp: 1.1,
        swaySpeed: 0.03,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.07,
        tilt: Math.random() * Math.PI * 2,
        vTilt: 0.055,
        opacity: 0.96,
        spriteIdx: i % spritesRef.current.length,
      });
    }
  }, [burstTrigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 transition-opacity duration-700 ${
        coverActive ? "z-[55] opacity-90" : "z-[5] opacity-85"
      }`}
    />
  );
}
