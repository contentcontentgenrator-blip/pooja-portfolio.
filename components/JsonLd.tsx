import { education, experience, profile, projects, siteUrl } from "@/data/profile";

// Structured data (schema.org) so Google understands who you are and what you built.
export default function JsonLd() {
  const home = `${siteUrl}/`;
  const personId = `${home}#person`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${home}#website`, url: home, name: `${profile.name} — Portfolio`, inLanguage: "en-IN", publisher: { "@id": personId } },
      {
        "@type": "ProfilePage",
        "@id": `${home}#profilepage`,
        url: home,
        name: `${profile.name} — ${profile.role}`,
        description: profile.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${home}#website` },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.intro,
        url: home,
        image: `${siteUrl}/opengraph-image.png`,
        email: `mailto:${profile.email}`,
        telephone: profile.phone,
        address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
        worksFor: { "@type": "Organization", name: experience[0].company, url: "https://www.reportsinsights.com/" },
        alumniOf: { "@type": "CollegeOrUniversity", name: education[0].place },
        knowsAbout: ["PHP", "CodeIgniter", "WordPress", "MySQL", "JavaScript", "jQuery", "AJAX", "REST APIs", "CRM development", "Email marketing automation", "Lead capture", "Python", "Node.js", "PostgreSQL", "React", "Next.js", "AWS EC2", "Cloudflare CDN", "Technical SEO", "Structured data", "Core Web Vitals"],
        sameAs: [profile.linkedin, profile.github].filter(Boolean),
      },
      {
        "@type": "ItemList",
        "@id": `${home}#projects`,
        name: `Projects by ${profile.name}`,
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${siteUrl}/projects/${p.slug}`,
          name: p.title,
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
