export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  skills: string[];
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  description: string;
  tech: string[];
  demoPath: string;
  writeup: string;
  icon: string;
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
