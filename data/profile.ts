// ------------------------------------------------------------
// ALL WEBSITE TEXT LIVES HERE. Edit this file only to change content.
// The home page, the project pages and the /resume page are all built from it.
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
  headline: "I build PHP websites and the CRMs behind them.",
  intro:
    "Web developer with 4+ years in PHP, CodeIgniter, WordPress and MySQL. I build company websites and the CRM suite behind them (DM CRM, email marketing and Sales CRM), automate the busywork with Python, and handle hosting, DNS, CDN, SSL and the technical SEO that gets a site found.",
  // Short version used at the top of the resume page and PDF.
  summary:
    "PHP developer with 4+ years building and running production websites and the internal tools behind them: report stores, a domain marketplace, agency sites, a full CRM suite (DM CRM, email marketing, Sales CRM) and Python automation. Hands-on from code to hosting, DNS, Cloudflare CDN and technical SEO.",
  description:
    "PHP and WordPress developer in Pune with 4+ years building company websites, a CRM suite (DM CRM, email marketing, Sales CRM), Python automation, hosting, Cloudflare CDN and technical SEO.",
  status: "Open to web developer roles", // small badge at the top of the page (leave "" to hide)
};

// Quick numbers shown under the intro.
export const stats = [
  { value: "4+", label: "years building for the web" },
  { value: "10", label: "projects shipped and in use" },
  { value: "3", label: "CRM tools built end to end" },
];

export type Tone = "dns" | "cdn" | "server" | "app" | "db" | "render" | "seo";

// Hero "request trace": start/len are percentages of the bar width.
export const trace: { step: string; detail: string; start: number; len: number; tone: Tone }[] = [
  { step: "DNS lookup", detail: "GoDaddy records, subdomains", start: 0, len: 12, tone: "dns" },
  { step: "CDN edge", detail: "Cloudflare cache, SSL", start: 12, len: 14, tone: "cdn" },
  { step: "Server", detail: "AWS EC2, Bluehost, Vercel", start: 26, len: 18, tone: "server" },
  { step: "App", detail: "PHP, CodeIgniter, WordPress", start: 44, len: 26, tone: "app" },
  { step: "Database", detail: "MySQL, PostgreSQL", start: 52, len: 12, tone: "db" },
  { step: "Page rendered", detail: "HTML, Bootstrap, jQuery", start: 70, len: 18, tone: "render" },
  { step: "Found on Google", detail: "Schema, sitemaps, Core Web Vitals", start: 88, len: 12, tone: "seo" },
];

// Which home-page section a project appears in.
export const groups = {
  crm: { title: "CRM suite", lead: "Three connected tools that take a website lead from first form to closed deal. I built all three." },
  web: { title: "Websites", lead: "Live PHP websites I built and run: report stores, a domain marketplace and an agency site." },
  tools: { title: "Automation and internal tools", lead: "The scripts and portals that keep the teams and the sites running." },
} as const;
export type Group = keyof typeof groups;

export type Project = {
  slug: string;
  title: string;
  group: Group;
  type: string;
  stack: string[];
  oneLine: string; // one sentence, used on the resume
  summary: string;
  points: string[];
  url: string; // live address, or "" for internal tools
  image: string; // file in /public/projects
  imageAlt: string;
  leadFlow?: boolean; // show the "how a lead travels" steps on this project's page
};

