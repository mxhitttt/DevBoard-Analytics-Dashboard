
import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Globe,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

const EMAIL = "mxhitttt.09@gmail.com";
const GITHUB = "https://github.com/mxhitttt";
const PORTFOLIO = "https://mohitttt.site.je";

const sections = [
  { label: "Overview", href: "#overview" },
  { label: "Explore Developers", href: "#explore" },
  { label: "Repositories", href: "#repositories" },
  { label: "Developer Activity", href: "#activity" },
  { label: "About DevBoard", href: "#about" },
];

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.05c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.24-5.1 5.52.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer className="border-t border-[var(--border-primary)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-[1600px] px-2 pb-6 pt-12 sm:px-3 sm:pt-14 lg:px-4 lg:pt-16">
        {/* Footer introduction */}
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[var(--border-primary)] pb-9 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-green-500">
              Built for the developer community
            </p>

            <h2 className="max-w-2xl text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Understand the people behind the code.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--text-muted)]">
              Explore developers, discover repositories and get a clearer view
              of the open-source community with DevBoard.
            </p>
          </div>

          <a
            href="#overview"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            Explore Dashboard
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Main footer columns */}
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div>
            <a href="#top" className="inline-flex items-center gap-3">
              <img
                src="/devboard-logo.webp"
                alt="DevBoard logo"
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 rounded-xl border border-[var(--border-primary)] object-cover"
              />

              <div>
                <p className="text-lg font-bold text-[var(--text-primary)]">
                  DevBoard
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  GitHub Developer Dashboard
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-6 text-[var(--text-muted)]">
              A developer-focused space to explore GitHub profiles, repository
              insights and public activity — all in one place.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Powered by GitHub REST API
            </div>

            <div className="mt-5 flex items-center gap-2">
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mohit's GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] transition hover:border-green-500/40 hover:text-green-500"
              >
                <GitHubIcon />
              </a>

              <a
                href={PORTFOLIO}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mohit's portfolio"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] transition hover:border-green-500/40 hover:text-green-500"
              >
                <Globe size={18} />
              </a>

              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email Mohit"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] transition hover:border-green-500/40 hover:text-green-500"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Dashboard links */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-[var(--text-primary)]">
              Dashboard
            </h3>

            <ul className="space-y-3">
              {sections.map((section) => (
                <li key={section.href}>
                  <a
                    href={section.href}
                    className="group inline-flex items-center gap-2 text-sm text-[var(--text-muted)] transition hover:text-green-500"
                  >
                    <span className="h-1 w-1 rounded-full bg-[var(--text-muted)] transition group-hover:bg-green-800" />
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project details */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-[var(--text-primary)]">
              What is DevBoard?
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-500/10 text-green-500">
                  <Code2 size={17} />
                </div>

                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    Developer Discovery
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[var(--text-muted)]">
                    Search public developer profiles across GitHub.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-500/10 text-green-500">
                  <Globe size={17} />
                </div>

                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    Repository Insights
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[var(--text-muted)]">
                    Explore repositories and their public statistics.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-500/10 text-green-500">
                  <MessageCircle size={17} />
                </div>

                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    Community Insights
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[var(--text-muted)]">
                    Understand public developer activity and engagement.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Personal contact card */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-[var(--text-primary)]">
              Meet the Developer
            </h3>

            <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-xl font-bold text-green-500">
                  M
                </div>

                <div>
                  <p className="font-semibold text-[var(--text-primary)]">
                    Mohit
                  </p>
                  <p className="mt-1 text-xs text-green-500">
                    Frontend Developer
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <MapPin size={14} className="text-green-500" />
                New Delhi, India
              </div>

              <p className="mt-3 text-xs leading-5 text-[var(--text-muted)]">
                Turning ideas into digital experiences.
              </p>

              <button
                type="button"
                onClick={copyEmail}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-primary)] px-3 py-3 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-green-500/40 hover:bg-green-800/5 hover:text-green-500"
              >
                {copied ? <Check size={15} /> : <Mail size={15} />}
                {copied ? "Email copied!" : "Copy email address"}
              </button>

              <div className="mt-3 flex items-center justify-between gap-3">
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[var(--text-muted)] transition hover:text-green-500"
                >
                  GitHub <ArrowUpRight size={12} className="inline" />
                </a>

                <a
                  href={PORTFOLIO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[var(--text-muted)] transition hover:text-green-500"
                >
                  Portfolio <ArrowUpRight size={12} className="inline" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 grid grid-cols-1 items-center gap-4 border-t border-[var(--border-primary)] pt-6 sm:grid-cols-[1fr_auto_1fr]">
          {/* Copyright */}
          <p className="text-center text-xs text-[var(--text-muted)] sm:text-left">
            © {new Date().getFullYear()} DevBoard. All rights reserved.
          </p>

         {/* Centered personal tagline */}
<p className="text-center text-xs leading-6 text-[var(--text-muted)]">
  Turning ideas into digital experiences
  <Heart
    size={12}
    fill="currentColor"
    className="ml-1 inline text-green-500"
  />
</p>
          {/* Technology and back to top */}
          <div className="flex items-center justify-center gap-4 sm:justify-end">
            <span className="text-center text-[11px] text-[var(--text-muted)]">
              Built with React, TypeScript & Tailwind CSS
            </span>

            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] transition hover:border-green-500/40 hover:bg-green-800/10 hover:text-green-500"
            >
              <ArrowUp size={17} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
