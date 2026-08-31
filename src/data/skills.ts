import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages & Web",
    icon: "code",
    skills: ["JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    id: "layout",
    title: "Layout & Design",
    icon: "layout",
    skills: ["Flexbox", "CSS Grid", "Responsive / Mobile-First Design"],
  },
  {
    id: "data",
    title: "Data & APIs",
    icon: "zap",
    skills: ["Fetch API", "async/await", "REST API Integration"],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    icon: "wrench",
    skills: ["Git", "VS Code", "Chrome DevTools", "npm", "Claude Code"],
  },
];
