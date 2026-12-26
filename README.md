# DevBoard --- GitHub Developer Dashboard

Explore public GitHub developer profiles, repositories, contribution
activity, and repository insights in one focused dashboard.

**Live demo:** https://devboard-analytics-dashboard.vercel.app/
**Repository:** https://github.com/mxhitttt/DevBoard-Analytics-Dashboard

------------------------------------------------------------------------

## Overview

DevBoard is a responsive GitHub analytics dashboard built to make public
developer activity easier to explore. Search for a GitHub username and
review profile information, repository statistics, contribution
activity, and recent public events through a clean interface.

<<<<<<< HEAD
## The Problem

Most dashboard templates and tutorials are built around **business data**: traffic, revenue, users. Developers and engineering teams rarely get a clean, visual view of **their own work**:

- Commit activity is buried inside `git log` or a single repo's Insights tab.
- Pull requests, issues and build status live in different places, so answering "how is the project doing this week?" means opening four ta
- Beginners building dashboards have almost no realistic, developer-themed examples to learn from.

## The Solution

DevBoard puts commits, pull requests, issues, builds and language usage on **one screen**, with filters, charts and searchable tables, so a team can understand project health in seconds.

## How DevBoard Is Different

| | Typical analytics dashboard | GitHub Insights | **DevBoard** |
|---|---|---|---|
| Data focus | Traffic, sales, users | Single repository | **Development activity in one view** |
| Metrics | Business KPIs | Fixed, limited filters | **Commits, PRs, issues, builds, languages together** |
| Customization | Template-based | Not customizable | **Date ranges, theme, searchable and sortable tables** |
| Codebase | Often JavaScript, loosely typed | Closed source | **Open source, fully typed with TypeScript** |
| Learning value | Generic CRUD charts | None | **Realistic dev-domain data model and clean architecture** |
=======
The project uses GitHub's public data rather than fabricated demo
metrics. Where an API or third-party source has limitations, the
interface should communicate those limitations instead of presenting
incomplete information as a complete record.
>>>>>>> e99b533 (Add README and secure environment configuration)

## Features

-   **Developer overview** --- Search for a GitHub username and view
    public profile details.
-   **Profile statistics** --- View public repository, follower,
    following, and repository-star information.
-   **Contribution graph** --- Explore contribution activity using the
    GitHub Contributions API by Jogruber.
-   **Repository explorer** --- Browse a developer's public repositories
    and inspect details such as language, stars, forks, and last update.
-   **Developer discovery** --- Search public GitHub users and explore
    results using available filters.
-   **Recent activity** --- Review available recent public GitHub
    events, including supported event types.
-   **Commit activity** --- Display commit information returned by
    GitHub's commit search endpoint, with the limitations of GitHub's
    search index in mind.
-   **Responsive interface** --- Layouts designed for desktop, tablet,
    and mobile screens.
-   **Accessible UI details** --- Semantic structure, readable contrast,
    keyboard-friendly controls, and clear loading, empty, and error
    states.

## Technology

  -----------------------------------------------------------------------
  Technology                          Usage
  ----------------------------------- -----------------------------------
  React                               Component-based user interface

  TypeScript                          Type-safe application code

  Vite                                Development server and production
                                      build

  Tailwind CSS                        Responsive styling and design
                                      system

  Lucide React                        Interface icons

  Recharts                            Data visualisation

  GitHub REST API                     Public profiles, repositories,
                                      events, and commit search
  -----------------------------------------------------------------------

## Performance and Lighthouse

The production build was tested locally using Vite Preview
(`http://localhost:4173/`) in an Incognito browser session. The reported
Lighthouse results were:

  Lighthouse category     Reported score
  --------------------- ----------------
  Performance                        100
  Accessibility                      100
  Best Practices                     100
  SEO                                100

**Important:** Lighthouse scores are out of 100, so "100+" is not a
valid score. These are the results reported for the local production
preview at the time of testing; they are not a guarantee of the same
scores on every device or after deployment. Hosting, network conditions,
browser versions, API responses, and third-party services can affect
live results. Re-run Lighthouse against the deployed URL to record the
final production scores.

