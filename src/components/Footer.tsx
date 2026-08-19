import { Github, Instagram, Linkedin } from "lucide-react";
import { profile, socials } from "../data/profile";

const socialLinks = [
  { icon: Github, href: socials.github, label: "GitHub" },
  { icon: Linkedin, href: socials.linkedin, label: "LinkedIn" },
  { icon: Instagram, href: socials.instagram, label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-ink-border px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-border font-display text-xs">
            {profile.initials}
          </span>
          <div>
            <p className="text-sm text-paper">{profile.name}</p>
            <p className="font-mono text-[11px] text-paper-faint">
              Building. Learning. Creating.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-border text-paper-dim transition-colors hover:border-accent-soft/50 hover:text-paper"
            >
              <s.icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
