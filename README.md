# Pooja Datal — Portfolio (Next.js)

Your portfolio with projects, resume and full SEO, built with Next.js.
You do NOT need to install anything or write code to put it online.

---

## Put it online (about 15 minutes, all in the browser)

### Step 1 — Unzip
Unzip `Pooja_Datal_Portfolio_NextJS.zip` on your computer. You'll get a folder called `pooja-portfolio`.

### Step 2 — Create a GitHub account
1. Go to https://github.com and click **Sign up** (free).
2. Verify your email.

### Step 3 — Upload the project to GitHub
1. On GitHub, click the **+** (top right) → **New repository**.
2. Repository name: `pooja-portfolio`. Keep it **Public**. Do NOT tick "Add a README".
3. Click **Create repository**.
4. On the next page, click the link **"uploading an existing file"**.
5. Open your unzipped `pooja-portfolio` folder, select **everything inside it** (Ctrl+A), and drag it onto the GitHub page.
   - Drag the files *inside* the folder, not the folder itself.
   - Folders like `app`, `components`, `data`, `public` must upload too. Use Chrome or Edge — they upload folders by drag and drop.
6. Wait for the upload to finish, then click **Commit changes** at the bottom.

### Step 4 — Deploy on Vercel
1. Go to https://vercel.com and click **Sign Up** → **Continue with GitHub**.
2. Click **Add New…** → **Project**.
3. Find `pooja-portfolio` in the list and click **Import**.
4. Don't change any settings. Click **Deploy**.
5. Wait 1–2 minutes. You'll see "Congratulations" and your live address, like
   **https://pooja-portfolio.vercel.app**

Your site is live. Share that link on your resume and LinkedIn.

### Step 5 — Turn on the contact form (one time)
1. Open your live site, scroll to **Let's talk**, and send yourself a test message.
2. Check your Gmail (also Spam) for an email from **FormSubmit** and click **Activate**.
3. From now on, every message people send arrives in your Gmail.

### Step 6 — Tell Google about your site
1. Go to https://search.google.com/search-console and add your Vercel address (choose **URL prefix**).
2. Verify using the **HTML tag** option: copy the code, then on GitHub open `app/layout.tsx`, click the pencil ✏️, and inside `metadata` add:
   `verification: { google: "PASTE-THE-CODE-HERE" },`
   then **Commit changes**. Vercel updates the site by itself.
3. Back in Search Console: **Verify**, then open **Sitemaps** and submit `sitemap.xml`.

---

## How to change text later (no coding)
1. On GitHub, open the `data` folder → `profile.ts`.
2. Click the pencil ✏️ (Edit).
3. Change any text between the quotes `"like this"`. Keep the quotes and commas.
4. Click **Commit changes**. Vercel rebuilds the site automatically in about a minute.

To add your GitHub link: in `profile.ts`, change `github: ""` to `github: "https://github.com/your-username"`.

To replace the resume PDF: open the `public` folder on GitHub → **Add file** → **Upload files**, and upload a new file with exactly the same name `Pooja_Datal_Web_Developer.pdf`.

## Using your own domain later (e.g. poojadatal.com)
1. Vercel → your project → **Settings** → **Domains** → add your domain and follow the DNS steps (GoDaddy or Cloudflare).
2. Vercel → **Settings** → **Environment Variables** → add `NEXT_PUBLIC_SITE_URL` = `https://poojadatal.com`
3. **Deployments** → the three dots on the latest one → **Redeploy**.

---

## What's included

**Pages**
- `/` — one page with hero, projects, experience (resume), skills, education, contact form
- `/projects/sales-crm`, `/projects/hr-portal`, `/projects/consegic-business-intelligence`, `/projects/saturate-insights` — one page per project (more pages = more chances to appear on Google)
- `/thanks` — shown after the contact form is sent

**SEO**
- Title, description, keywords, canonical URL, hreflang and robots tags on every page
- Open Graph + Twitter cards with a 1200×630 preview image (for LinkedIn and WhatsApp)
- JSON-LD structured data: WebSite, ProfilePage, Person, list of projects, and on each project page CreativeWork + BreadcrumbList
- Auto-generated `/sitemap.xml` and `/robots.txt` (your address is filled in by Vercel automatically)
- Fonts self-hosted with `next/font`, all pages pre-rendered as static HTML → fast load and strong Core Web Vitals

**Files you might touch**
```
data/profile.ts            ← ALL text: profile, projects, experience, skills
public/Pooja_Datal_Web_Developer.pdf   ← resume download
app/opengraph-image.png    ← link preview image
app/globals.css            ← colours and design
```

## For developers (optional)
```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```
