import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "development",
    title: "Frontend Development",
    description: "HTML, CSS, JavaScript, React, and responsive web development",
    icon: "code",
    skills: [
      { name: "HTML5", proficiency: 82 },
      { name: "CSS3", proficiency: 80 },
      { name: "JavaScript", proficiency: 78 },
      { name: "React", proficiency: 75 },
      { name: "Tailwind CSS", proficiency: 76 },
      { name: "Responsive Design", proficiency: 82 },
      { name: "Git", proficiency: 70 },
    ],
  },
  {
    id: "design",
    title: "UI/UX Design",
    description: "Interface design, wireframing, prototyping, and user-focused layouts",
    icon: "palette",
    skills: [
      { name: "UI/UX Design", proficiency: 78 },
      { name: "Figma", proficiency: 80 },
      { name: "Wireframing", proficiency: 76 },
      { name: "Prototyping", proficiency: 74 },
      { name: "Visual Design", proficiency: 75 },
      { name: "Accessibility", proficiency: 72 },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    description: "Development tools and day-to-day workflow",
    icon: "wrench",
    skills: [
      { name: "VS Code", proficiency: 85 },
      { name: "GitHub", proficiency: 72 },
      { name: "Chrome DevTools", proficiency: 75 },
      { name: "npm", proficiency: 70 },
      { name: "Redux", proficiency: 68 },
    ],
  },
];
