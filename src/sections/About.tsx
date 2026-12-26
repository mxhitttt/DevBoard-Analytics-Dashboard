
import {
  Activity,
  ArrowUpRight,
  Database,
  GitBranch,
  Search,
  ShieldCheck,
} from "lucide-react";

const projectDetails = [
  {
    title: "Developer discovery",
    description:
      "Find public GitHub developers through usernames and keywords. Explore profile information, followers, repositories and more.",
    icon: Search,
    color: "#F4C45E",
  },
  {
    title: "Repository insights",
    description:
      "Explore projects through programming languages, stars, forks, descriptions and repository update information.",
    icon: GitBranch,
    color: "#78C99A",
  },
  {
    title: "Activity and commits",
    description:
      "Inspect available public events and matching commit records with messages, timestamps and repository references.",
    icon: Activity,
    color: "#A99AFF",
  },
  {
    title: "Contribution overview",
    description:
      "Understand contribution patterns through a calendar-style activity graph powered by an external data service.",
    icon: Database,
    color: "#65C5E8",
  },
];

const technologies = [
  {
    name: "React",
    detail: "Component-based interface",
  },
  {
    name: "TypeScript",
    detail: "Type-safe application logic",
  },
  {
    name: "Tailwind CSS",
    detail: "Responsive styling system",
  },
  {
    name: "Vite",
    detail: "Development and build tooling",
  },
  {
    name: "GitHub REST API",
    detail: "Public developer data",
  },
];

function TechLogo({ name }: { name: string }) {
  if (name === "React") {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="h-9 w-9"
      >
        <g stroke="#61DAFB" strokeWidth="1.8">
          <ellipse cx="20" cy="20" rx="17" ry="6.5" />
          <ellipse
            cx="20"
            cy="20"
            rx="17"
            ry="6.5"
            transform="rotate(60 20 20)"
          />
          <ellipse
            cx="20"
            cy="20"
            rx="17"
            ry="6.5"
            transform="rotate(120 20 20)"
          />
        </g>
        <circle cx="20" cy="20" r="3.2" fill="#61DAFB" />
      </svg>
    );
  }

  if (name === "TypeScript") {
    return (
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="h-9 w-9"
      >
        <rect
          x="3"
          y="3"
          width="34"
          height="34"
          rx="5"
          fill="#3178C6"
        />
        <path
          d="M10 15H27V19H21V30H16V19H10V15Z"
          fill="white"
        />
        <path
          d="M29.5 19.4C28.6 18.9 27.8 18.7 27 18.7C26 18.7 25.5 19.1 25.5 19.6C25.5 20.2 26.2 20.4 27.5 20.9C30.1 21.8 31.2 22.9 31.2 25.1C31.2 28.1 29 30 25.8 30C24.1 30 22.5 29.6 21.3 28.8L22.5 25.5C23.6 26.3 24.7 26.7 25.8 26.7C26.9 26.7 27.5 26.3 27.5 25.7C27.5 25 27 24.7 25.4 24.2C22.9 23.3 21.9 22.2 21.9 20.1C21.9 17.5 23.9 15.5 27.1 15.5C28.5 15.5 29.7 15.8 30.8 16.4L29.5 19.4Z"
          fill="white"
        />
      </svg>
    );
  }

  if (name === "Tailwind CSS") {
    return (
      <svg
        viewBox="0 0 36 36"
        aria-hidden="true"
        className="h-9 w-9"
      >
        <path
          fill="#06B6D4"
          d="M18 6C12.5 6 9.1 8.75 7.5 14.25C9.9 10.95 12.7 9.7 15.9 10.5C17.7 10.95 19 12.3 20.4 13.7C22.7 16 25.3 18.6 30 18.6C35.5 18.6 38.9 15.85 40.5 10.35C38.1 13.65 35.3 14.9 32.1 14.1C30.3 13.65 29 12.3 27.6 10.9C25.3 8.6 22.7 6 18 6ZM7.5 21.75C9.9 18.45 12.7 17.2 15.9 18C17.7 18.45 19 19.8 20.4 21.2C22.7 23.5 25.3 26.1 30 26.1C35.5 26.1 38.9 23.35 40.5 17.85C38.1 21.15 35.3 22.4 32.1 21.6C30.3 21.15 29 19.8 27.6 18.4C25.3 16.1 22.7 13.5 18 13.5C12.5 13.5 9.1 16.25 7.5 21.75Z"
          transform="translate(-6 -3) scale(0.85)"
        />
      </svg>
    );
  }

  if (name === "Vite") {
    return (
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="h-9 w-9"
      >
        <path
          d="M4 8.5L19.1 36.2C19.5 36.9 20.5 36.9 20.9 36.2L36 8.5C36.5 7.6 35.8 6.5 34.8 6.6L20 9.2L5.2 6.6C4.2 6.5 3.5 7.6 4 8.5Z"
          fill="#646CFF"
        />
        <path
          d="M25.2 3.5L16.4 20.6C16.1 21.2 16.6 21.9 17.3 21.8L22.1 21.1L20.6 30.8C20.5 31.5 21.4 31.8 21.8 31.2L31 15.6C31.4 14.9 30.9 14.2 30.1 14.3L25.1 15.1L27.1 4.1C27.2 3.3 25.7 2.8 25.2 3.5Z"
          fill="#FBCB45"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-9 w-9 fill-white"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.467-2.38 1.235-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.29-1.552 3.296-1.23 3.296-1.23.653 1.653.242 2.873.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.604-.015 2.896-.015 3.29 0 .322.216.694.825.576C20.565 22.092 24 17.596 24 12.297c0-6.627-5.373-12-12-12Z" />
    </svg>
  );
}

