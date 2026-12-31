"use client";

import Link from "next/link";
import { getAllCategories } from "../data/articles";

const categories = getAllCategories();

export default function BlogCat({ activeSlug = "" }) {
  return (
    <div
      role="navigation"
      aria-label="Filter stories by category"
      className="flex flex-wrap items-center gap-2"
    >
      <Link
        href="/category"
        className={`whitespace-nowrap shrink-0 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
          !activeSlug
            ? "border-accent bg-accent text-white dark:border-violet-500 dark:bg-violet-600"
            : "border-hairline text-ink-muted hover:border-ink/30 hover:text-ink"
        }`}
      >
        All
      </Link>
      {categories.map((cat) => {
        const isActive = activeSlug === cat.slug;
        return (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}`}
            className={`whitespace-nowrap shrink-0 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
              isActive
                ? "border-accent bg-accent text-white dark:border-violet-500 dark:bg-violet-600"
                : "border-hairline text-ink-muted hover:border-ink/30 hover:text-ink"
            }`}
          >
            {cat.label}
          </Link>
        );
      })}
    </div>
  );
}
