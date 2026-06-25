"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/data/site";
import { careerMilestones } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const items = el.querySelectorAll(".timeline-item");

    items.forEach((item, i) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // Animate the timeline line
    const line = el.querySelector(".timeline-line");
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 1,
          },
        }
      );
    }
  }, []);

  return (
    <section id="about" className="section-padding relative" aria-label="About">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="About"
          title="A bit about me"
          description="Certified frontend developer and UI/UX designer with 6 years of professional experience."
        />

        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          {/* Story */}
          <FadeIn direction="left">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-text-secondary">
                {siteConfig.about}
              </p>
              <p className="text-lg leading-relaxed text-text-secondary">
                I trained in frontend development and UI/UX design and earned
                multiple freeCodeCamp certifications. My background in program
                management, sales, and hotel operations gives me a practical edge
                when building products that need to work for real users and teams.
              </p>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  { value: "6+", label: "Years Experience" },
                  { value: "4", label: "Certifications" },
                  { value: "2", label: "Core Skills" },
                ].map((stat) => (
                  <div key={stat.label} className="glass rounded-xl p-4 text-center">
                    <p className="font-heading text-2xl font-bold text-accent">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-text-secondary">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Career Timeline */}
          <div ref={timelineRef} className="relative pl-8">
            {/* Vertical line */}
            <div className="timeline-line absolute top-0 left-3 h-full w-px origin-top bg-gradient-to-b from-accent via-accent/50 to-transparent" />

            <div className="space-y-10">
              {careerMilestones.map((milestone, i) => (
                <div key={milestone.id} className="timeline-item relative">
                  {/* Dot */}
                  <div
                    className={`absolute -left-5 top-1.5 h-3 w-3 rounded-full border-2 ${
                      i === careerMilestones.length - 1
                        ? "border-accent bg-accent shadow-[0_0_12px_rgba(0,245,212,0.5)]"
                        : "border-accent/50 bg-background"
                    }`}
                  />

                  <span className="font-mono text-xs tracking-wider text-accent">
                    {milestone.year}
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-text">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {milestone.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
