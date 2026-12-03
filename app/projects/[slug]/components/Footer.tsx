import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p>
          &copy; {profile.name}. Built with Next.js, hosted on Vercel.
        </p>
        <a href="#">Back to top</a>
      </div>
    </footer>
  );
}
