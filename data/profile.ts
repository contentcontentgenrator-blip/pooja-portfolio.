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
  role: "PHP & WordPress Developer",
  location: "Pune, India",
  email: "datalpooja04@gmail.com",
  phone: "+91-8483075239",
  linkedin: "https://www.linkedin.com/in/pooja-datal-492056227/",
  github: "", // e.g. "https://github.com/your-username" (leave empty to hide)
  resume: "/Pooja_Datal_Web_Developer.pdf",
  headline: "I build websites and take them all the way to production.",
  intro:
    "Web developer with 4+ years in PHP, WordPress and MySQL. I build company websites and the CRMs behind them, then handle what comes after: hosting, DNS, CDN, SSL and the technical SEO that gets a site found.",
  description:
    "PHP and WordPress developer in Pune with 4+ years building company websites, Sales and DM CRMs, lead capture, hosting, Cloudflare CDN and technical SEO.",
};

export type Tone = "dns" | "cdn" | "server" | "app" | "db" | "render" | "seo";

// Hero "request trace": start/len are percentages of the bar width.
export const trace: { step: string; detail: string; start: number; len: number; tone: Tone }[] = [
  { step: "DNS lookup", detail: "GoDaddy records, subdomains", start: 0, len: 12, tone: "dns" },
  { step: "CDN edge", detail: "Cloudflare cache, SSL", start: 12, len: 14, tone: "cdn" },
  { step: "Server", detail: "AWS EC2, Bluehost, Vercel", start: 26, len: 18, tone: "server" },
  { step: "App", detail: "PHP, WordPress, Node.js", start: 44, len: 26, tone: "app" },
  { step: "Database", detail: "MySQL, PostgreSQL", start: 52, len: 12, tone: "db" },
  { step: "Page rendered", detail: "HTML, Bootstrap, Tailwind", start: 70, len: 18, tone: "render" },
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
  image: string; // file in /public/projects
  imageAlt: string;
  leadFlow?: boolean; // show the "how a lead travels" steps on this project's page
};

export const projects: Project[] = [
  {
    slug: "sales-crm",
    title: "Sales CRM",
    type: "CRM · Sales pipeline",
    stack: ["Next.js", "Node.js", "MySQL", "Tailwind CSS"],
    summary:
      "The sales team's daily workspace. Qualified leads arrive from the DM CRM, and each rep moves their deals from New to Contacted, Proposal sent and Won, with follow-up reminders and a full history of every call and email.",
    points: [
      "Pipeline board, follow-up reminders and notes on every deal",
      "Role-based access: reps see their own deals, managers see the whole team",
      "Revenue and conversion dashboards, with CSV export for reports",
    ],
    url: "",
    image: "/projects/sales-crm.svg",
    imageAlt: "Sales CRM pipeline board with deals in New, Contacted, Proposal sent and Won columns",
    leadFlow: true,
  },
  {
    slug: "dm-crm",
    title: "DM CRM",
    type: "CRM · Digital marketing leads",
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap 5"],
    summary:
      "Where every website lead starts. Sample requests, enquiries and Buy now forms from all the company sites land in one inbox, tagged with the report, the page and the campaign they came from, so the marketing team can qualify them and hand them to sales.",
    points: [
      "One lead-capture endpoint shared by all the company websites",
      "Source tracking: organic search, Google Ads, LinkedIn and email campaigns",
      "Spam filtering and duplicate check before a lead is created",
      "One-click hand-off of qualified leads to a rep in the Sales CRM",
    ],
    url: "",
    image: "/projects/dm-crm.svg",
    imageAlt: "DM CRM lead inbox with leads by source, daily form submissions and a table of new leads",
    leadFlow: true,
  },
  {
    slug: "consegic-business-intelligence",
    title: "Consegic Business Intelligence",
    type: "Market research website",
    stack: ["PHP", "MySQL", "HTML", "Bootstrap", "CSS"],
    summary:
      "Industry reports organised by sector, with category browsing, report detail pages and the sample and enquiry forms that feed the DM CRM.",
    points: [
      "Built in PHP with reusable Bootstrap templates and custom CSS",
      "Hosting, DNS, Cloudflare CDN and SSL set up by me",
      "On-page technical SEO across the site",
    ],
    url: "https://www.consegicbusinessintelligence.com/",
    image: "/projects/consegic-business-intelligence.svg",
    imageAlt: "Consegic Business Intelligence home page with report search, industry categories and latest reports",
  },
  {
    slug: "saturate-insights",
    title: "Saturate Insights",
    type: "Report platform",
    stack: ["PHP", "MySQL", "HTML", "Bootstrap", "CSS"],
    summary:
      "Sector-wise report listings with filters, detail pages and Request sample and Buy now forms that send every lead straight to the DM CRM.",
    points: [
      "Reusable PHP and Bootstrap templates for listings and report pages",
      "Domain records, CDN and hosting configured",
      "Technical SEO and structured data",
    ],
    url: "https://saturateinsights.com/",
    image: "/projects/saturate-insights.svg",
    imageAlt: "Saturate Insights healthcare report listing with filters and Request sample and Buy now buttons",
  },
  {
    slug: "hr-portal",
    title: "Internal HR Portal",
    type: "Employee management",
    stack: ["React", "Node.js", "PostgreSQL", "Bootstrap 5"],
    summary:
      "One place for employee records, attendance and leave. Employees apply for leave, managers approve it, and HR sees everything.",
    points: [
      "Separate dashboards for HR, managers and employees",
      "Leave requests with an approval workflow",
      "Document uploads and secure login",
    ],
    url: "",
    image: "/projects/hr-portal.svg",
    imageAlt: "HR portal dashboard with headcount, leave requests to approve and weekly attendance",
  },
];

