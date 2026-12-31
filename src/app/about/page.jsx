import Link from "next/link";
import { FiArrowRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import AuthorAvatar from "../comps/AuthorAvatar";
import ContactForm from "../comps/ContactForm";
import EditorialImage from "../comps/EditorialImage";
import { getAllAuthors } from "../data/articles";

const PILLARS = [
  {
    index: "01",
    title: "Gaming & Competitive Play",
    copy: "Clear-eyed reviews, tournament breakdowns, and the mechanics shaping battle royale, esports, and mobile gaming.",
  },
  {
    index: "02",
    title: "Hardware & Mobile Tech",
    copy: "Measured comparisons across flagship devices, cameras, displays, and software updates that matter day to day.",
  },
  {
    index: "03",
    title: "Security & Digital Culture",
    copy: "Practical cybersecurity guidance alongside thoughtful looks at AI, modern commerce, and the creators building online.",
  },
];

export default function AboutPage() {
  const authors = getAllAuthors();

  return (
    <div>
      {/* Editorial Hero */}
      <section className="mx-auto max-w-editorial px-6 py-14 lg:px-10 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-accent dark:text-violet-400">
              About TechGamer Nexus
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Where gaming culture meets thoughtful technology journalism.
            </h1>
            <p className="mt-5 max-w-[54ch] text-[16px] leading-relaxed text-ink-muted">
              TechGamer Nexus (TGN) is an independent digital publication built by
              gamers, reviewers, and technology enthusiasts. We cut through release-day
              hype to focus on what actually improves how people play, work, and stay
              safe online.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/category"
                className="inline-flex h-11 items-center gap-2 rounded-sm bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                <span>Read the archive</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-sm border border-hairline px-6 text-sm font-medium text-ink transition-colors hover:bg-surface-elevated"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src="/media/Talking.jpg"
              alt="TechGamer Nexus editors collaborating in the newsroom"
              fallbackLabel="TechGamer Nexus"
              aspectClass="aspect-[4/3]"
              className="rounded-sm"
              imgClassName="object-[50%_20%]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>

      {/* Editorial Pillars */}
      <section className="border-t border-hairline bg-surface">
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-medium tracking-tight text-ink">
                What we cover
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                Every story is written to be read comfortably, structured for clarity,
                and grounded in genuine enthusiasm for the craft.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
              {PILLARS.map((pillar) => (
                <div key={pillar.index} className="border-t border-hairline pt-5">
                  <span className="text-xs font-semibold tabular-nums text-accent dark:text-violet-400">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-medium text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Contributors Directory */}
      <section className="border-t border-hairline">
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-10 lg:py-20">
          <div className="flex flex-col gap-2 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-medium tracking-tight text-ink">
                Our Contributors
              </h2>
              <p className="mt-1.5 text-[15px] text-ink-muted">
                Explore the writers behind every TGN feature and review.
              </p>
            </div>
            <span className="text-xs tabular-nums text-ink-subtle">
              {authors.length} writers
            </span>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {authors.map((author) => (
              <Link
                key={author.author}
                href={`/blogauthor/${author.slug}`}
                className="group flex flex-col border-b border-hairline pb-7 transition-colors hover:border-accent/40 dark:hover:border-violet-400/40"
              >
                <div className="flex items-center gap-4">
                  <AuthorAvatar author={author.author} size="lg" />
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-xl font-medium text-ink transition-colors group-hover:text-accent dark:group-hover:text-violet-400">
                      {author.name}
                    </h3>
                    <p className="truncate text-sm text-ink-muted">
                      {author.spec}
                    </p>
                    <p className="mt-0.5 text-xs tabular-nums text-ink-subtle">
                      {author.count} {author.count === 1 ? "story" : "stories"}
                    </p>
                  </div>
                </div>
                {author.intro && (
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                    {author.intro}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Band */}
      <section className="border-t border-hairline bg-surface">
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-accent dark:text-violet-400">
                Editorial Desk
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                Reach out to our team
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink-muted">
                Have a story tip, correction, or collaboration idea? Drop us a line
                using the form or contact us directly.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-ink-muted">
                <li>
                  <Link
                    href="mailto:joshuaexcellency@gmail.com"
                    className="inline-flex items-center gap-3 transition-colors hover:text-accent dark:hover:text-violet-400"
                  >
                    <FiMail className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                    <span>joshuaexcellency@gmail.com</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="tel:+2349160310791"
                    className="inline-flex items-center gap-3 transition-colors hover:text-accent dark:hover:text-violet-400"
                  >
                    <FiPhone className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                    <span>+234 916 031 0791</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://maps.app.goo.gl/eEt7CQvc5nUmHULo7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 transition-colors hover:text-accent dark:hover:text-violet-400"
                  >
                    <FiMapPin className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                    <span>View location map</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="border border-hairline bg-canvas p-6 sm:p-8 lg:col-span-6 lg:col-start-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
