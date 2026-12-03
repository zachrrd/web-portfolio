"use client";

import { socials } from "@/data/socials";
import { useLanguage } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLanguage();
  const navLabels = t("nav");
  const navLinks = ["#about", "#skills", "#projects", "#experience", "#contact"];

  return (
    <footer className="border-t border-border bg-surface/50 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-foreground">
            Zacharia Rifqi Dheanova
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Zacharia Rifqi Dheanova. {t("rights")}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {navLinks.map((href, index) => (
            <a
              key={href}
              href={href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              {navLabels[index]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              {social.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
