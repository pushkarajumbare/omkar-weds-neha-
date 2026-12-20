import { useCallback, useEffect, useRef, useState } from "react";

interface AudioOptions {
  src: string;
  volume?: number;
  enabled?: boolean;
  fallbackSynthChimes?: boolean;
}

/**
 * Persistent root-level ambient audio controller:
 *  - Attempts autoplay on initial mount.
 *  - Unlocks cleanly on "TAP TO OPEN" or first passive user gesture.
 *  - Strictly respects userTurnedOffRef so manual OFF NEVER restarts on scroll/tap.
 *  - Pauses smoothly on tab hide & resumes on return only if user didn't turn it off.
 *  - Fades volume gently from 0 -> targetVolume over ~1 second.
 *  - Falls back to ultra-soft synthesized chimes ONLY if audio src fails or is missing.
 */
export function useAmbientAudio({
  src,
  volume = 0.35,
  enabled = true,
  fallbackSynthChimes = true,
}: AudioOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const userTurnedOffRef = useRef(false);
  const useFallbackRef = useRef(!src);
  const chimeTimerRef = useRef<number | null>(null);
  const synthCtxRef = useRef<AudioContext | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);

  const clearFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeTo = useCallback(
    (audio: HTMLAudioElement, targetVol: number, durationMs = 950) => {
      clearFade();
      const startVol = audio.volume;
      const startTime = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * t));
        if (t < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
        }
      };
      fadeRafRef.current = requestAnimationFrame(step);
    },
    [clearFade]
  );

  const stopChimes = useCallback(() => {
    if (chimeTimerRef.current !== null) {
      window.clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }
  }, []);

  const startChimes = useCallback(() => {
    if (!fallbackSynthChimes || chimeTimerRef.current !== null) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!synthCtxRef.current) synthCtxRef.current = new AudioCtx();
      const ctx = synthCtxRef.current;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});

      const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 493.88];
      let idx = 0;
      const playNote = () => {
        if (userTurnedOffRef.current || document.hidden) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = notes[idx % notes.length];
        idx += 1;
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 2.5);
      };
      playNote();
      chimeTimerRef.current = window.setInterval(playNote, 2600);
      setIsPlaying(true);
    } catch {
      // Ignore if AudioContext unavailable
    }
  }, [fallbackSynthChimes]);

  const attemptPlay = useCallback(
    async (forceEvenIfUserOff = false) => {
      if (!enabled) return false;
      if (!forceEvenIfUserOff && userTurnedOffRef.current) return false;

      if (useFallbackRef.current || !src) {
        startChimes();
        return true;
      }

      const audio = audioRef.current;
      if (!audio) return false;

      try {
        audio.muted = false;
        if (audio.paused) {
          audio.volume = 0;
        }
        await audio.play();
        fadeTo(audio, volume, 1000);
        setIsPlaying(true);
        return true;
      } catch {
        // Browser blocked unmuted autoplay; wait for next user gesture
        return false;
      }
    },
    [enabled, fadeTo, src, startChimes, volume]
  );

  const pauseAudio = useCallback(() => {
    clearFade();
    stopChimes();
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setIsPlaying(false);
  }, [clearFade, stopChimes]);

  const toggleMusic = useCallback(() => {
    if (isPlaying) {
      userTurnedOffRef.current = true;
      pauseAudio();
    } else {
      userTurnedOffRef.current = false;
      attemptPlay(true);
    }
  }, [attemptPlay, isPlaying, pauseAudio]);

  const unlockAndPlay = useCallback(() => {
    if (userTurnedOffRef.current) return;
    attemptPlay();
  }, [attemptPlay]);

  // Initial autoplay attempt + one-time passive unlock listener
  useEffect(() => {
    if (!enabled) return;

    attemptPlay();

    const onGesture = () => {
      if (userTurnedOffRef.current) {
        cleanup();
        return;
      }
      attemptPlay().then((started) => {
        if (started) cleanup();
      });
    };

    const events: Array<keyof WindowEventMap> = [
      "pointerdown",
      "touchstart",
      "click",
      "keydown",
    ];
    events.forEach((ev) => window.addEventListener(ev, onGesture, { passive: true }));

    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, onGesture));
    };

    return () => {
      cleanup();
      clearFade();
      stopChimes();
    };
  }, [attemptPlay, clearFade, enabled, stopChimes]);

  // Pause when tab/app goes into background, resume on return ONLY if user hasn't turned it off
  useEffect(() => {
    if (!enabled) return;
    const onVisibility = () => {
      if (document.hidden) {
        pauseAudio();
      } else if (!userTurnedOffRef.current) {
        attemptPlay();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [attemptPlay, enabled, pauseAudio]);

  const handleAudioError = useCallback(() => {
    useFallbackRef.current = true;
    if (!userTurnedOffRef.current && fallbackSynthChimes) {
      startChimes();
    } else {
      setIsPlaying(false);
    }
  }, [fallbackSynthChimes, startChimes]);

  return {
    audioRef,
    isPlaying,
    toggleMusic,
    unlockAndPlay,
    handleAudioError,
  };
}
