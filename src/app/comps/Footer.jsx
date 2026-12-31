import Link from "next/link";
import SocialIcons from "./SocialIcons";
import { getAllCategories } from "../data/articles";

const categories = getAllCategories();

const PUBLICATION_LINKS = [
  { href: "/", label: "Home" },
  { href: "/category", label: "All Stories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/#newsletter", label: "Newsletter" },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="mx-auto max-w-editorial px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/"
              className="font-display text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-accent dark:hover:text-violet-400"
            >
              TechGamer Nexus
            </Link>
            <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-ink-muted">
              Where tech meets play. Independent reporting on competitive gaming, mobile
              hardware, consumer devices, cybersecurity, and digital culture.
            </p>
            <div className="mt-6">
              <SocialIcons />
            </div>
          </div>

          {/* Sections Column */}
          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-wide text-ink">
              Sections
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-ink-muted">
              {categories.slice(0, 8).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="transition-colors hover:text-accent dark:hover:text-violet-400"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Publication Column */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wide text-ink">
              Publication
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {PUBLICATION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-accent dark:hover:text-violet-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-8 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2024–2026 TechGamer Nexus (TGN). All rights reserved.</p>
          <p>Designed by ByteProwler · Editorial edition</p>
        </div>
      </div>
    </footer>
  );
}
