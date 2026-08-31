import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "rpg-creature-search",
    slug: "rpg-creature-search",
    name: "RPG Creature Search",
    description:
      "An interactive creature-lookup app that fetches live data from a REST API and renders it into a dynamic card interface.",
    tech: ["JavaScript", "Async/Await", "Fetch API", "HTML", "CSS"],
    demoPath: "/projects/rpg-creature-search/index.html",
    icon: "gamepad",
    writeup:
      "An interactive creature-lookup app that pulls live data from a REST API and renders it into a dynamic card interface — stats, types, and a special ability, all fetched on demand. Navigation works two ways: arrow buttons or swipe gestures, with the card's background gradient shifting based on the creature's type. The trickiest part was handling asynchronous state cleanly — making sure the UI resets correctly on failed lookups and doesn't get stuck mid-transition during rapid swipes.",
  },
  {
    id: "cash-register",
    slug: "cash-register",
    name: "Cash Register",
    description:
      "A logic-driven register app that calculates correct change from a till of nine denominations.",
    tech: ["JavaScript", "HTML", "CSS"],
    demoPath: "/projects/cash-register/index.html",
    icon: "banknote",
    writeup:
      "A logic-driven register app that calculates exact change from a till of nine denominations, from pennies to hundred-dollar bills. It handles three distinct states — exact change, insufficient funds, and an empty register — using a greedy algorithm to break down change into the correct denominations. Built to test edge cases as much as the happy path.",
  },
  {
    id: "personal-portfolio",
    slug: "personal-portfolio",
    name: "Personal Portfolio Page",
    description:
      "A foundational responsive build with fixed navigation, a welcome section, and a reflowing projects grid.",
    tech: ["HTML5", "CSS3", "Flexbox"],
    demoPath: "/projects/personal-portfolio/index.html",
    icon: "layout",
    writeup:
      "A foundational responsive build: fixed navigation, a welcome section, and a projects grid that reflows cleanly across breakpoints. The starting point for the design practices carried through the rest of this site.",
  },
  {
    id: "product-landing-page",
    slug: "product-landing-page",
    name: "Product Landing Page",
    description:
      "A responsive marketing landing page with fixed header, features, and pricing sections.",
    tech: ["HTML5", "CSS3", "Media Queries"],
    demoPath: "/projects/product-landing-page/index.html",
    icon: "rocket",
    writeup:
      "A responsive marketing landing page with a fixed header, a features section, and a pricing section that collapses into a single column on mobile. Focused on layout precision — getting the flexbox behavior right across breakpoints without any layout shift.",
  },
];
