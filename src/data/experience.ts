import type { ExperienceItem, CareerMilestone } from "@/types";

export const careerMilestones: CareerMilestone[] = [
  {
    id: "certs",
    year: "2025",
    title: "Frontend Development Certified",
    description:
      "Completed freeCodeCamp certifications in responsive web design, JavaScript, front-end libraries, and data visualization.",
  },
  {
    id: "young-monk",
    year: "2024",
    title: "Hotel Operations Manager",
    description:
      "Young Monk, Dharamshala. Managed daily hotel and hostel operations for a hospitality team.",
  },
  {
    id: "investors-clinic",
    year: "2023 - 2024",
    title: "Sales Manager",
    description:
      "Investors Clinic, Gurugram. Led sales, client relationships, and property consultations in real estate.",
  },
  {
    id: "home-fresh",
    year: "2018 - 2023",
    title: "Program Manager",
    description:
      "Home Fresh Ltd, Mumbai. Managed programs, coordinated teams, and handled project delivery across operations.",
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Hotel Operations Manager",
    company: "Young Monk",
    period: "May 2024 - Dec 2024",
    location: "Dharamshala, Himachal Pradesh",
    description:
      "Managed hotel and hostel operations including staff coordination, guest experience, and day-to-day running of the property.",
    highlights: [
      "Oversaw daily operations for a hospitality team",
      "Maintained service standards and guest satisfaction",
      "Handled scheduling, logistics, and on-site problem solving",
    ],
    type: "operations",
  },
  {
    id: "exp-2",
    role: "Sales Manager",
    company: "Investors Clinic",
    period: "Mar 2023 - Apr 2024",
    location: "Gurugram, Haryana",
    description:
      "Led sales in real estate. Worked with clients on property investments, built relationships, and managed the full sales cycle.",
    highlights: [
      "Managed client consultations and property sales",
      "Built and maintained client relationships",
      "Met sales targets in a competitive market",
    ],
    type: "sales",
  },
  {
    id: "exp-3",
    role: "Program Manager",
    company: "Home Fresh Ltd",
    period: "Nov 2018 - May 2023",
    location: "Mumbai, India",
    description:
      "Managed programs and project delivery in a food production company. Coordinated teams, tracked progress, and kept operations running smoothly.",
    highlights: [
      "Led program planning and cross-team coordination",
      "Managed timelines, scope, and deliverables",
      "Worked with stakeholders across departments",
    ],
    type: "project-management",
  },
];
