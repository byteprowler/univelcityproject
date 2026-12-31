"use client";

import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const SOCIAL_LINKS = [
  {
    href: "https://github.com/Ogojoshua905",
    label: "GitHub",
    icon: FaGithub,
  },
  {
    href: "https://www.instagram.com/officialalgebra905/",
    label: "Instagram",
    icon: FaInstagram,
  },
  {
    href: "https://www.linkedin.com/in/ogo-joshua-9572832a4/",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    href: "https://wa.me/(+234)9160310791",
    label: "WhatsApp",
    icon: FaWhatsapp,
  },
];

export default function SocialIcons() {
  return (
    <ul className="flex items-center gap-3">
      {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors duration-150 hover:border-accent/50 hover:text-accent dark:hover:border-violet-400/50 dark:hover:text-violet-400"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
