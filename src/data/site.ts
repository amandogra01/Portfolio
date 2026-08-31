import type { NavLink, SocialLink } from "@/types";

export const siteConfig = {
  name: "Aman Dogra",
  title: "Aman Dogra | Frontend Developer & UI/UX Designer",
  description:
    "Frontend developer and UI/UX designer building live, working projects with JavaScript, HTML, and CSS. freeCodeCamp certified.",
  url: "https://amandogra.dev",
  ogImage: "/og-image.svg",
  email: "amandogra222@gmail.com",
  roles: ["Frontend Developer", "UI/UX Designer"],
  heroHeadline: "Aman Dogra — Front-End Developer",
  heroValue:
    "I build fast, responsive interfaces with clean JavaScript — from API-driven apps to pixel-precise layouts.",
  heroSecondary:
    "Recent work includes a live API-integrated app with touch-gesture navigation and a logic-driven calculator app — built and certified through 2,500+ hours of hands-on practice.",
  about: `I build things and put them here rather than in a folder somewhere. This site is projects-first on purpose: every project below is a live demo you can actually use, hosted right on this domain. I'm certified through freeCodeCamp in responsive web design and JavaScript algorithms and data structures, and I keep building small, focused apps to get better at the fundamentals — clean layout, real data fetching, and interfaces that hold up on any screen.`,
  profileImage: "/profile.png",
  linkedinUrl: "https://www.linkedin.com/in/aman-dogra-a24609265",
} as const;

export const navLinks: NavLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/aman-dogra-a24609265",
    icon: "linkedin",
  },
  {
    name: "GitHub",
    url: "https://github.com/amandogra",
    icon: "github",
  },
  {
    name: "Email",
    url: "mailto:amandogra222@gmail.com",
    icon: "email",
  },
];
