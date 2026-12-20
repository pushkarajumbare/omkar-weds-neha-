import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface MusicPlayerProps {
  available: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

/**
 * Floating bottom-right music control.
 * Stays gracefully hidden when no audio file is configured or if the audio fails to load.
 * Never overlaps primary header navigation or page actions.
 */
export function MusicPlayer({
  available,
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
}: MusicPlayerProps) {
  const { t } = useLanguage();

  if (!available) return null;

  const statusText = !isPlaying
    ? t.music.pausedStatus
    : isMuted
      ? t.music.mutedStatus
      : t.music.playingStatus;

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full border border-[#c7ab7a]/65 bg-[#fffdfb]/95 p-1.5 shadow-[0_14px_32px_-12px_rgba(114,54,69,0.34)] backdrop-blur-md sm:bottom-6 sm:right-6"
      role="region"
      aria-label={statusText}
    >
      <span className="hidden items-center gap-2 pl-2.5 pr-1 text-[11px] font-medium text-[#6b5954] sm:inline-flex">
        {isPlaying && !isMuted ? (
          <span className="flex h-3.5 items-end gap-[2px] text-[#8c4656]" aria-hidden="true">
            <span className="eq-bar" style={{ animationDelay: '0s' }} />
            <span className="eq-bar" style={{ animationDelay: '0.25s' }} />
            <span className="eq-bar" style={{ animationDelay: '0.45s' }} />
          </span>
        ) : (
          <Music className="h-3.5 w-3.5 text-[#b99962]" aria-hidden="true" />
        )}
        <span>{statusText}</span>
      </span>

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? t.music.unmute : t.music.mute}
        aria-pressed={isMuted}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c7ab7a]/40 bg-[#fdf6f3] text-[#7c3d4c] transition-colors hover:bg-[#f6e6e4]"
      >
        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>

      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? t.music.pause : t.music.play}
        aria-pressed={isPlaying}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#984f5f] to-[#7c3d4c] text-[#fffdfb] shadow-sm transition-transform hover:scale-105 active:scale-95"
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
      </button>
    </div>
  );
}
