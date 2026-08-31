import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Gamepad2,
  Banknote,
  LayoutTemplate,
  Rocket,
  Quote,
  Languages,
  type LucideIcon,
} from "lucide-react";
import { projects } from "@/data/projects";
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

const detailOrbs = [
  { className: "top-0 -right-20 h-72 w-72 bg-accent/6", delay: 0 },
];

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const Icon = iconMap[project.icon];

  return (
    <article className="section-padding relative overflow-hidden">
      <AmbientBackground orbs={detailOrbs} />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-accent"
          data-cursor="hover"
        >
          <ArrowLeft size={16} />
          Back to projects
        </Link>

        <FadeIn>
          <div className="glass relative mt-6 flex h-40 items-center justify-center overflow-hidden md:h-48">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-accent/5 to-transparent" />
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "radial-gradient(var(--accent) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />
            <Icon
              size={56}
              strokeWidth={1.5}
              className="relative text-accent"
            />
          </div>

          <h1 className="mt-8 font-heading text-4xl font-bold tracking-tight text-text md:text-5xl">
            {project.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-surface-elevated px-3 py-1 text-xs text-text-secondary"
              >
                {t}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="glass mt-10 overflow-hidden rounded-2xl">
            {/* Fixed aspect ratio avoids layout shift while the demo loads */}
            <div className="aspect-[16/10] w-full bg-surface">
              <iframe
                src={project.demoPath}
                title={`${project.name} live demo`}
                loading="lazy"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-10 max-w-3xl space-y-4">
            <h2 className="font-heading text-xl font-semibold text-text">
              About this project
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              {project.writeup}
            </p>
          </div>
        </FadeIn>
      </div>
    </article>
  );
}
