"use client";

import { useState } from "react";
import Image from "next/image";

export default function EditorialImage({
  src,
  alt,
  fallbackLabel = "TGN",
  aspectClass = "aspect-[16/10]",
  className = "",
  imgClassName = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  priority = false,
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-surface-elevated via-surface to-violet-950/15 dark:to-violet-950/40 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-xl font-medium tracking-tight text-ink-subtle">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-surface-elevated ${aspectClass} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onError={() => setFailed(true)}
        className={`object-cover transition-transform duration-500 ease-out ${imgClassName}`}
      />
    </div>
  );
}
