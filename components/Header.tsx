import Link from "next/link";

export default function Header() {
  return (
    <header className="top">
      <div className="wrap top-in">
        <Link className="logo" href="/" aria-label="Pooja Datal, home">
          pooja<span>.</span>datal
        </Link>
        <nav aria-label="Main">
          <Link href="/#work">Projects</Link>
          <Link href="/#experience">Resume</Link>
          <Link href="/#skills">Skills</Link>
          <Link className="nav-cta" href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
