# Changelog

All notable changes to this documentation website are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

This file tracks the website repository (`mynum`), not the documented packages. Package
releases are recorded in [Numiq](https://github.com/munachi-me/numiq/blob/main/CHANGELOG.md)
and [Numviz](https://github.com/munachi-me/numviz/blob/main/CHANGELOG.md).

## [1.0.2] - 2026-11-28

Site identity: the website is titled **MyNum — Developer Tools for Data Analysis and
Visualization**.

### Changed

- `lib/site.ts` gains `title`, defaulting to `MyNum — Developer Tools for Data Analysis and
Visualization` and overridable with `NEXT_PUBLIC_SITE_TITLE`. `name` stays `MyNum` and is
  used for the wordmark and the `· MyNum` page-title suffix. `tagline` now reads
  `Developer Tools for Data Analysis and Visualization`.
- `app/layout.tsx` uses `siteConfig.title` for the default `<title>`, Open Graph title and
  Twitter title; `og:site_name` and `applicationName` keep the short `MyNum`. `MyNum` is
  added to the keyword list.
- `app/opengraph-image.tsx` uses the full title as the image alt text.
- `README.md` is retitled and documents `NEXT_PUBLIC_SITE_TITLE`; the stale `Numiq
Documentation` default in the configuration table is gone.
- `AGENTS.md` records the brand, repository and product names as three separate things.
- `package.json` description states the brand and what the site documents.

Rendered titles: `/` is `MyNum — Developer Tools for Data Analysis and Visualization`,
product pages are `<Product> — … · MyNum`, documentation pages are `<Page> · <Product> ·
MyNum`.

## [1.0.1] - 2026-11-28

Documentation update for `@munachi-me/numiq` 2.0.2, which was released after 1.0.0.

### Changed

- Numiq version references raised from 2.0.1 to 2.0.2 across installation, getting
  started, examples and the API reference; `@munachi-me/numiq` in `devDependencies` and
  `lib/products.ts` follow, so `check:examples` enforces the new pin.
- "Patch releases after 2.0.0" now covers 2.0.2: chunked reads report error and warning
  row numbers counted across the file instead of restarting inside each chunk, with a
  worked example showing a whole-file read and a `chunkSize: 2` read agreeing on `Row 5`.
- `chunkDelimited()` and the "Large files" guide state that per-chunk parsing matches a
  whole-file load, including row numbers.
- `collectChunks()` is documented as returning a dataset whose `importReport` is `null`;
  per-chunk warnings are dropped, so read them from `chunkDelimited()` instead.

Numviz is unchanged: `munachi-me/numviz` `main` is identical to the `v1.0.2` tag.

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
