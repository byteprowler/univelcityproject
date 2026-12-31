"use client";

import { useEffect, useState } from "react";
import { FiCheck, FiArrowRight } from "react-icons/fi";

const STORAGE_KEY = "tgn_newsletter_email";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setSubscribedEmail(saved);
    } catch {
      // Ignore storage access issues in restricted contexts
    }
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setError("Please enter your email address.");
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubscribedEmail(trimmed);
    setEmail("");
    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage access issues
    }
  }

  function handleReset() {
    setSubscribedEmail("");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access issues
    }
  }

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="border-t border-hairline bg-surface"
    >
      <div className="mx-auto max-w-editorial px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-accent dark:text-violet-400">
              The Weekly Dispatch
            </p>
            <h2
              id="newsletter-heading"
              className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              Thoughtful gaming and technology reporting, delivered once a week.
            </h2>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ink-muted">
              No noise, no daily clutter. Every issue brings together standout hardware
              analyses, mobile gaming reviews, and shifts worth paying attention to.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            {subscribedEmail ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-hairline bg-canvas p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-white dark:bg-violet-500">
                    <FiCheck className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-medium text-ink">
                      You&apos;re subscribed
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      We&apos;ve saved <span className="font-medium text-ink">{subscribedEmail}</span>{" "}
                      for the TechGamer Nexus dispatch.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-4 text-xs font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover dark:text-violet-400"
                    >
                      Use a different email
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <label
                  htmlFor="newsletter-email"
                  className="block text-sm font-medium text-ink"
                >
                  Email address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="you@example.com"
                    aria-invalid={error ? "true" : "false"}
                    aria-describedby={error ? "newsletter-error" : "newsletter-note"}
                    className="h-12 flex-1 rounded-sm border border-hairline bg-canvas px-4 text-[15px] text-ink placeholder:text-ink-subtle transition-colors focus:border-accent dark:focus:border-violet-400"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-accent px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover dark:bg-violet-600 dark:hover:bg-violet-500"
                  >
                    <span>Subscribe</span>
                    <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {error ? (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="text-sm text-red-600 dark:text-red-400"
                  >
                    {error}
                  </p>
                ) : (
                  <p id="newsletter-note" className="text-xs text-ink-subtle">
                    Free to read. Saved locally in this browser demo; unsubscribe any time.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
