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
    "PHP developer with 4+ years building and running production websites and the internal tools behind them: market research report stores, a full CRM suite (DM CRM, email marketing, Sales CRM) and Python automation. Hands-on from code to hosting, DNS, Cloudflare CDN and technical SEO.",
  description:
    "PHP and WordPress developer in Pune with 4+ years building company websites, a CRM suite (DM CRM, email marketing, Sales CRM), Python automation, hosting, Cloudflare CDN and technical SEO.",
  status: "Open to web developer roles", // small badge at the top of the page (leave "" to hide)
};

// Quick numbers shown under the intro.
export const stats = [
  { value: "4+", label: "years building for the web" },
  { value: "9", label: "projects shipped and in use" },
  { value: "3", label: "CRM tools built end to end" },
];

// Core skills in the moving strip under the hero.
export const highlights = ["PHP", "CodeIgniter", "WordPress", "MySQL", "JavaScript", "jQuery", "AJAX", "REST APIs", "Bootstrap", "Python", "AWS EC2", "Cloudflare", "Technical SEO", "CRM development"];

// "Built to be found": the technical SEO I do on every site.
export const seo = {
  title: "Built to be found",
  lead: "Every site I ship gets the technical SEO done properly, so it loads fast and ranks.",
  points: [
    { title: "Core Web Vitals", detail: "Fast, stable pages: lean templates, Cloudflare caching and no layout shift." },
    { title: "Structured data", detail: "Schema.org markup for organisations, reports, breadcrumbs and people." },
    { title: "Crawl and index control", detail: "XML sitemaps, robots.txt, canonicals and clean 301 redirects." },
    { title: "Search Console", detail: "Coverage, queries and fixes tracked after every release." },
  ],
  // Shown under the points: what this portfolio site itself does.
  proof: ["Static HTML pages", "JSON-LD schema", "XML sitemap", "Canonical URLs", "Open Graph previews", "No layout shift"],
};

// Which home-page section a project appears in.
export const groups = {
  crm: { title: "CRM suite", lead: "Three connected tools that take a website lead from first form to closed deal. I built all three." },
  web: { title: "Websites", lead: "Live PHP and WordPress websites I built and run for market research companies, with lead capture wired to the DM CRM." },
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
    leadFlow: true,
  },

  // ---------- Websites ----------
  {
    slug: "reports-insights",
    title: "Reports Insights",
    group: "web",
    type: "Market research and consulting website",
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap", "Cloudflare"],
    oneLine: "Company website for Reports Insights Consulting: market research reports across 14 industries, trending reports, blogs, press releases and sales chat.",
    summary:
      "The main website of Reports Insights Consulting, where I work. It sells market research reports, consulting and forecasts across 14 industries, with trending reports, insights and press releases, and a live chat that connects visitors with the sales team.",
    points: [
      "Industry pages for 14 sectors, with trending industries and trending reports on the home page",
      "Report pages with forecast details, CAGR and page counts",
      "Blogs and press releases section for fresh, indexable content",
      "Live sales chat, newsletter signup and contact options",
      "Hosting, Cloudflare CDN, SSL and technical SEO",
    ],
    url: "https://www.reportsinsights.com/",
  },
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
  },

  {
    slug: "market-research-community",
    title: "Market Research Community",
    group: "web",
    type: "WordPress research website",
    stack: ["WordPress", "PHP", "MySQL", "jQuery", "Cloudflare"],
    oneLine: "WordPress site for Reports Insights Consulting's custom research and consulting brand: services, latest reports, 15 industry pages and blogs.",
    summary:
      "A WordPress website for Market Research Community, a product of Reports Insights Consulting. It presents custom research, growth consulting and client acquisition services, with latest reports, industry pages and a blog.",
    points: [
      "Built on WordPress, with custom page layouts for services, industries and reports",
      "Services tabs for custom research, growth consulting, client acquisition and innovation",
      "Latest reports, trending industries and 15 industry pages",
      "Blog section, site search, testimonials and contact pages",
      "Served through Cloudflare, with technical SEO across the site",
    ],
    url: "https://marketresearchcommunity.com/",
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
      "Build and maintain market-intelligence websites end to end in PHP, MySQL, HTML, Bootstrap and CSS (Reports Insights, Consegic Business Intelligence) and the WordPress site Market Research Community.",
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
