import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-editorial flex-col items-center justify-center px-6 py-24 text-center lg:px-10">
      <p className="text-xs font-semibold tracking-wide text-accent dark:text-violet-400">
        404
      </p>
      <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink-muted">
        The story or section you&apos;re looking for may have moved or no longer exists.
        Explore our latest coverage from the homepage or browse the archive.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-sm bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover dark:bg-violet-600 dark:hover:bg-violet-500"
        >
          <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
        <Link
          href="/category"
          className="inline-flex h-11 items-center rounded-sm border border-hairline px-6 text-sm font-medium text-ink transition-colors hover:bg-surface-elevated"
        >
          Browse archive
        </Link>
      </div>
    </section>
  );
}
