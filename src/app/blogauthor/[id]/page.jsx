import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import ArticleCard from "@/app/comps/ArticleCard";
import AuthorAvatar from "@/app/comps/AuthorAvatar";
import NewsletterSection from "@/app/comps/NewsletterSection";
import {
  articles,
  formatAuthorName,
  getAllAuthors,
  getAuthorSlug,
} from "@/app/data/articles";

export default function AuthorProfilePage({ params }) {
  const decodedId = (() => {
    try {
      return decodeURIComponent(params.id || "");
    } catch {
      return params.id || "";
    }
  })();

  const authorRecord = getAllAuthors().find(
    (entry) => getAuthorSlug(entry.author) === decodedId
  );

  if (!authorRecord) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-editorial flex-col items-center justify-center px-6 py-24 text-center lg:px-10">
        <p className="text-xs font-semibold text-accent dark:text-violet-400">
          Contributor unavailable
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink">
          Author profile not found
        </h1>
        <Link
          href="/about"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-sm bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover dark:bg-violet-600 dark:hover:bg-violet-500"
        >
          <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Meet all contributors</span>
        </Link>
      </section>
    );
  }

  const authorStories = articles.filter(
    (article) => article.author === authorRecord.author
  );
  const authorName = formatAuthorName(authorRecord.author);

  return (
    <div>
      <section className="mx-auto max-w-editorial px-6 py-12 lg:px-10 lg:py-16">
        <Link
          href="/about"
          className="mb-10 inline-flex items-center gap-1.5 text-xs font-medium text-ink-subtle transition-colors hover:text-ink"
        >
          <FiArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Contributors</span>
        </Link>

        <header className="grid items-start gap-8 border-b border-hairline pb-14 md:grid-cols-[auto_1fr] md:gap-12">
          <AuthorAvatar author={authorRecord.author} size="xl" />
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-accent dark:text-violet-400">
              {authorRecord.spec}
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              {authorName}
            </h1>
            {(authorRecord.bio || authorRecord.intro) && (
              <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">
                {authorRecord.bio || authorRecord.intro}
              </p>
            )}
            {authorRecord.quote && (
              <blockquote className="mt-6 border-t border-hairline pt-5 font-display text-lg italic text-ink">
                &ldquo;{authorRecord.quote}&rdquo;
              </blockquote>
            )}
            <p className="mt-5 text-xs tabular-nums text-ink-subtle">
              {authorStories.length}{" "}
              {authorStories.length === 1 ? "published story" : "published stories"}
            </p>
          </div>
        </header>

        <div className="mt-14">
          <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
            Stories by {authorName}
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {authorStories.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
