import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p>
          &copy; {profile.name} · {profile.role}, {profile.location}
        </p>
        <a href="#main">Back to top ↑</a>
      </div>
    </footer>
  );
}
