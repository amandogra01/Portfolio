import { siteConfig } from "@/data/site";

/** JSON-LD structured data for SEO */
export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.roles,
    description: siteConfig.description,
    email: siteConfig.email,
    sameAs: [
      "https://www.linkedin.com/in/aman-dogra-a24609265",
      "https://github.com/amandogra01",
    ],
    knowsAbout: [
      "Frontend Development",
      "UI/UX Design",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "Fetch API",
      "Git",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
