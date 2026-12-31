"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiChevronDown, FiSearch, FiX } from "react-icons/fi";
import ArticleCard from "../comps/ArticleCard";
import NewsletterSection from "../comps/NewsletterSection";
import {
  articles,
  formatAuthorName,
  formatCategoryLabel,
  getAllCategories,
} from "../data/articles";

const categories = getAllCategories();

function CategoryArchiveInner() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [search, setSearch] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    setSearch(searchParams.get("q") || "");
  }, [searchParams]);

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = articles.filter((article) => {
      const matchesCat =
        selectedCategory === "all" || article.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.introduction.toLowerCase().includes(q) ||
        formatCategoryLabel(article.category).toLowerCase().includes(q) ||
        formatAuthorName(article.author).toLowerCase().includes(q)
      );
    });

    if (sortBy === "title") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...list].sort((a, b) => {
      const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
      return diff !== 0 ? diff : b.id - a.id;
    });
  }, [search, selectedCategory, sortBy]);

  return (
    <div>
      <section className="mx-auto max-w-editorial px-6 py-14 lg:px-10 lg:py-20">
        <header className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-accent dark:text-violet-400">
            Archive
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            All Stories
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-muted">
            Browse every feature, review, and report published on TechGamer Nexus.
            Filter by topic or search by keyword, title, or writer.
          </p>
        </header>

        {/* Search & Sort Controls */}
        <div className="mt-10 flex flex-col gap-4 border-y border-hairline py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-lg">
            <FiSearch
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
              aria-hidden="true"
            />
            <label htmlFor="archive-search" className="sr-only">
              Search stories
            </label>
            <input
              id="archive-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search titles, categories, or authors..."
              className="h-11 w-full rounded-sm border border-hairline bg-surface pl-10 pr-10 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:border-accent dark:focus:border-violet-400"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-subtle hover:bg-surface-elevated hover:text-ink"
              >
                <FiX className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs tabular-nums text-ink-subtle">
              {filteredArticles.length}{" "}
              {filteredArticles.length === 1 ? "story" : "stories"}
            </span>
            <label htmlFor="archive-sort" className="sr-only">
              Sort stories
            </label>
            <div className="relative">
              <select
                id="archive-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-11 appearance-none rounded-sm border border-hairline bg-surface pl-3.5 pr-9 text-sm text-ink transition-colors hover:border-ink/30 focus:border-accent dark:focus:border-violet-400"
              >
                <option value="newest">Newest first</option>
                <option value="title">Title (A–Z)</option>
              </select>
              <FiChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter by topic"
          className="mt-6 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`whitespace-nowrap shrink-0 rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              selectedCategory === "all"
                ? "border-accent bg-accent text-white dark:border-violet-500 dark:bg-violet-600"
                : "border-hairline text-ink-muted hover:border-ink/30 hover:text-ink"
            }`}
          >
            All ({articles.length})
          </button>
          {categories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`whitespace-nowrap shrink-0 rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-accent bg-accent text-white dark:border-violet-500 dark:bg-violet-600"
                    : "border-hairline text-ink-muted hover:border-ink/30 hover:text-ink"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Results */}
        {filteredArticles.length === 0 ? (
          <div className="my-16 border border-hairline bg-surface px-6 py-16 text-center">
            <h2 className="font-display text-2xl font-medium text-ink">
              No stories match your search
            </h2>
            <p className="mx-auto mt-2 max-w-[44ch] text-sm text-ink-muted">
              Try a broader keyword or clear your filters to view all published articles.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("all");
              }}
              className="mt-6 inline-flex h-10 items-center rounded-sm bg-accent px-5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover dark:bg-violet-600 dark:hover:bg-violet-500"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </section>

      <NewsletterSection />
    </div>
  );
}

export default function CategoryPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-editorial px-6 py-20 text-sm text-ink-muted lg:px-10">
          Loading archive…
        </div>
      }
    >
      <CategoryArchiveInner />
    </Suspense>
  );
}
