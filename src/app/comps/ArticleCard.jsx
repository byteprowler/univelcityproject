"use client";

import Link from "next/link";
import EditorialImage from "./EditorialImage";
import {
  formatAuthorName,
  formatCategoryLabel,
  formatDate,
  getArticleImage,
  getArticleSlug,
  getReadingTime,
} from "../data/articles";

export default function ArticleCard({
  article,
  variant = "standard",
  showExcerpt = true,
  priority = false,
}) {
  const href = `/blog/${getArticleSlug(article.title)}`;
  const categoryLabel = formatCategoryLabel(article.category);
  const authorName = formatAuthorName(article.author);
  const dateLabel = formatDate(article.date, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const readTime = getReadingTime(article);
  const imageSrc = getArticleImage(article);

  if (variant === "compact") {
    return (
      <article className="group border-b border-hairline py-5 first:pt-0 last:border-b-0 last:pb-0">
        <Link href={href} className="grid grid-cols-[1fr_92px] items-start gap-4">
          <div className="min-w-0">
            <div className="mb-1.5 flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle">
              <span className="font-medium text-accent dark:text-violet-400">
                {categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.date}>{dateLabel}</time>
            </div>
            <h3 className="font-display text-lg font-medium leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-accent dark:group-hover:text-violet-400">
              {article.title}
            </h3>
            <p className="mt-1.5 text-xs text-ink-subtle">
              By {authorName} <span aria-hidden="true">·</span> {readTime}
            </p>
          </div>
          <EditorialImage
            src={imageSrc}
            alt={article.title}
            fallbackLabel={categoryLabel}
            aspectClass="aspect-square"
            className="rounded-sm"
            imgClassName="group-hover:scale-105"
            sizes="92px"
          />
        </Link>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group border-b border-hairline py-7 first:pt-0 last:border-b-0 last:pb-0">
        <Link
          href={href}
          className="grid items-center gap-6 sm:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]"
        >
          <EditorialImage
            src={imageSrc}
            alt={article.title}
            fallbackLabel={categoryLabel}
            aspectClass="aspect-[16/10]"
            className="rounded-sm"
            imgClassName="group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, 260px"
            priority={priority}
          />
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle">
              <span className="font-medium text-accent dark:text-violet-400">
                {categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.date}>{dateLabel}</time>
              <span aria-hidden="true">·</span>
              <span>{readTime}</span>
            </div>
            <h3 className="font-display text-2xl font-medium leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-accent dark:group-hover:text-violet-400">
              {article.title}
            </h3>
            {showExcerpt && (
              <p className="mt-2.5 line-clamp-2 max-w-[60ch] text-[15px] leading-relaxed text-ink-muted">
                {article.introduction}
              </p>
            )}
            <p className="mt-3 text-xs font-medium text-ink-subtle">
              By {authorName}
            </p>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col">
      <Link href={href} className="flex h-full flex-col">
        <EditorialImage
          src={imageSrc}
          alt={article.title}
          fallbackLabel={categoryLabel}
          aspectClass="aspect-[16/10]"
          className="rounded-sm"
          imgClassName="group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
        />
        <div className="mt-4 flex flex-1 flex-col">
          <div className="mb-2 flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle">
            <span className="font-medium text-accent dark:text-violet-400">
              {categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.date}>{dateLabel}</time>
          </div>
          <h3 className="font-display text-xl font-medium leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-accent dark:group-hover:text-violet-400 sm:text-[22px]">
            {article.title}
          </h3>
          {showExcerpt && (
            <p className="mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-ink-muted">
              {article.introduction}
            </p>
          )}
          <div className="mt-auto pt-4 text-xs text-ink-subtle">
            <span>By {authorName}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{readTime}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
