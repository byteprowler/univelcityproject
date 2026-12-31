import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import ArticleCard from "./comps/ArticleCard";
import AuthorAvatar from "./comps/AuthorAvatar";
import EditorialImage from "./comps/EditorialImage";
import NewsletterSection from "./comps/NewsletterSection";
import {
  articles,
  formatAuthorName,
  formatCategoryLabel,
  formatDate,
  getAllAuthors,
  getArticleSlug,
  getArticlesByDateDesc,
  getCategoryImage,
  getReadingTime,
} from "./data/articles";

function SectionHeader({ title, description, href, linkLabel = "View all" }) {
  return (
    <div className="flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 max-w-[58ch] text-[15px] text-ink-muted">
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-accent transition-colors hover:text-accent-hover dark:text-violet-400"
        >
          <span>{linkLabel}</span>
          <FiArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const sortedArticles = getArticlesByDateDesc();

  // Feature lead story: rich gaming & esports anchor
  const leadStory =
    articles.find((a) => a.category === "Battle-Royale-Games") || sortedArticles[0];
  const editorPicks = [
    articles.find((a) => a.category === "Mobile-Gaming"),
    articles.find((a) => a.category === "Cyber-Technology"),
    articles.find((a) => a.category === "iPhone"),
  ].filter(Boolean);

  // Latest stories ordered newest-first, excluding the hero lead
  const latestStories = sortedArticles
    .filter((a) => a.id !== leadStory.id)
    .slice(0, 6);

  // Curated topic desks based on existing content
  const gamingStories = articles.filter((a) =>
    ["Mobile-Gaming", "Battle-Royale-Games", "eSports", "Sports"].includes(a.category)
  );
  const mobileStories = articles.filter((a) =>
    ["Mobile-Tech", "iPhone", "Samsung"].includes(a.category)
  );
  const techCultureStories = articles.filter((a) =>
    ["Cyber-Security", "Cyber-Technology", "Marketing", "E-Commerce", "Fashion"].includes(
      a.category
    )
  );

  const featuredAuthors = getAllAuthors().slice(0, 6);

  return (
    <div>
      {/* Cinematic Featured-Story Hero */}
      <section aria-label="Featured story" className="border-b border-hairline">
        <div className="mx-auto max-w-editorial px-6 py-10 lg:px-10 lg:py-14">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Lead Feature */}
            <article className="group flex flex-col lg:col-span-8">
              <Link
                href={`/blog/${getArticleSlug(leadStory.title)}`}
                className="relative flex h-full flex-col overflow-hidden rounded-sm bg-surface-elevated sm:block"
              >
                <EditorialImage
                  src={getCategoryImage(leadStory.category)}
                  alt={leadStory.title}
                  fallbackLabel={formatCategoryLabel(leadStory.category)}
                  aspectClass="aspect-[16/10] sm:aspect-[16/9] lg:h-full lg:min-h-[460px]"
                  className="lg:h-full"
                  imgClassName="group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  priority
                />
                <div
                  className="pointer-events-none hidden bg-gradient-to-t from-black/85 via-black/40 to-transparent sm:absolute sm:inset-0 sm:block"
                  aria-hidden="true"
                />
                <div className="border-x border-b border-hairline bg-surface p-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:border-0 sm:bg-transparent sm:p-8 lg:p-10">
                  <div className="mb-3 flex flex-wrap items-center gap-x-2.5 text-xs font-medium text-ink-subtle sm:text-white/85">
                    <span className="text-accent dark:text-violet-400 sm:text-violet-300">
                      {formatCategoryLabel(leadStory.category)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={leadStory.date}>
                      {formatDate(leadStory.date)}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{getReadingTime(leadStory)}</span>
                  </div>
                  <h1 className="max-w-2xl font-display text-2xl font-medium leading-[1.15] tracking-tight text-ink sm:text-4xl sm:text-white lg:text-5xl">
                    {leadStory.title}
                  </h1>
                  <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-ink-muted sm:text-white/85">
                    {leadStory.introduction}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-ink sm:text-white">
                      <AuthorAvatar author={leadStory.author} size="xs" />
                      <span>{formatAuthorName(leadStory.author)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-transform duration-150 group-hover:translate-x-0.5 dark:text-violet-400 sm:text-violet-300">
                      <span>Read feature</span>
                      <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>

            {/* Editor's Picks Rail */}
            <aside
              aria-label="Editor's picks"
              className="flex flex-col justify-between lg:col-span-4 lg:border-l lg:border-hairline lg:pl-10"
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-hairline pb-3">
                  <h2 className="font-sans text-xs font-semibold tracking-wide text-ink">
                    Editor&apos;s Picks
                  </h2>
                  <Link
                    href="/category"
                    className="text-xs font-medium text-ink-subtle transition-colors hover:text-accent dark:hover:text-violet-400"
                  >
                    All stories
                  </Link>
                </div>
                <div>
                  {editorPicks.map((article) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      variant="compact"
                    />
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Latest Stories */}
      <section aria-labelledby="latest-heading" className="mx-auto max-w-editorial px-6 py-16 lg:px-10 lg:py-20">
        <SectionHeader
          title="Latest Stories"
          description="Recent dispatches from our gaming, hardware, and digital culture desks."
          href="/category"
          linkLabel="Browse archive"
        />
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {latestStories.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Gaming & eSports Section */}
      <section
        aria-labelledby="gaming-heading"
        className="border-t border-hairline bg-surface"
      >
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-10 lg:py-20">
          <SectionHeader
            title="Gaming & eSports"
            description="Reviews, tournament coverage, and deep dives into competitive play."
            href="/category/eSports"
            linkLabel="More gaming"
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            {gamingStories[0] && (
              <div className="lg:col-span-6">
                <ArticleCard article={gamingStories[0]} />
              </div>
            )}
            <div className="lg:col-span-6 lg:border-l lg:border-hairline lg:pl-10">
              {gamingStories.slice(1).map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="compact"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile & Devices Section */}
      <section
        aria-labelledby="mobile-heading"
        className="border-t border-hairline"
      >
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-10 lg:py-20">
          <SectionHeader
            title="Mobile & Devices"
            description="Flagship smartphone comparisons, ecosystem updates, and hardware analysis."
            href="/category/Mobile-Tech"
            linkLabel="More devices"
          />
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {mobileStories.slice(0, 3).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          {mobileStories.length > 3 && (
            <div className="mt-12 border-t border-hairline pt-8">
              <p className="mb-5 font-sans text-xs font-semibold tracking-wide text-ink-subtle">
                Also from Mobile & Devices
              </p>
              <div className="grid gap-8 md:grid-cols-2">
                {mobileStories.slice(3).map((article) => (
                  <article key={article.id} className="group border-b border-hairline pb-6 md:border-b-0 md:pb-0">
                    <Link href={`/blog/${getArticleSlug(article.title)}`} className="block">
                      <div className="mb-1.5 flex flex-wrap items-center gap-x-2 text-xs text-ink-subtle">
                        <span className="font-medium text-accent dark:text-violet-400">
                          {formatCategoryLabel(article.category)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={article.date}>{formatDate(article.date, { month: "short", day: "numeric", year: "numeric" })}</time>
                        <span aria-hidden="true">·</span>
                        <span>{getReadingTime(article)}</span>
                      </div>
                      <h3 className="font-display text-xl font-medium leading-snug tracking-tight text-ink transition-colors group-hover:text-accent dark:group-hover:text-violet-400">
                        {article.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                        {article.introduction}
                      </p>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Technology, Security & Culture */}
      <section
        aria-labelledby="tech-heading"
        className="border-t border-hairline bg-surface"
      >
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-10 lg:py-20">
          <SectionHeader
            title="Technology & Digital Culture"
            description="Cybersecurity guidance, emerging platforms, AI in marketing, and modern commerce."
            href="/category/Cyber-Technology"
            linkLabel="More technology"
          />
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {techCultureStories.slice(0, 3).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          {techCultureStories.length > 3 && (
            <div className="mt-12 border-t border-hairline pt-8">
              {techCultureStories.slice(3).map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="horizontal"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contributors Strip */}
      <section
        aria-labelledby="contributors-heading"
        className="border-t border-hairline"
      >
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-10 lg:py-20">
          <SectionHeader
            title="Our Contributors"
            description="Writers, analysts, and gamers covering the intersection of hardware and play."
            href="/about"
            linkLabel="Meet the team"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredAuthors.map((author) => (
              <Link
                key={author.author}
                href={`/blogauthor/${author.slug}`}
                className="group flex items-center gap-4 border-b border-hairline pb-6 transition-colors hover:border-accent/40 dark:hover:border-violet-400/40"
              >
                <AuthorAvatar author={author.author} size="lg" />
                <div className="min-w-0">
                  <h3 className="truncate font-display text-lg font-medium text-ink transition-colors group-hover:text-accent dark:group-hover:text-violet-400">
                    {author.name}
                  </h3>
                  <p className="mt-0.5 truncate text-sm text-ink-muted">
                    {author.spec}
                  </p>
                  <p className="mt-1 text-xs text-ink-subtle tabular-nums">
                    {author.count} {author.count === 1 ? "story" : "stories"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Dispatch */}
      <NewsletterSection />
    </div>
  );
}