function About() {
  return (
    <section
      id="about"
      className="w-full overflow-hidden bg-[#10251b] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">

        {/* Opening */}
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-16">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-green-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-green-400">
                About the project
              </span>
            </div>

            <h2 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              A clearer view of
              <span className="block text-green-400">
                developer work.
              </span>
            </h2>
          </div>

          <div className="max-w-lg border-l border-white/15 pl-5 sm:pl-7 lg:ml-auto">
            <p className="text-sm leading-7 text-green-50/70 sm:text-base">
              DevBoard brings public GitHub profiles, repositories
              and developer activity into one focused workspace.
              It makes useful information easier to explore without
              making the experience feel crowded.
            </p>

            <a
              href="https://docs.github.com/en/rest"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-300 transition-colors hover:text-white"
            >
              Explore GitHub REST API
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Project story */}
        <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 sm:mt-20 sm:pt-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-400">
              The idea behind DevBoard
            </p>

            <h3 className="mt-5 max-w-xl text-2xl font-semibold leading-snug tracking-tight sm:text-3xl lg:text-4xl">
              Developer activity deserves more than a list of repositories.
            </h3>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:pt-1">
            <div className="max-w-2xl space-y-4 text-sm leading-7 text-green-50/60 sm:text-base">
              <p>
                Understanding a developer's work means looking
                beyond a single project. Profiles, repository
                information, commits and contribution patterns
                each tell a different part of the story.
              </p>

              <p>
                DevBoard brings these details together in a
                consistent browsing experience, helping visitors
                discover developers and understand their publicly
                available work.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2.5 text-sm text-green-50/75">
                <ShieldCheck size={17} className="text-green-400" />
                Source-backed information
              </div>

              <div className="flex items-center gap-2.5 text-sm text-green-50/75">
                <Database size={17} className="text-green-400" />
                Public data exploration
              </div>
            </div>
          </div>
        </div>

        {/* Project principle */}
        <div className="mt-16 grid gap-6 border-y border-white/10 py-9 sm:mt-20 sm:py-11 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-400">
              The principle
            </p>

            <p className="mt-3 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Real
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end sm:gap-8">
            <div className="max-w-xl">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                No fabricated metrics. No misleading numbers.
              </h3>

              <p className="mt-3 text-sm leading-7 text-green-50/55 sm:text-base">
                The dashboard presents information returned by its
                connected sources. When data is unavailable or
                incomplete, its limitations should remain clear.
              </p>
            </div>

            <ShieldCheck
              size={34}
              strokeWidth={1.4}
              className="shrink-0 text-green-400"
            />
          </div>
        </div>

        {/* Capabilities */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-9 grid gap-5 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-400">
                What you can do
              </p>

              <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                Built for deeper exploration.
              </h3>
            </div>

            <p className="max-w-md text-sm leading-7 text-green-50/55 lg:ml-auto">
              Explore the people, projects and activity behind
              publicly available GitHub data.
            </p>
          </div>

          <div className="grid gap-x-12 lg:grid-cols-2">
            {projectDetails.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group flex gap-4 border-t border-white/15 py-7 sm:gap-6 sm:py-8"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#1b392a] transition-transform duration-300 group-hover:scale-105"
                    style={{ color: item.color }}
                  >
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-green-300 sm:text-xl">
                        {item.title}
                      </h4>

                      <ArrowUpRight
                        size={17}
                        className="mt-1 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-green-400"
                      />
                    </div>

                    <p className="mt-2.5 max-w-lg text-sm leading-7 text-green-50/55">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Technology showcase */}
        <div className="mt-16 border-t border-white/10 pt-10 sm:mt-20 sm:pt-12">
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-300 transition-colors hover:text-white">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-400">
                Technology
              </p>

              <h3 className="mt-4 max-w-lg text-2xl font-semibold leading-snug tracking-tight sm:text-3xl lg:text-4xl">
                The stack behind the experience.
              </h3>
            </div>

            <p className="max-w-md text-sm leading-7 text-green-50/55 lg:ml-auto">
              A modern frontend setup focused on reusable
              components, maintainable code and responsive
              interfaces.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-3 lg:grid-cols-5">
            {technologies.map((technology) => (
              <div
                key={technology.name}
                className="group flex min-h-[155px] flex-col justify-between border-b border-r border-white/10 bg-transparent p-4 transition-colors duration-300 hover:bg-[#173627] sm:min-h-[165px] sm:p-5"
              >
                <div className="flex h-10 items-center">
                  <TechLogo name={technology.name} />
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-white transition-colors group-hover:text-green-300 sm:text-base">
                    {technology.name}
                  </h4>

                  <p className="mt-1.5 text-xs leading-5 text-green-100/90 sm:text-sm">
                    {technology.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data transparency */}
        <div className="mt-16 grid gap-6 border-y border-white/10 py-9 sm:mt-20 sm:py-11 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-12">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1b392a] text-green-400">
              <ShieldCheck size={20} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-green-400">
                Transparency
              </p>

              <h3 className="mt-1 text-lg font-semibold">
                Honest data. Clear limitations.
              </h3>
            </div>
          </div>

          <div>
            <p className="max-w-2xl text-sm leading-7 text-green-50/55 sm:text-base">
              GitHub API rate limits and public data availability
              can affect results. Public events are not a complete
              contribution history, and private activity is not
              included. Contribution calendar information may
              come from an external service.
            </p>

            <a
              href="https://docs.github.com/en/rest"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-300 transition-colors hover:text-white"
            >
              Read API documentation
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
