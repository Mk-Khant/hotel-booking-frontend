import { GrCloud } from "react-icons/gr";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const socials = [
  { href: "https://facebook.com", label: "Facebook", icon: <FaFacebookF size={16} /> },
  { href: "https://twitter.com", label: "Twitter", icon: <FaTwitter size={16} /> },
  { href: "https://youtube.com", label: "YouTube", icon: <FaYoutube size={16} /> },
  { href: "https://instagram.com", label: "Instagram", icon: <FaInstagram size={16} /> },
];

export default function FooterComponent() {
  return (
    <footer className="flex-shrink-0 border-t border-white/10 bg-base-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <GrCloud className="text-primary" size={28} />
          <div>
            <p className="font-display text-xl font-semibold">Cloudy Hotel</p>
            <p className="text-sm text-base-content/50">A quiet kind of luxury.</p>
          </div>
        </div>

        <nav className="flex gap-6 text-sm text-base-content/70">
          <Link to="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <Link to="/rooms" className="transition-colors hover:text-primary">
            Rooms
          </Link>
          <Link to="/login" className="transition-colors hover:text-primary">
            Login
          </Link>
        </nav>

        <div className="flex gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-base-content/60 transition-colors hover:border-primary hover:text-primary"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-base-content/40">
        Copyright © {new Date().getFullYear()} Cloudy Hotel. All rights reserved.
      </div>
    </footer>
  );
}
