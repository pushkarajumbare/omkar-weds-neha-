import { useState } from "react";
import { Heart } from "lucide-react";

interface RoyalImageProps {
  src: string;
  alt: string;
  className?: string;
  grayscale?: boolean;
  loading?: "eager" | "lazy";
}

/**
 * Displays a real couple photograph cleanly with face-safe object-top framing,
 * falling back to a soft champagne/blush card only if loading genuinely fails.
 */
export function RoyalImage({
  src,
  alt,
  className = "",
  grayscale = false,
  loading = "lazy",
}: RoyalImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#FFFDF7] via-[#FBF0E8] to-[#F3E2D4] px-3 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Heart className="h-6 w-6 opacity-50" style={{ color: "var(--gold-deep)" }} />
        <span
          className="mt-2 font-royal-heading text-xs italic opacity-75"
          style={{ color: "var(--text-muted)" }}
        >
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover object-top transition-transform duration-700 ${
        grayscale ? "grayscale contrast-[1.06] sepia-[0.14]" : ""
      } ${className}`}
    />
  );
}
