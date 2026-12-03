// ------------------------------------------------------------
// ALL WEBSITE TEXT LIVES HERE. Edit this file only to change content.
// ------------------------------------------------------------

// Your live address. On Vercel this is filled in automatically.
// If you connect your own domain later, put it in NEXT_PUBLIC_SITE_URL on Vercel.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const profile = {
  name: "Pooja Datal",
  firstName: "Pooja",
  lastName: "Datal",
  role: "Web Developer",
  location: "Pune, India",
  email: "datalpooja04@gmail.com",
  phone: "+91-8483075239",
  linkedin: "https://www.linkedin.com/in/pooja-datal-492056227/",
  github: "", // e.g. "https://github.com/your-username" (leave empty to hide)
  resume: "/Pooja_Datal_Web_Developer.pdf",
  headline: "I build websites and take them all the way to production.",
  intro:
    "Web developer with 4+ years on React/Next.js and PHP. I write the front end, then handle what comes after: hosting, DNS, CDN, SSL and the technical SEO that gets a site found.",
  description:
    "Web developer with 4+ years in React, Next.js and PHP. Websites, internal tools, hosting, Cloudflare CDN and technical SEO.",
};

export type Tone = "dns" | "cdn" | "server" | "app" | "db" | "render" | "seo";

// Hero "request trace": start/len are percentages of the bar width.
export const trace: { step: string; detail: string; start: number; len: number; tone: Tone }[] = [
  { step: "DNS lookup", detail: "GoDaddy records, subdomains", start: 0, len: 12, tone: "dns" },
  { step: "CDN edge", detail: "Cloudflare cache, SSL", start: 12, len: 14, tone: "cdn" },
  { step: "Server", detail: "AWS EC2, Bluehost, Vercel", start: 26, len: 18, tone: "server" },
  { step: "App", detail: "PHP, Next.js, Node.js", start: 44, len: 26, tone: "app" },
  { step: "Database", detail: "MySQL, PostgreSQL", start: 52, len: 12, tone: "db" },
  { step: "Page rendered", detail: "React, Bootstrap, Tailwind", start: 70, len: 18, tone: "render" },
  { step: "Found on Google", detail: "Schema, sitemaps, Core Web Vitals", start: 88, len: 12, tone: "seo" },
];

export type Project = {
  slug: string;
  title: string;
  type: string;
  stack: string[];
  summary: string;
  points: string[];
  url: string;
  mock: "crm" | "hr" | "reports" | "listing";
};

export const projects: Project[] = [
  {
    slug: "sales-crm",
    title: "Sales CRM",
    type: "Internal tool",
    stack: ["Next.js", "Node.js", "MySQL", "Tailwind CSS"],
    summary:
      "Lead and pipeline tracker for the sales team. Enquiries from the company websites land here automatically, then move through deal stages with reminders and a full activity history.",
    points: ["Role-based access for sales reps and managers", "Conversion and revenue dashboards", "CSV export of reports"],
    url: "",
    mock: "crm",
  },
  {
    slug: "hr-portal",
    title: "Internal HR Portal",
    type: "Employee management",
    stack: ["React", "Node.js", "PostgreSQL", "Bootstrap 5"],
    summary:
      "One place for employee records, attendance and leave. Employees apply for leave, managers approve it, and HR sees everything.",
    points: ["Separate dashboards for HR, managers and employees", "Leave requests with approval workflow", "Document uploads and secure login"],
    url: "",
    mock: "hr",
  },
  {
    slug: "consegic-business-intelligence",
    title: "Consegic Business Intelligence",
    type: "Market research portal",
    stack: ["PHP", "HTML", "Bootstrap", "CSS"],
    summary:
      "Industry reports organised by sector, with category browsing, report detail pages and sample and enquiry forms.",
    points: ["Front end built in PHP, Bootstrap and custom CSS", "Hosting, DNS, Cloudflare CDN and SSL set up by me", "On-page technical SEO across the site"],
    url: "https://www.consegicbusinessintelligence.com/",
    mock: "reports",
  },
  {
    slug: "saturate-insights",
    title: "Saturate Insights",
    type: "Report platform",
    stack: ["PHP", "HTML", "Bootstrap", "CSS"],
    summary: "Sector-wise report listings, detail pages and lead-capture forms for sample and enquiry requests.",
    points: ["Reusable PHP/Bootstrap templates", "Domain records, CDN and hosting configured", "Technical SEO and structured data"],
    url: "https://saturateinsights.com/",
    mock: "listing",
  },
];

export const experience = [
  {
    role: "Web Developer",
    company: "Reports Insights Consulting Pvt Ltd",
    dates: "Jan 2026 – Present",
    points: [
      "Build and maintain market-intelligence websites end to end in PHP, HTML, Bootstrap and CSS.",
      "Manage hosting across Bluehost, AWS EC2 and GoDaddy: deployments, DNS, SSL and Cloudflare CDN.",
      "Own technical SEO across all properties: structured data, sitemaps, canonicals, redirects and Core Web Vitals.",
    ],
  },
  {
    role: "Web Developer",
    company: "Coherent Market Insights",
    dates: "May 2022 – Dec 2025",
    points: [
      "Developed a report-selling marketplace in React and Next.js on a MySQL backend.",
      "Integrated PayPal, Razorpay and PayGlocal for domestic and international checkout.",
      "Built an internal Sales CRM and an HR portal used by the sales and HR teams.",
      "Owned the admin dashboard for content publishing across all company sites.",
    ],
  },
  {
    role: "UI Developer",
    company: "Nspiresoft LLP",
    dates: "May 2021 – May 2022",
    points: ["Built marketing and business websites for multiple clients using HTML, CSS and JavaScript."],
  },
];

export const skills: Record<string, string[]> = {
  "Build it": ["React", "Next.js (App Router, Server Actions)", "JavaScript (ES6+)", "PHP", "Node.js", "HTML5", "CSS3", "SASS", "Tailwind CSS", "Bootstrap 5", "MySQL", "PostgreSQL", "WordPress"],
  "Ship it": ["AWS EC2", "Vercel", "Bluehost", "GoDaddy", "Cloudflare CDN", "DNS and subdomains", "SSL", "Git and GitHub", "PayPal", "Razorpay", "PayGlocal"],
  "Get it found": ["Core Web Vitals", "Schema and structured data", "XML sitemaps", "robots.txt", "Canonicals", "Meta and OG tags", "Redirects", "Search Console"],
};

export const education = [
  { title: "Bachelor of Computer Application", place: "Siddhant Institute of Management, Pune University", dates: "2018 – 2020" },
  { title: "Diploma in UI Development", place: "Invision, Pune", dates: "" },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
