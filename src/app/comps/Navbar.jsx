"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiChevronDown,
  FiMenu,
  FiSearch,
  FiX,
} from "react-icons/fi";
import ThemeSwitch from "./ThemeSwitch";
import { getAllCategories } from "../data/articles";

const categories = getAllCategories();

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/category", label: "Stories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const catRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setCatOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setCatOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e) {
      if (catRef.current && !catRef.current.contains(e.target)) {
        setCatOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (trimmed) {
      router.push(`/category?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/category");
    }
    setQuery("");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-editorial items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-ink transition-colors hover:text-accent dark:hover:text-violet-400 sm:text-xl"
        >
          <span className="hidden sm:inline">TechGamer Nexus</span>
          <span className="sm:hidden">TGN</span>
        </Link>

        {/* Zone 2: Primary Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center md:flex md:gap-4 lg:gap-7"
        >
          {NAV_LINKS.slice(0, 2).map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-accent dark:text-violet-400"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Categories Dropdown */}
          <div className="relative" ref={catRef}>
            <button
              type="button"
              onClick={() => setCatOpen((prev) => !prev)}
              aria-expanded={catOpen}
              aria-haspopup="menu"
              className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors duration-150 ${
                catOpen || pathname.startsWith("/category/")
                  ? "text-accent dark:text-violet-400"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <span>Categories</span>
              <FiChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  catOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {catOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute left-1/2 top-full mt-4 w-[420px] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-sm border border-hairline bg-surface p-3 shadow-xl shadow-black/5 dark:shadow-black/40"
                >
                  <div className="grid grid-cols-2 gap-0.5">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        role="menuitem"
                        href={`/category/${cat.slug}`}
                        className="flex items-center justify-between rounded-sm px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-surface-elevated hover:text-ink"
                      >
                        <span className="truncate">{cat.label}</span>
                        <span className="ml-2 text-xs tabular-nums text-ink-subtle">
                          {cat.count}
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 border-t border-hairline pt-2">
                    <Link
                      role="menuitem"
                      href="/category"
                      className="block rounded-sm px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-surface-elevated dark:text-violet-400"
                    >
                      Browse all stories
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.slice(2).map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-accent dark:text-violet-400"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Utility Controls */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setCatOpen(false);
            }}
            aria-label={searchOpen ? "Close search" : "Search stories"}
            aria-expanded={searchOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors duration-150 hover:border-ink/30 hover:bg-surface-elevated hover:text-ink"
          >
            {searchOpen ? (
              <FiX className="h-4 w-4" />
            ) : (
              <FiSearch className="h-4 w-4" />
            )}
          </button>

          <ThemeSwitch />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors duration-150 hover:bg-surface-elevated hover:text-ink md:hidden"
          >
            {mobileOpen ? (
              <FiX className="h-4 w-4" />
            ) : (
              <FiMenu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Slide-down Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="border-t border-hairline bg-surface"
          >
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="mx-auto flex max-w-editorial items-center gap-3 px-6 py-3.5 lg:px-10"
            >
              <FiSearch className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
              <label htmlFor="masthead-search" className="sr-only">
                Search articles
              </label>
              <input
                ref={searchInputRef}
                id="masthead-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stories by title, topic, or author..."
                className="flex-1 bg-transparent text-[15px] text-ink placeholder:text-ink-subtle focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 whitespace-nowrap rounded-sm bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="border-t border-hairline bg-surface md:hidden"
          >
            <div className="mx-auto max-w-editorial space-y-1 px-6 py-5">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-sm px-2 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? "text-accent dark:text-violet-400"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="border-t border-hairline pt-2">
                <button
                  type="button"
                  onClick={() => setMobileCatOpen((prev) => !prev)}
                  aria-expanded={mobileCatOpen}
                  className="flex w-full items-center justify-between rounded-sm px-2 py-2.5 text-base font-medium text-ink-muted hover:text-ink"
                >
                  <span>Categories</span>
                  <FiChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${
                      mobileCatOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileCatOpen && (
                  <div className="mt-1 grid grid-cols-2 gap-1 pl-2">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        className="rounded-sm px-2 py-2 text-sm text-ink-muted hover:bg-surface-elevated hover:text-ink"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-hairline pt-4">
                <Link
                  href="/#newsletter"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 w-full items-center justify-center rounded-sm bg-accent text-sm font-semibold text-white transition-colors hover:bg-accent-hover dark:bg-violet-600 dark:hover:bg-violet-500"
                >
                  Subscribe to the dispatch
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
