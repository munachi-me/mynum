/**
 * Site-wide configuration.
 *
 * Everything here can be overridden with environment variables so the
 * deployment URL, title and repository links are never hardcoded into pages.
 * Until a custom domain is configured the site falls back to the Vercel
 * deployment URL (or localhost during development).
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL ?? null;

const fallbackUrl = vercelHost ? `https://${vercelHost}` : 'http://localhost:3000';

export const siteConfig = {
  /** Parent brand. The website represents the ecosystem, not a single package. */
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'MyNum',
  /** Full title used for the browser tab, Open Graph and social cards. */
  title:
    process.env.NEXT_PUBLIC_SITE_TITLE ??
    'MyNum — Developer Tools for Data Analysis and Visualization',
  /** Short statement used next to the wordmark. */
  tagline: 'Developer Tools for Data Analysis and Visualization',
  /** One-sentence description used for the homepage and social cards. */
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ??
    'MyNum brings together Numiq and Numviz, developer-focused JavaScript and TypeScript tools for data analysis and visualization.',
  /** Longer supporting copy for the homepage hero. */
  intro:
    'Meet MyNum — an ecosystem of developer-focused tools that make data analysis and visualization simpler, more intuitive, and more accessible.',
  /** Canonical origin. Configurable; defaults to the current Vercel deployment. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl).replace(/\/$/, ''),
  /** Author attribution shown in the footer. */
  author: 'munachi-me',
  authorUrl: 'https://github.com/munachi-me',
  /** Repository that hosts this website. */
  repo: 'https://github.com/munachi-me/mynum',
  /** Locale used by Open Graph metadata. */
  locale: 'en_US',
} as const;

export type SiteConfig = typeof siteConfig;
