"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import { siteConfig } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

gsap.registerPlugin(ScrollTrigger);

export default function Certifications() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const cards = el.querySelectorAll(".cert-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section
      id="certifications"
      className="section-padding relative bg-surface/30"
      aria-label="Certifications"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Certifications"
          title="LinkedIn verified credentials"
          description="Professional certifications from freeCodeCamp, listed on my LinkedIn profile."
        />

        <p className="mb-10 text-sm text-text-secondary">
          View all credentials on{" "}
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
            data-cursor="hover"
          >
            my LinkedIn profile
          </a>
          .
        </p>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {certifications.map((cert) => (
            <GlassCard key={cert.id} className="cert-card group">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <Award size={20} className="text-accent" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-lg font-semibold text-text group-hover:text-accent transition-colors">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-accent">{cert.issuer}</p>
                  <p className="mt-0.5 font-mono text-xs text-text-secondary">
                    Issued {cert.issued}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-surface-elevated px-2.5 py-0.5 text-xs text-text-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-accent"
                    data-cursor="hover"
                  >
                    View certificate
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
