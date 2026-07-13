import { siteConfig } from "@/lib/constants";

export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Cybersecurity Engineer",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Sri Krishna College of Engineering and Technology",
    },
    knowsAbout: [
      "Cybersecurity",
      "DevSecOps",
      "Cloud Security",
      "Python",
      "Docker",
    ],
    url: siteConfig.url,
    sameAs: [
      "https://github.com/dhaksa15",
      "https://linkedin.com/in/dhaksa",
      "https://tryhackme.com/p/dhaksa",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