export const projects: Project[] = [
  // ---------- CRM suite ----------
  {
    slug: "dm-crm",
    title: "DM CRM",
    group: "crm",
    type: "CRM · Digital marketing leads",
    stack: ["PHP", "MySQL", "JavaScript", "AJAX", "Bootstrap 5"],
    oneLine: "Lead inbox for the marketing team: every form on every company website lands here, tagged with its source, then gets qualified and handed to sales.",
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
    slug: "email-marketing",
    title: "Email Marketing Tool",
    group: "crm",
    type: "CRM · Email campaigns",
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap 5", "Cron"],
    oneLine: "Campaign tool connected to the DM CRM: segmented lists, templates, scheduled sends, automated follow-ups and open and click tracking.",
    summary:
      "The tool that keeps leads warm. The marketing team builds lists straight from DM CRM leads, sends campaigns and automatic follow-ups, and sees who opened and clicked. Leads who engage are flagged back in the DM CRM for a sales rep.",
    points: [
      "Segmented lists pulled from the DM CRM by industry, source and lead status",
      "Reusable HTML email templates with merge fields",
      "Scheduled campaigns and automatic follow-up sequences after a sample request",
      "Open and click tracking, unsubscribe and bounce handling",
      "Engaged leads flagged back in the DM CRM for sales",
    ],
    url: "",
    image: "/projects/email-marketing.svg",
    imageAlt: "Email marketing dashboard with emails sent, open rate, click rate, opens by day and a list of campaigns",
    leadFlow: true,
  },
  {
    slug: "sales-crm",
    title: "Sales CRM",
    group: "crm",
    type: "CRM · Sales pipeline",
    stack: ["Next.js", "Node.js", "MySQL", "Tailwind CSS"],
    oneLine: "The sales team's pipeline: deals move from New to Won with reminders, call notes, role-based access and revenue dashboards.",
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

  // ---------- Websites ----------
  {
    slug: "worldwide-market-reports",
    title: "Worldwide Market Reports",
    group: "web",
    type: "Market research report store",
    stack: ["PHP", "MySQL", "jQuery", "Bootstrap", "Cloudflare"],
    oneLine: "Report store with 10,000+ market research reports in 12 industries: search, category and report pages, and lead forms wired to the DM CRM.",
    summary:
      "A one-stop store for market research reports from publishers worldwide. Visitors search by industry and publisher, browse 12 industry categories, latest reports and country analysis, and request samples, custom research or a call back.",
    points: [
      "Report search by industry and publisher, with category and report detail templates",
      "Request sample, custom research and call-back forms that feed the DM CRM",
      "Online checkout for report purchases",
      "Technical SEO across thousands of report pages: sitemaps, canonicals, structured data",
      "Served through Cloudflare for speed and SSL",
    ],
    url: "https://www.worldwidemarketreports.com/",
    image: "/projects/worldwidemarketreports.webp",
    imageAlt: "Worldwide Market Reports home page with report search by industry and publisher, key numbers and latest reports",
  },
  {
    slug: "consegic-business-intelligence",
    title: "Consegic Business Intelligence",
    group: "web",
    type: "Market research website",
    stack: ["PHP", "MySQL", "HTML", "Bootstrap", "CSS"],
    oneLine: "Sector-wise industry report portal with category browsing, report pages and sample and enquiry forms; hosting, CDN, SSL and SEO set up by me.",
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
    group: "web",
    type: "Report platform",
    stack: ["PHP", "MySQL", "HTML", "Bootstrap", "CSS"],
    oneLine: "Report platform with sector listings, filters, detail pages and Request sample and Buy now forms that send every lead to the DM CRM.",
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
    slug: "namehippo",
    title: "NameHippo",
    group: "web",
    type: "Domain name marketplace",
    stack: ["PHP", "CodeIgniter", "MySQL", "Bootstrap", "Cloudflare"],
    oneLine: "Marketplace for brandable .com domains: idea-based name search, industry collections, shortlist and compare, and Escrow.com checkout.",
    summary:
      "A marketplace of hand-picked brandable .com domain names. Buyers describe their idea, search and filter names by industry and price, shortlist and compare them, then buy through Escrow.com or make an offer.",
    points: [
      "Name search by idea, industry and price, with industry collections",
      "Shortlist, compare and make-an-offer flows, with sign in",
      "Domain detail pages and a journal with case studies",
      "Built on CodeIgniter (PHP) and served through Cloudflare",
    ],
    url: "https://namehippo.com/",
    image: "/projects/namehippo.webp",
    imageAlt: "NameHippo home page: A name worth building on, with a name search box and featured brandable domains",
  },
  {
    slug: "nspiresoft",
    title: "Nspiresoft",
    group: "web",
    type: "Agency website",
    stack: ["PHP", "CodeIgniter", "jQuery", "Bootstrap"],
    oneLine: "Website for a brand strategy and digital marketing agency in Pune: service pages, case studies, blog, careers and contact.",
    summary:
      "The website of Nspiresoft, a brand strategy and digital marketing agency in Pune. It presents their services, case studies, team and blog, and turns visitors into enquiries.",
    points: [
      "Service pages for branding, web development, digital marketing, SEO and more",
      "Case studies, blog, careers and team sections",
      "Contact and free brand audit enquiry forms",
      "Built on CodeIgniter (PHP) with Bootstrap and jQuery",
    ],
    url: "https://nspiresoft.com/",
    image: "/projects/nspiresoft.webp",
    imageAlt: "Nspiresoft home page: From Invisible to Irresistible, with a See Our Brand Transformations button",
  },

  // ---------- Automation and internal tools ----------
  {
    slug: "python-automation",
    title: "Python Automation",
    group: "tools",
    type: "Automation scripts",
    stack: ["Python", "pandas", "MySQL", "Cron"],
    oneLine: "Scheduled Python scripts that bulk-publish reports, rebuild sitemaps, check links, export CRM leads and email a daily summary.",
    summary:
      "A set of Python scripts that run every morning on the server and do the repetitive work: publishing new reports from a spreadsheet, keeping sitemaps fresh, checking for broken links and sending the team a daily report.",
    points: [
      "Bulk-publish new reports from Excel sheets into MySQL",
      "Rebuild XML sitemaps and check links and redirects across the sites",
      "Export leads from the DM CRM to CSV for reporting",
      "Daily summary email to the marketing team, scheduled with cron",
    ],
    url: "",
    image: "/projects/python-automation.svg",
    imageAlt: "Terminal running a Python automation that publishes reports, rebuilds sitemaps, checks links and exports leads",
  },
  {
    slug: "hr-portal",
    title: "Internal HR Portal",
    group: "tools",
    type: "Employee management",
    stack: ["React", "Node.js", "PostgreSQL", "Bootstrap 5"],
    oneLine: "One portal for employee records, attendance and leave, with approval workflows and separate dashboards for HR, managers and employees.",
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

// How a website lead travels through the DM CRM, the email tool and the Sales CRM.
// "where" picks the colour: site, dm, email or sales.
export const leadFlow: { step: string; detail: string; where: "site" | "dm" | "email" | "sales" }[] = [
  { step: "Visitor fills in a form", detail: "A sample request, enquiry or Buy now form on one of the report websites.", where: "site" },
  { step: "Lands in the DM CRM", detail: "Spam is dropped, duplicates merged, and the report, page and campaign source are saved.", where: "dm" },
  { step: "Nurtured by email", detail: "The lead joins a segment and gets an automatic follow-up sequence. Opens and clicks are tracked.", where: "email" },
  { step: "Qualified and assigned", detail: "Engaged leads are checked by the marketing team and assigned to a sales rep.", where: "dm" },
  { step: "Worked in the Sales CRM", detail: "The rep moves the deal through Contacted and Proposal sent, with reminders and call notes.", where: "sales" },
  { step: "Won and reported", detail: "Closed deals show up in the revenue dashboards, along with the source that brought them in.", where: "sales" },
];

export const experience = [
  {
    role: "Web Developer",
    company: "Reports Insights Consulting Pvt Ltd",
    dates: "Jan 2026 – Present",
    points: [
      "Build and maintain market-intelligence websites end to end in PHP, MySQL, HTML, Bootstrap and CSS (Consegic Business Intelligence, Saturate Insights).",
      "Manage hosting across Bluehost, AWS EC2 and GoDaddy: deployments, DNS, SSL and Cloudflare CDN.",
      "Own technical SEO across all properties: structured data, sitemaps, canonicals, redirects and Core Web Vitals.",
      "Automate report publishing, sitemap and link checks with scheduled Python scripts.",
    ],
  },
  {
    role: "Web Developer",
    company: "Coherent Market Insights",
    dates: "May 2022 – Dec 2025",
    points: [
      "Built the CRM suite that captures, nurtures and closes every website lead: DM CRM, Email Marketing Tool and Sales CRM.",
      "Developed a report-selling marketplace on a MySQL backend, with PayPal, Razorpay and PayGlocal checkout.",
      "Built the HR portal used by the HR team and managers, and owned the admin dashboard for content publishing across all company sites.",
      "Built and maintained WordPress blog sites, including theme customisation and plugin setup.",
    ],
  },
  {
    role: "UI Developer",
    company: "Nspiresoft LLP",
    dates: "May 2021 – May 2022",
    points: ["Built marketing and business websites for multiple clients using PHP (CodeIgniter), HTML, CSS, Bootstrap and jQuery."],
  },
];

export const skills: Record<string, string[]> = {
  "PHP and back end": ["PHP (OOP, MVC)", "CodeIgniter", "WordPress (themes, plugins)", "MySQL", "PostgreSQL", "REST APIs", "AJAX", "Node.js", "Python (automation)"],
  "Front end": ["HTML5", "CSS3", "JavaScript (ES6+)", "jQuery", "Bootstrap 5", "SASS", "Tailwind CSS", "React / Next.js"],
  "Hosting and DevOps": ["AWS EC2", "Bluehost", "GoDaddy", "Vercel", "Cloudflare CDN", "DNS and subdomains", "SSL", "cPanel", "Cron jobs", "Git and GitHub"],
  "SEO and integrations": ["Core Web Vitals", "Schema and structured data", "XML sitemaps", "robots.txt", "Canonicals and redirects", "Search Console", "PayPal", "Razorpay", "PayGlocal"],
};

export const education = [
  { title: "Bachelor of Computer Application", place: "Siddhant Institute of Management, Pune University", dates: "2018 – 2020" },
  { title: "Diploma in UI Development", place: "Invision, Pune", dates: "" },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectsIn(group: Group) {
  return projects.filter((p) => p.group === group);
}
