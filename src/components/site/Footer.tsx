import { Link } from "@tanstack/react-router";
import { Github, Globe, Linkedin, Mail, MapPin, BookOpen } from "lucide-react";
import { PROFILE } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="container-x grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl gradient-primary font-display font-bold text-primary-foreground">
              PD
            </div>
            <div>
              <div className="font-display text-lg font-bold text-foreground">{PROFILE.name}</div>
              <div className="text-xs uppercase tracking-widest text-primary">{PROFILE.designation}</div>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            {PROFILE.department} · {PROFILE.program}<br />
            {PROFILE.institution}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { Icon: BookOpen, label: "Scholar", href: PROFILE.profiles.googleScholar },
              { Icon: Globe, label: "ORCID", href: PROFILE.profiles.orcid },
              { Icon: Linkedin, label: "LinkedIn", href: PROFILE.profiles.linkedin },
              { Icon: Github, label: "GitHub", href: PROFILE.profiles.github },
            ].map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground/70 transition-smooth hover:border-primary hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-foreground/80">
            {[
              ["About", "/about"],
              ["Research", "/research"],
              ["Teaching", "/teaching"],
              ["Publications", "/publications"],
              ["Contact", "/contact"],
            ].map(([l, h]) => (
              <li key={h}>
                <Link to={h} className="hover:text-primary">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-foreground/80">
            <li className="flex gap-3">
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <a href={`mailto:${PROFILE.email}`} className="break-all hover:text-primary">{PROFILE.emailDisplay}</a>
            </li>
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              {PROFILE.location}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.designation} · {PROFILE.institution}</p>
        </div>
      </div>
    </footer>
  );
}
