import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import { skillGroups } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import AmbientBackground from "@/components/ui/AmbientBackground";

const aboutOrbs = [
  { className: "-top-20 right-1/4 h-72 w-72 bg-accent/5", delay: 2 },
];

export default function About() {
  const totalSkills = skillGroups.reduce(
    (count, group) => count + group.skills.length,
    0
  );

  const stats = [
    { value: String(projects.length), label: "Live Projects" },
    { value: String(certifications.length), label: "Certifications" },
    { value: String(totalSkills), label: "Core Skills" },
  ];

  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
      aria-label="About"
    >
      <AmbientBackground orbs={aboutOrbs} />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="About"
          title="A bit about me"
          description="Projects-first, freeCodeCamp certified, and focused on building things that actually work."
        />

        <FadeIn direction="up">
          <div className="mx-auto max-w-3xl space-y-6">
            <p className="text-lg leading-relaxed text-text-secondary">
              {siteConfig.about}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass rounded-xl p-4 text-center"
                >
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
      </div>
    </section>
  );
}
