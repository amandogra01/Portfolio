import type { NavLink, SocialLink } from "@/types";

export const siteConfig = {
  name: "Aman Dogra",
  title: "Aman Dogra | Frontend Developer & UI/UX Designer",
  description:
    "Frontend developer and UI/UX designer with freeCodeCamp certifications. 6 years experience in program management, sales, and hotel operations. Open to remote roles.",
  url: "https://amandogra.dev",
  ogImage: "/og-image.svg",
  email: "amandogra222@gmail.com",
  roles: ["Frontend Developer", "UI/UX Designer"],
  headline:
    "Frontend developer and UI/UX designer. Certified in modern web development with a strong background in business and operations.",
  about: `I completed professional training in frontend development and UI/UX design, including multiple freeCodeCamp certifications. Before tech, I worked for 6 years across program management, sales, and hotel operations at Home Fresh Ltd, Investors Clinic, and Young Monk. That experience helps me understand users, communicate clearly, and deliver work on time.`,
  resumeUrl: "/dogra_cv.pdf",
  profileImage: "/profile.png",
  linkedinUrl: "https://www.linkedin.com/in/aman-dogra-a24609265",
} as const;

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Experience", href: "#experience" },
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
