"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiArrowLeft, FiCheck, FiLink2 } from "react-icons/fi";
import ArticleCard from "@/app/comps/ArticleCard";
import AuthorAvatar from "@/app/comps/AuthorAvatar";
import EditorialImage from "@/app/comps/EditorialImage";
import NewsletterSection from "@/app/comps/NewsletterSection";
import {
  articles,
  formatAuthorName,
  formatCategoryLabel,
  formatDate,
  getArticleImage,
  getArticleSlug,
  getAuthorSlug,
  getReadingTime,
} from "@/app/data/articles";

export default function BlogArticlePage({ params }) {
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const decodedId = (() => {
    try {
      return decodeURIComponent(params.id || "");
    } catch {
      return params.id || "";
    }
  })();

  const blogpost = articles.find(
    (post) => getArticleSlug(post.title) === decodedId
  );

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (!blogpost) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-editorial flex-col items-center justify-center px-6 py-24 text-center lg:px-10">
        <p className="text-xs font-semibold text-accent dark:text-violet-400">
          Article unavailable
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink">
          We couldn&apos;t find that story
        </h1>
        <p className="mt-3 max-w-[46ch] text-[15px] text-ink-muted">
          This article URL may be incorrect or outdated. Browse our full archive to
          discover the latest gaming and technology reporting.
        </p>
        <Link
          href="/category"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-sm bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover dark:bg-violet-600 dark:hover:bg-violet-500"
        >
          <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Browse all stories</span>
        </Link>
      </section>
    );
  }

  const categoryLabel = formatCategoryLabel(blogpost.category);
  const authorName = formatAuthorName(blogpost.author);
  const authorHref = `/blogauthor/${getAuthorSlug(blogpost.author)}`;
  const readTime = getReadingTime(blogpost);
  const formattedDate = formatDate(blogpost.date);

  const sameCategory = articles.filter(
    (article) =>
      article.category === blogpost.category && article.id !== blogpost.id
  );
  const fallbackRelated = articles
    .filter(
      (article) =>
        article.id !== blogpost.id &&
        !sameCategory.some((item) => item.id === article.id)
    )
    .slice(0, Math.max(0, 3 - sameCategory.length));
  const relatedStories = [...sameCategory, ...fallbackRelated].slice(0, 3);

  return (
    <div>
      {/* Subtle reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-16 z-30 h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full bg-accent transition-[width] duration-75 dark:bg-violet-400"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="mx-auto max-w-editorial px-6 pb-20 pt-10 lg:px-10 lg:pt-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mx-auto mb-8 flex max-w-3xl items-center gap-2 text-xs text-ink-subtle"
        >
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/category/${blogpost.category}`}
            className="transition-colors hover:text-accent dark:hover:text-violet-400"
          >
            {categoryLabel}
          </Link>
        </nav>

        {/* Article Header */}
        <header className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-x-2.5 text-xs font-medium text-ink-subtle">
            <Link
              href={`/category/${blogpost.category}`}
              className="text-accent transition-colors hover:text-accent-hover dark:text-violet-400"
            >
              {categoryLabel}
            </Link>
            <span aria-hidden="true">·</span>
            <time dateTime={blogpost.date}>{formattedDate}</time>
            <span aria-hidden="true">·</span>
            <span>{readTime}</span>
          </div>

          <h1 className="font-display text-3xl font-medium leading-[1.12] tracking-tight text-ink sm:text-5xl">
            {blogpost.title}
          </h1>

          <p className="mx-auto mt-5 max-w-[60ch] text-lg leading-relaxed text-ink-muted">
            {blogpost.introduction}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-hairline py-4 text-left">
            <Link
              href={authorHref}
              className="group inline-flex items-center gap-3"
            >
              <AuthorAvatar author={blogpost.author} size="sm" />
              <div>
                <p className="text-sm font-medium text-ink transition-colors group-hover:text-accent dark:group-hover:text-violet-400">
                  {authorName}
                </p>
                <p className="text-xs text-ink-subtle">
                  {blogpost.authSpec || "TechGamer Nexus Contributor"}
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-hairline px-3.5 text-xs font-medium text-ink-muted transition-colors hover:border-ink/30 hover:bg-surface-elevated hover:text-ink"
            >
              {copied ? (
                <>
                  <FiCheck className="h-3.5 w-3.5 text-accent dark:text-violet-400" />
                  <span>Link copied</span>
                </>
              ) : (
                <>
                  <FiLink2 className="h-3.5 w-3.5" />
                  <span>Copy link</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Cover Photography */}
        <figure className="mx-auto mt-10 max-w-5xl">
          <EditorialImage
            src={getArticleImage(blogpost)}
            alt={blogpost.title}
            fallbackLabel={categoryLabel}
            aspectClass="aspect-[16/9]"
            className="rounded-sm"
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority
          />
          <figcaption className="mt-3 text-center text-xs text-ink-subtle">
            {categoryLabel} · TechGamer Nexus archive
          </figcaption>
        </figure>

        {/* Article Reading Column */}
        <div className="mx-auto mt-12 max-w-prose">
          <div className="space-y-6 text-[17px] leading-[1.82] text-ink/90">
            {blogpost.description.map((para, index) => (
              <p
                key={index}
                className={index === 0 ? "editorial-dropcap" : undefined}
              >
                {para}
              </p>
            ))}
          </div>

          {blogpost.quote && (
            <blockquote className="my-12 border-y border-hairline py-8 text-center">
              <p className="font-display text-2xl font-normal italic leading-snug text-ink sm:text-[26px]">
                &ldquo;{blogpost.quote}&rdquo;
              </p>
              <footer className="mt-3 text-xs font-medium text-ink-subtle">
                — {authorName}
              </footer>
            </blockquote>
          )}

          {/* Author Bio Box */}
          <div className="mt-14 border-t border-hairline pt-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <Link href={authorHref} className="shrink-0">
                <AuthorAvatar author={blogpost.author} size="lg" />
              </Link>
              <div>
                <p className="text-xs font-medium text-ink-subtle">
                  Written by
                </p>
                <Link
                  href={authorHref}
                  className="mt-0.5 inline-block font-display text-xl font-medium text-ink transition-colors hover:text-accent dark:hover:text-violet-400"
                >
                  {authorName}
                </Link>
                {blogpost.authSpec && (
                  <p className="text-sm text-ink-muted">{blogpost.authSpec}</p>
                )}
                {(blogpost.authBio || blogpost.authIntro) && (
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                    {blogpost.authBio || blogpost.authIntro}
                  </p>
                )}
                <Link
                  href={authorHref}
                  className="mt-4 inline-block text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover dark:text-violet-400"
                >
                  More stories by {authorName}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Stories */}
      {relatedStories.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="border-t border-hairline bg-surface"
        >
          <div className="mx-auto max-w-editorial px-6 py-16 lg:px-10 lg:py-20">
            <div className="flex items-end justify-between border-b border-hairline pb-5">
              <h2
                id="related-heading"
                className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl"
              >
                {sameCategory.length > 0 ? "Related Stories" : "More from TGN"}
              </h2>
              <Link
                href="/category"
                className="text-sm font-medium text-accent transition-colors hover:text-accent-hover dark:text-violet-400"
              >
                View archive
              </Link>
            </div>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {relatedStories.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection />
    </div>
  );
}
