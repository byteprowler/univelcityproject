"use client";

import { useState } from "react";
import Image from "next/image";
import {
  formatAuthorName,
  getAuthorImage,
  getAuthorInitials,
} from "../data/articles";

export default function AuthorAvatar({ author, size = "md", className = "" }) {
  const [failed, setFailed] = useState(false);
  const src = getAuthorImage(author);
  const name = formatAuthorName(author);
  const initials = getAuthorInitials(author);

  const sizeMap = {
    xs: "h-7 w-7 text-[11px]",
    sm: "h-9 w-9 text-xs",
    md: "h-12 w-12 text-sm",
    lg: "h-20 w-20 text-xl",
    xl: "h-32 w-32 text-3xl",
  };

  const pixelMap = {
    xs: 28,
    sm: 36,
    md: 48,
    lg: 80,
    xl: 128,
  };

  const dimensions = sizeMap[size] || sizeMap.md;
  const px = pixelMap[size] || pixelMap.md;

  if (!src || failed) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-surface-elevated font-display font-semibold text-ink-muted ring-1 ring-hairline ${dimensions} ${className}`}
        aria-hidden="true"
      >
        {initials}
      </span>
    );
  }

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-full bg-surface-elevated ring-1 ring-hairline ${dimensions} ${className}`}
    >
      <Image
        src={src}
        alt={name}
        width={px}
        height={px}
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    </span>
  );
}
