import { siteConfig, socialLinks } from "@/data/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <p className="font-heading text-lg font-bold text-text">
            {siteConfig.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-1 text-sm text-text-secondary">
            Frontend developer & UI/UX designer
          </p>
        </div>

        <div className="flex items-center gap-6">
          {socialLinks.slice(0, 3).map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-secondary transition-colors hover:text-accent"
              data-cursor="hover"
            >
              {link.name}
            </a>
          ))}
        </div>

        <p className="text-sm text-text-secondary">
          &copy; {currentYear} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
