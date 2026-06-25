"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Palette, Wrench } from "lucide-react";
import { skillCategories } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const iconMap = {
  code: Code2,
  palette: Palette,
  wrench: Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);

  const current = skillCategories.find((c) => c.id === activeCategory)!;
  const Icon = iconMap[current.icon as keyof typeof iconMap];

  return (
    <section
      id="skills"
      className="section-padding relative bg-surface/30"
      aria-label="Skills"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Skills"
          title="Technical skills"
          description="Frontend development and UI/UX design skills from my training and certifications."
        />

        {/* Category Tabs */}
        <div className="mb-10 flex flex-wrap gap-3">
          {skillCategories.map((cat) => {
            const CatIcon = iconMap[cat.icon as keyof typeof iconMap];
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-accent text-background shadow-[0_0_20px_rgba(0,245,212,0.2)]"
                    : "glass text-text-secondary hover:text-text"
                }`}
                data-cursor="hover"
              >
                <CatIcon size={16} />
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                <Icon size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-text">
                  {current.title}
                </h3>
                <p className="text-sm text-text-secondary">
                  {current.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {current.skills.map((skill, i) => (
                <GlassCard
                  key={skill.name}
                  className="group cursor-default"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-medium text-text">{skill.name}</span>
                    <span className="font-mono text-xs text-accent">
                      {skill.proficiency}%
                    </span>
                  </div>

                  {/* Proficiency bar */}
                  <div className="h-1.5 overflow-hidden rounded-full bg-surface-elevated">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-accent/80 to-accent"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.proficiency}%` }}
                      transition={{
                        duration: 1,
                        delay: i * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
