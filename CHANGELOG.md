# Changelog

All notable changes to this documentation website are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

This file tracks the website repository (`mynum`), not the documented packages. Package
releases are recorded in [Numiq](https://github.com/munachi-me/numiq/blob/main/CHANGELOG.md)
and [Numviz](https://github.com/munachi-me/numviz/blob/main/CHANGELOG.md).

## [1.0.0] - 2026-11-28

First release of the documentation platform, covering `@munachi-me/numiq` 2.0.1 and
`@munachi-me/numviz` 1.0.2.

### Added

**Website**

- Ecosystem homepage introducing both packages, with an optional combined workflow and
  links to GitHub, npm and documentation for each.
- Separate landing pages for Numiq (`/numiq`, orange) and Numviz (`/numviz`, green).
- Cross-product search with `Ctrl`/`Cmd` + `K`, results labelled by product name, and
  keyboard selection.
- Light, dark and system themes with per-product accent colours retained in both.
- Responsive header with a product switcher, an inline nav on large screens and a drawer
  below `lg`; branded footer; branded 404 page.

**Numiq documentation** — 21 pages

- Introduction, getting started, installation, data loading, dataset fundamentals,
  transformation, querying, grouping and aggregation, statistics, metrics and insights,
  joins and reshaping, window functions and time series, pipelines and validation,
  examples, compatibility and troubleshooting.
- API reference split into I/O, datasets, query and aggregation, statistics, and
  operations.

**Numviz documentation** — 12 pages

- Introduction, getting started, installation, charts, tables, metrics and KPI
  dashboards, dashboard export, React and Next.js integration, examples, troubleshooting
  and API reference.

**Tooling**

- `npm run check:examples` verifies every documented import, package version, install
  command and Numviz error code against the installed packages (85 identifiers across 348
  code blocks).
- `npm run check:links` verifies internal routes, heading anchors and sidebar entries.
- `Verify` GitHub Actions workflow runs typecheck, lint, format check, example
  verification, build and link check on every pull request and push to `main`.

### Notes

- Package versions are pinned in `devDependencies` and mirrored in `lib/products.ts`;
  `check:examples` fails when they drift.
- The site title, description and canonical origin come from `NEXT_PUBLIC_SITE_NAME`,
  `NEXT_PUBLIC_SITE_DESCRIPTION` and `NEXT_PUBLIC_SITE_URL`. No domain is assumed; without
  configuration the build falls back to the Vercel deployment URL.
- Not deployed from this repository yet: no Vercel project or custom domain is configured.
