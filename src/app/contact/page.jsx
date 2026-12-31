import Link from "next/link";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import ContactForm from "../comps/ContactForm";
import EditorialImage from "../comps/EditorialImage";
import SocialIcons from "../comps/SocialIcons";

export const metadata = {
  title: "Contact — TechGamer Nexus",
  description:
    "Reach the TechGamer Nexus editorial team for pitches, feedback, and partnerships.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-editorial px-6 py-14 lg:px-10 lg:py-20">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-accent dark:text-violet-400">
          Contact
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Start a conversation with TGN
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">
          Whether you have a question about our reporting, want to pitch a story, or
          are looking to partner with TechGamer Nexus, we&apos;d love to hear from you.
        </p>
      </header>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <EditorialImage
            src="/media/chatting.jpg"
            alt="Editors discussing stories at TechGamer Nexus"
            fallbackLabel="Editorial Desk"
            aspectClass="aspect-[16/10]"
            className="rounded-sm"
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
          />

          <div className="space-y-5 border-t border-hairline pt-6 text-sm text-ink-muted">
            <Link
              href="mailto:joshuaexcellency@gmail.com"
              className="flex items-start gap-3 transition-colors hover:text-accent dark:hover:text-violet-400"
            >
              <FiMail className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
              <div>
                <p className="font-medium text-ink">Email</p>
                <p>joshuaexcellency@gmail.com</p>
              </div>
            </Link>

            <Link
              href="tel:+2349160310791"
              className="flex items-start gap-3 transition-colors hover:text-accent dark:hover:text-violet-400"
            >
              <FiPhone className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
              <div>
                <p className="font-medium text-ink">Phone</p>
                <p>+234 916 031 0791</p>
              </div>
            </Link>

            <Link
              href="https://maps.app.goo.gl/eEt7CQvc5nUmHULo7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 transition-colors hover:text-accent dark:hover:text-violet-400"
            >
              <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
              <div>
                <p className="font-medium text-ink">Location</p>
                <p>Open directions map</p>
              </div>
            </Link>
          </div>

          <div className="border-t border-hairline pt-6">
            <p className="mb-3 text-xs font-semibold tracking-wide text-ink-subtle">
              Follow TGN
            </p>
            <SocialIcons />
          </div>
        </div>

        <div className="border border-hairline bg-surface p-6 sm:p-10 lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
