
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Globe,
  LayoutDashboard,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

const EMAIL = "mxhitttt.09@gmail.com";
const GITHUB = "https://github.com/mxhitttt";
const PORTFOLIO = "https://mohitttt.site.je";

const navigation = [
  { label: "Overview", href: "#overview" },
  { label: "Explore", href: "#explore" },
  { label: "Repositories", href: "#repositories" },
  { label: "Activity", href: "#activity" },
  { label: "About", href: "#about" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";

    return localStorage.getItem("devboard-theme") === "light"
      ? "light"
      : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("devboard-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-100px 0px -55% 0px",
        threshold: [0, 0.15, 0.3, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setProfileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-primary)] bg-[var(--bg-primary)]/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-4 lg:px-6">
        {/* Main navbar */}
        <div className="flex min-h-[72px] items-center justify-between gap-3">
          {/* Brand */}
          <a
            href="#top"
            onClick={closeMenus}
            aria-label="DevBoard home"
            className="flex min-w-0 shrink-0 items-center gap-2.5"
          >
            <div className="relative shrink-0">
              <img
                src="/devboard-logo.webp"
                alt="DevBoard logo"
                width={42}
                height={42}
                className="h-[42px] w-[42px] rounded-xl border border-[var(--border-primary)] object-cover"
              />
              <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-[2px] border-[var(--bg-primary)] bg-green-500" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  DevBoard
                </span>
                <span className="rounded border border-green-500/25 bg-green-500/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-green-500">
                  Live
                </span>
              </div>

              <p className="hidden text-[10px] text-[var(--text-muted)] sm:block">
                GitHub Developer Dashboard
              </p>
            </div>
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 xl:flex"
          >
            {navigation.map((item) => {
              const isActive = activeSection === item.href.slice(1);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors 2xl:px-3 2xl:text-[13px] ${
                    isActive
                      ? "bg-green-500/10 text-green-500"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}

                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-green-500" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] transition hover:border-green-500/40 hover:bg-[var(--bg-hover)] hover:text-green-500"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Profile dropdown */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                aria-expanded={profileOpen}
                aria-label="Open personal profile"
                className="flex items-center gap-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] py-1.5 pl-1.5 pr-2.5 transition hover:border-green-500/40"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/15 text-sm font-bold text-green-500">
                  M
                </div>

                <div className="text-left">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    Mohit
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)]">
                    Frontend Developer
                  </p>
                </div>

                <ChevronDown
                  size={13}
                  className={`ml-0.5 text-[var(--text-muted)] transition-transform ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {profileOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close profile menu"
                    onClick={() => setProfileOpen(false)}
                    className="fixed inset-0 z-40 cursor-default"
                  />

                  <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[300px] rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-4 shadow-2xl">
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-xl font-bold text-green-500">
                        M
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-semibold text-[var(--text-primary)]">
                          Mohit
                        </h3>

                        <p className="mt-0.5 text-xs text-green-500">
                          Frontend Developer
                        </p>

                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                          <MapPin size={12} />
                          New Delhi, India
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs leading-5 text-[var(--text-muted)]">
                      Turning ideas into digital experiences. Building clean,
                      responsive and user-focused web applications.
                    </p>

                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-3">
                      <Mail size={15} className="shrink-0 text-green-500" />

                      <span className="min-w-0 flex-1 truncate text-xs text-[var(--text-secondary)]">
                        {EMAIL}
                      </span>

                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--text-muted)] transition hover:bg-[var(--bg-hover)] hover:text-green-500"
                      >
                        {copied ? (
                          <Check size={15} />
                        ) : (
                          <Code2 size={15} />
                        )}
                      </button>
                    </div>

                    {copied && (
                      <p className="mt-2 text-[11px] text-green-500">
                        Email address copied!
                      </p>
                    )}

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <a
                        href={GITHUB}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border-primary)] px-3 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-green-500/40 hover:text-green-500"
                      >
                        GitHub <ArrowUpRight size={13} />
                      </a>

                      <a
                        href={PORTFOLIO}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-green-800"
                      >
                        Portfolio <Globe size={13} />
                      </a>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] xl:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Dashboard description */}
        <div className="hidden items-center justify-between border-t border-[var(--border-primary)]/70 py-2 lg:flex">
          <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
            <LayoutDashboard size={14} className="text-green-500" />

            <span className="font-semibold text-[var(--text-secondary)]">
              Developer Dashboard
            </span>

            <span className="text-[var(--border-primary)]">/</span>

            <span>
              Explore profiles, repositories and public developer activity.
            </span>
          </div>

          <span className="text-[10px] font-medium uppercase tracking-[0.13em] text-[var(--text-muted)]">
            Powered by GitHub API
          </span>
        </div>

        {/* Mobile navigation */}
        {mobileOpen && (
          <div className="border-t border-[var(--border-primary)] py-4 xl:hidden">
            <div className="mb-4 rounded-xl border border-green-500/20 bg-green-500/5 p-3">
              <p className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <LayoutDashboard size={16} className="text-green-500" />
                DevBoard Dashboard
              </p>

              <p className="mt-1 text-xs leading-5 text-[var(--text-muted)]">
                Explore GitHub profiles, repositories and developer insights.
              </p>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="grid grid-cols-2 gap-2 sm:grid-cols-3"
            >
              {navigation.map((item) => {
                const isActive = activeSection === item.href.slice(1);

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    aria-current={isActive ? "location" : undefined}
                    className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "border-green-500/30 bg-green-500/10 text-green-500"
                        : "border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-4">
              <p className="font-semibold text-[var(--text-primary)]">
                Mohit
              </p>

              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Frontend Developer · New Delhi, India
              </p>

              <button
                type="button"
                onClick={copyEmail}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-primary)] px-3 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-green-500/40 hover:text-green-500"
              >
                {copied ? <Check size={15} /> : <Mail size={15} />}
                {copied ? "Email copied" : "Copy email address"}
              </button>

              <div className="mt-3 flex gap-4 text-xs font-medium">
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-secondary)] hover:text-green-500"
                >
                  GitHub <ArrowUpRight size={12} className="inline" />
                </a>

                <a
                  href={PORTFOLIO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-secondary)] hover:text-green-500"
                >
                  Portfolio <ArrowUpRight size={12} className="inline" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
