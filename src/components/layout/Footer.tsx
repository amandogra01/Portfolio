import { Award, Mail } from "lucide-react";
import { siteConfig, socialLinks } from "@/data/site";
import { certifications } from "@/data/certifications";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

const socialIconMap = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  email: Mail,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Certifications — compact, secondary placement */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-border py-6 md:justify-start">
          <span className="mr-2 text-xs font-medium tracking-wider text-text-secondary uppercase">
            Certified
          </span>
          {certifications.map((cert) => (
            <a
              key={cert.id}
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-text-secondary transition-colors hover:border-accent/30 hover:text-accent"
              data-cursor="hover"
            >
              <Award size={12} className="text-accent" />
              {cert.issuer} &mdash; {cert.title}
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-6 py-12 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-heading text-lg font-bold text-text">
              {siteConfig.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Frontend developer &amp; UI/UX designer
            </p>
          </div>

          <div className="flex items-center gap-5">
            {socialLinks.slice(0, 3).map((link) => {
              const Icon =
                socialIconMap[link.icon as keyof typeof socialIconMap];
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-accent"
                  aria-label={link.name}
                  title={link.name}
                  data-cursor="hover"
                >
                  <Icon
                    size={16}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="hidden sm:inline">{link.name}</span>
                </a>
              );
            })}
          </div>

          <p className="text-sm text-text-secondary">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