// How a website lead travels through the DM CRM and the Sales CRM.
// "where" picks the colour: site, dm or sales.
export const leadFlow: { step: string; detail: string; where: "site" | "dm" | "sales" }[] = [
  { step: "Visitor fills in a form", detail: "A sample request, enquiry or Buy now form on one of the report websites.", where: "site" },
  { step: "Checked and tagged", detail: "Fields are validated, spam is dropped, and the report, page and campaign source are saved with the lead.", where: "site" },
  { step: "Lands in the DM CRM", detail: "Duplicates are merged, and the marketing team sees the new lead in their inbox right away.", where: "dm" },
  { step: "Qualified and assigned", detail: "The team checks the company and what they need, then assigns the lead to a sales rep.", where: "dm" },
  { step: "Worked in the Sales CRM", detail: "The rep moves the deal through Contacted and Proposal sent, with reminders and notes on every call.", where: "sales" },
  { step: "Won and reported", detail: "Closed deals show up in the revenue dashboards, along with the source that brought them in.", where: "sales" },
];

export const experience = [
  {
    role: "Web Developer",
    company: "Reports Insights Consulting Pvt Ltd",
    dates: "Jan 2026 – Present",
    points: [
      "Build and maintain market-intelligence websites end to end in PHP, MySQL, HTML, Bootstrap and CSS.",
      "Manage hosting across Bluehost, AWS EC2 and GoDaddy: deployments, DNS, SSL and Cloudflare CDN.",
      "Own technical SEO across all properties: structured data, sitemaps, canonicals, redirects and Core Web Vitals.",
    ],
  },
  {
    role: "Web Developer",
    company: "Coherent Market Insights",
    dates: "May 2022 – Dec 2025",
    points: [
      "Built the internal Sales CRM and the DM CRM that capture, qualify and track every lead from the company websites.",
      "Developed a report-selling marketplace on a MySQL backend, with PayPal, Razorpay and PayGlocal checkout.",
      "Built the HR portal used by the HR team and managers.",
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
  "Build it": ["PHP", "WordPress", "MySQL", "HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap 5", "SASS", "Tailwind CSS", "PostgreSQL", "Node.js", "React / Next.js"],
  "Ship it": ["AWS EC2", "Bluehost", "GoDaddy", "Vercel", "Cloudflare CDN", "DNS and subdomains", "SSL", "Git and GitHub", "PayPal", "Razorpay", "PayGlocal"],
  "Get it found": ["Core Web Vitals", "Schema and structured data", "XML sitemaps", "robots.txt", "Canonicals", "Meta and OG tags", "Redirects", "Search Console"],
};

export const education = [
  { title: "Bachelor of Computer Application", place: "Siddhant Institute of Management, Pune University", dates: "2018 – 2020" },
  { title: "Diploma in UI Development", place: "Invision, Pune", dates: "" },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
