import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import ArticleCard from "@/app/comps/ArticleCard";
import EditorialImage from "@/app/comps/EditorialImage";
import NewsletterSection from "@/app/comps/NewsletterSection";
import BlogCat from "../BlogCat";
import {
  articles,
  formatCategoryLabel,
  getCategoryImage,
} from "@/app/data/articles";

export default function CategorySlugPage({ params }) {
  const slug = params.slug;
  const label = formatCategoryLabel(slug);
  const filteredCat = articles.filter((article) => article.category === slug);

  return (
    <div>
      <section className="mx-auto max-w-editorial px-6 py-12 lg:px-10 lg:py-16">
        <Link
          href="/category"
          className="mb-8 inline-flex items-center gap-1.5 text-xs font-medium text-ink-subtle transition-colors hover:text-ink"
        >
          <FiArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All stories</span>
        </Link>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-accent dark:text-violet-400">
              Section
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              {label}
            </h1>
            <p className="mt-3 max-w-[50ch] text-[15px] leading-relaxed text-ink-muted">
              {filteredCat.length}{" "}
              {filteredCat.length === 1 ? "published story" : "published stories"} in{" "}
              {label}. Curated reporting and analysis from the TechGamer Nexus editorial
              desk.
            </p>
          </div>
          <div className="lg:col-span-6">
            <EditorialImage
              src={getCategoryImage(slug)}
              alt={label}
              fallbackLabel={label}
              aspectClass="aspect-[16/9]"
              className="rounded-sm"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        <div className="mt-10 border-t border-hairline pt-6">
          <BlogCat activeSlug={slug} />
        </div>

        {filteredCat.length === 0 ? (
          <div className="my-14 border border-hairline bg-surface px-6 py-14 text-center">
            <h2 className="font-display text-2xl font-medium text-ink">
              No stories in this section yet
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Explore another category above or browse all published articles.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCat.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </section>

      <NewsletterSection />
    </div>
  );
}
