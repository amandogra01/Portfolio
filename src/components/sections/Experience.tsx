"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experienceTimeline } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const typeColors = {
  operations: "border-blue-400/50 bg-blue-400/10 text-blue-400",
  sales: "border-amber-400/50 bg-amber-400/10 text-amber-400",
  "project-management":
    "border-purple-400/50 bg-purple-400/10 text-purple-400",
  development: "border-accent/50 bg-accent/10 text-accent",
};

const typeLabels = {
  operations: "Operations",
  sales: "Sales",
  "project-management": "Project Management",
  development: "Development",
};

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const items = el.querySelectorAll(".exp-item");

    items.forEach((item) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: (item as HTMLElement).dataset.side === "right" ? 60 : -60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="experience"
      className="section-padding relative bg-surface/30"
      aria-label="Experience Timeline"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <SectionHeading
          label="Experience"
          title="Work history"
          description="6 years across program management, sales, and hotel operations."
          align="center"
          className="mx-auto text-center"
        />

        <div ref={timelineRef} className="relative">
          {/* Center line */}
          <div className="absolute top-0 left-4 h-full w-px bg-gradient-to-b from-accent/50 via-border to-transparent md:left-1/2 md:-translate-x-px" />

          <div className="space-y-12">
            {experienceTimeline.map((exp, i) => {
              const isRight = i % 2 === 0;

              return (
                <div
                  key={exp.id}
                  className={`exp-item relative flex items-start ${
                    isRight ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  data-side={isRight ? "right" : "left"}
                >
                  {/* Content card */}
                  <div
                    className={`ml-10 w-full md:ml-0 md:w-[calc(50%-2rem)] ${
                      isRight ? "md:pr-8 md:text-right" : "md:pl-8"
                    }`}
                  >
                    <div className="glass rounded-xl p-6 transition-all duration-300 hover:border-border-hover">
                      <span
                        className={`inline-block rounded-full border px-3 py-0.5 text-xs font-medium ${typeColors[exp.type]}`}
                      >
                        {typeLabels[exp.type]}
                      </span>

                      <h3 className="mt-3 font-heading text-lg font-semibold text-text">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-accent">{exp.company}</p>
                      <p className="mt-1 font-mono text-xs text-text-secondary">
                        {exp.period}
                        {exp.location ? ` · ${exp.location}` : ""}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                        {exp.description}
                      </p>

                      <ul
                        className={`mt-4 list-disc space-y-1.5 pl-4 ${
                          isRight ? "md:text-right md:list-inside" : ""
                        }`}
                      >
                        {exp.highlights.map((h) => (
                          <li
                            key={h}
                            className="text-xs text-text-secondary"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-4 flex h-3 w-3 -translate-x-1/2 items-center justify-center md:left-1/2">
                    <div
                      className={`h-3 w-3 rounded-full border-2 ${
                        exp.type === "development"
                          ? "border-accent bg-accent shadow-[0_0_12px_rgba(0,245,212,0.4)]"
                          : "border-border bg-surface"
                      }`}
                    />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden w-[calc(50%-2rem)] md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
