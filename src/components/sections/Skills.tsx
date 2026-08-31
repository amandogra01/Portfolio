"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, LayoutGrid, Zap, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import AmbientBackground from "@/components/ui/AmbientBackground";

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  layout: LayoutGrid,
  zap: Zap,
  wrench: Wrench,
};

const skillsOrbs = [
  { className: "top-0 left-1/4 h-72 w-72 bg-accent/5", delay: 1 },
  { className: "right-0 bottom-0 h-64 w-64 bg-accent/6", delay: 4 },
];

export default function Skills() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const cards = el.querySelectorAll(".skill-group");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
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
      id="skills"
      className="section-padding relative overflow-hidden bg-surface/30"
      aria-label="Skills"
    >
      <AmbientBackground orbs={skillsOrbs} />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Skills"
          title="Technical skills"
          description="The languages, tools, and fundamentals behind the projects above."
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {skillGroups.map((group) => {
            const Icon = iconMap[group.icon];
            return (
              <GlassCard key={group.id} className="skill-group">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <Icon size={17} className="text-accent" />
                  </div>
                  <h3 className="font-heading text-sm font-semibold text-text">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-surface-elevated px-2.5 py-1 text-xs text-text-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
