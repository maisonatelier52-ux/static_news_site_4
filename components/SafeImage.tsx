"use client";

import { useState } from "react";
import Image from "next/image";

interface SafeImageProps {
  src: string;
  alt: string;
  category?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}

/** Deterministic hash so the same category always gets the same accent tone. */
function toneFor(seed: string): { from: string; to: string } {
  const tones: Array<{ from: string; to: string }> = [
    { from: "#7a1620", to: "#2c0d10" },
    { from: "#1f2d3d", to: "#0b1119" },
    { from: "#6b4423", to: "#2a1a0d" },
    { from: "#2f4a3d", to: "#12211a" },
    { from: "#3a3352", to: "#16131f" },
    { from: "#7a4a1f", to: "#2a1a0a" },
  ];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return tones[hash % tones.length];
}

export default function SafeImage({
  src,
  alt,
  category,
  sizes = "100vw",
  className = "",
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    const tone = toneFor(category || alt || src);
    return (
      <div
        className={`flex items-end justify-start ${className}`}
        style={{
          background: `linear-gradient(135deg, ${tone.from}, ${tone.to})`,
        }}
        aria-hidden="true"
      >
        {category && (
          <span className="m-3 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-white/70">
            {category}
          </span>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
