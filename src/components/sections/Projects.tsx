import Link from "next/link";
import {
  ArrowUpRight,
  Gamepad2,
  Banknote,
  LayoutTemplate,
  Rocket,
  Quote,
  Languages,
  type LucideIcon,
} from "lucide-react";
import { projects } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import FadeIn from "@/components/ui/FadeIn";
import AmbientBackground from "@/components/ui/AmbientBackground";

const iconMap: Record<string, LucideIcon> = {
  gamepad: Gamepad2,
  banknote: Banknote,
  layout: LayoutTemplate,
  rocket: Rocket,
  quote: Quote,
  languages: Languages,
};

const projectOrbs = [
  { className: "top-0 right-0 h-80 w-80 bg-accent/6", delay: 0 },
  { className: "bottom-0 left-0 h-72 w-72 bg-accent/4", delay: 3 },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden"
      aria-label="Projects"
    >
      <AmbientBackground orbs={projectOrbs} grid />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Projects"
          title="Things I've built"
          description="Live, working demos hosted right here on this site, not just links out to a repo."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => {
            const Icon = iconMap[project.icon];
            return (
              <FadeIn key={project.id} delay={i * 0.08}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block h-full"
                  data-cursor="hover"
                >
                  <GlassCard className="flex h-full flex-col overflow-hidden p-0 transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.01]">
                    {/* Icon banner */}
                    <div className="relative flex h-28 items-center justify-center overflow-hidden bg-gradient-to-br from-accent/15 via-accent/5 to-transparent">
                      <div
                        className="absolute inset-0 opacity-[0.08]"
                        style={{
                          backgroundImage:
                            "radial-gradient(var(--accent) 1px, transparent 1px)",
                          backgroundSize: "16px 16px",
                        }}
                      />
                      <Icon
                        size={40}
                        strokeWidth={1.5}
                        className="relative text-accent transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-heading text-xl font-semibold text-text transition-colors group-hover:text-accent">
                        {project.name}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-surface-elevated px-2.5 py-0.5 text-xs text-text-secondary"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                        View Project
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>
                  </GlassCard>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
