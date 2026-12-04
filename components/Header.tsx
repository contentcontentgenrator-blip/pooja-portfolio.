import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  return (
    <header className="top">
      <div className="wrap top-in">
        <Link className="logo" href="/" aria-label="Pooja Datal, home">
          <span className="logo-mark" aria-hidden="true">PD</span>
          <span>pooja<span className="logo-dot">.</span>datal</span>
        </Link>
        <nav aria-label="Main">
          <Link href="/#crm">CRM</Link>
          <Link href="/#work">Websites</Link>
          <Link href="/#tools">Automation</Link>
          <Link href="/#seo">SEO</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/resume">Resume</Link>
          <Link className="nav-cta" href="/#contact">Contact</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
