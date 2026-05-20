import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative mt-32 overflow-hidden bg-[color:var(--ink)] text-[color:var(--bone)]">
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-italiana text-xs uppercase tracking-[0.4em] text-[color:var(--bone)]/60">
              Marketing that gets talked about
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05] md:text-7xl">
              Let&rsquo;s make your<br />
              <span className="italic text-[color:var(--gold)]">brand</span> the moment.
            </h2>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-colors hover:bg-[color:var(--crimson-deep)]"
            >
              Start a project →
            </Link>
          </div>

          <div className="md:col-span-3">
            <p className="font-italiana text-[0.65rem] uppercase tracking-[0.4em] text-[color:var(--bone)]/60">Studio</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-[color:var(--gold)]">About</Link></li>
              <li><Link to="/services" className="hover:text-[color:var(--gold)]">Services</Link></li>
              <li><Link to="/reviews" className="hover:text-[color:var(--gold)]">Reviews</Link></li>
              <li><Link to="/gallery" className="hover:text-[color:var(--gold)]">Gallery</Link></li>
              <li><Link to="/journal" className="hover:text-[color:var(--gold)]">Journal</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-italiana text-[0.65rem] uppercase tracking-[0.4em] text-[color:var(--bone)]/60">Reach out</p>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-[color:var(--gold)]" /> hello@socialshreyaa.com</li>
              <li className="flex items-center gap-3"><Instagram className="h-4 w-4 text-[color:var(--gold)]" /> @social.shreyaa</li>
              <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[color:var(--gold)]" /> New Delhi · serving 🇮🇳 🇬🇧 🇦🇪 🇺🇸</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[color:var(--bone)]/15 pt-8 text-xs text-[color:var(--bone)]/55 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Shreya Goel. All rights reserved.</p>
          <p className="font-italiana uppercase tracking-[0.3em]">Built in Delhi · For brands ready to lead</p>
        </div>
      </div>
    </footer>
  );
}