The production build completed successfully with `npm run build`.

## Data sources and limitations

DevBoard is designed to show real data returned by its configured
sources. It does not generate or hardcode fictional live activity.

-   **GitHub REST API:** Supplies public profile, repository, public
    event, and commit-search data.
-   **GitHub Contributions API by Jogruber:** Supplies the contribution
    calendar data. This is a third-party service, not an official GitHub
    endpoint.
-   **Public activity is not complete account history:** GitHub's public
    events endpoint returns a limited recent event feed and does not
    represent every action or private activity.
-   **Commit search is not a complete commit archive:** GitHub Search
    API results depend on GitHub's indexing and identity matching.
    Commits may be missing when author or committer information is not
    associated with the searched GitHub account. Search results are also
    limited by the API.
-   **Repository coverage:** The current implementation retrieves up to
    100 repositories in its profile request. Statistics based on that
    response may not include repositories beyond that limit.
-   **Private data:** DevBoard does not display private repositories or
    private contributions unless a future implementation explicitly
    supports and is authorized to access them.

If a source returns incomplete or unavailable data, the dashboard should
show that limitation or an appropriate empty/error state rather than
inventing values.

## Getting started

### Requirements

-   Node.js (a current LTS version is recommended)
-   npm
-   A GitHub personal access token for authenticated API requests and
    higher rate limits

### Installation

``` bash
git clone https://github.com/mxhitttt/DevBoard-Analytics-Dashboard.git
cd DevBoard-Analytics-Dashboard
npm install
```

### Environment variables

Create a `.env.local` file in the project root:

``` env
GITHUB_TOKEN=your_github_token
```

Keep this token private. Do not add `.env`, `.env.local`, or any file
containing credentials to Git. The Vite configuration reads the token
for the development/preview API proxy; it is not intended to be exposed
as a client-side `VITE_` variable.

Restart the development server after changing environment variables.

### Run locally

``` bash
npm run dev
```

Vite will print the local development URL in the terminal.

### Create and preview a production build

``` bash
npm run build
npm run preview
```

The preview server normally runs at `http://localhost:4173/`.

## Project structure

``` text
DevBoard/
├── public/
│   ├── .well-known/
│   ├── devboard-logo.webp
│   ├── favicon.webp
│   ├── llms.txt
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── common/
│   │   └── layout/
│   ├── context/
│   ├── sections/
│   │   ├── About.tsx
│   │   ├── Activity.tsx
│   │   ├── Explore.tsx
│   │   ├── Overview.tsx
│   │   └── Repositories.tsx
│   ├── services/
│   │   └── github.ts
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
└── package.json
```

## Quality checks

<<<<<<< HEAD




- **Mock data first, API later.** The UI depends on typed interfaces, not on the data source, so swapping mock data for the GitHub API does not require touching components.
- **Custom hooks for logic.** Filtering, sorting and pagination live in hooks, which keeps components focused on rendering.
- **Mobile-first responsive design** so the dashboard stays usable on small screens.
=======
Before deploying, run:
>>>>>>> e99b533 (Add README and secure environment configuration)

``` bash
npm run build
```

Then verify the production preview and test:

-   Search for several valid public GitHub usernames.
-   Check loading, no-result, rate-limit, and API-error states.
-   Open repository and profile links.
-   Confirm that missing or partial commit/contribution data is not
    represented as a complete history.
-   Test the layout at mobile, tablet, and desktop widths.
-   Run Lighthouse against the deployed site and compare the four
    category scores.

## Security

-   Never commit GitHub tokens, API keys, or other secrets.
-   Keep local environment files out of version control.
-   If a token is ever exposed or committed, revoke it and create a
    replacement.
-   Use least-privilege access for any token used by the application.

## Author

**Mohit**\
Frontend Developer

-   GitHub: https://github.com/mxhitttt
-   Portfolio: https://mohitttt.site.je
-   Email: mxhitttt.09@gmail.com

<<<<<<< HEAD
MIT
=======
------------------------------------------------------------------------

Built with React, TypeScript, Tailwind CSS, and the GitHub API.
>>>>>>> e99b533 (Add README and secure environment configuration)
