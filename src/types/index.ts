export interface Skill {
  name: string;
  proficiency: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: Skill[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  type: "operations" | "sales" | "project-management" | "development";
}

export interface CareerMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialUrl: string;
  skills: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: "linkedin" | "github" | "email";
}

export interface NavLink {
  label: string;
  href: string;
}
