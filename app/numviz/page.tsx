import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/navigation/site-header';
import { SiteFooter } from '@/components/navigation/site-footer';
import {
  CodeSection,
  DocLinkList,
  FeatureSection,
  LandingHero,
} from '@/components/marketing/landing';
import { products } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Numviz — JavaScript and TypeScript data visualization engine',
  description:
    'Numviz is a framework-independent JavaScript and TypeScript visualization library: charts, tables, KPI metrics, dashboards, reports and standalone HTML export.',
  alternates: { canonical: '/numviz' },
  openGraph: {
    title: 'Numviz — JavaScript and TypeScript data visualization engine',
    description:
      'Render charts, data tables, KPI metrics and dashboards from plain JavaScript data.',
    url: '/numviz',
  },
};

const features = [
  {
    title: 'Eleven chart types',
    body: 'Bar, grouped bar, stacked bar, horizontal bar, line, area, scatter, histogram, radar, pie and doughnut, all drawn as SVG.',
  },
  {
    title: 'Accessible tables',
    body: 'Columns, formatting, sorting, search, pagination, selection, row numbers and empty, loading and error states.',
  },
  {
    title: 'KPI metrics',
    body: 'Compute an aggregation, compare it with a baseline, and render the value with direction, trend and semantic state.',
  },
  {
    title: 'Dashboards',
    body: 'A responsive grid of charts, tables, metrics and content, with filters, cross-filtering and serializable state.',
  },
  {
    title: 'Reports',
    body: 'Dashboard presets for executive, analytical, KPI, table and chart layouts, with print styles and metadata.',
  },
  {
    title: 'Export',
    body: 'Chart SVG and PNG, table CSV, JSON and HTML, and a standalone HTML dashboard written by a Node.js build script.',
  },
  {
    title: 'Themes',
    body: 'Light, dark and system modes with token overrides per chart, table, metric or dashboard, and no colour leaks between components.',
  },
  {
    title: 'Framework independence',
    body: 'The core package has no runtime dependencies and never imports React. Charts, tables and metrics mount on a selector or an element.',
  },
  {
    title: 'Optional React',
    body: 'Chart, DataTable, Metric, Dashboard and DashboardWidget ship from a separate subpath with client-safe rendering.',
  },
];

const docsLinks = [
  {
    label: 'Introduction',
    href: '/numviz/docs',
    description: 'What Numviz is and how the pieces fit',
  },
  {
    label: 'Getting started',
    href: '/numviz/docs/getting-started',
    description: 'Install and render a first chart',
  },
  {
    label: 'Charts',
    href: '/numviz/docs/charts',
    description: 'Every chart type, option and default',
  },
  {
    label: 'Tables and metrics',
    href: '/numviz/docs/tables',
    description: 'Columns, formatting, states and KPI cards',
  },
  {
    label: 'Dashboards and export',
    href: '/numviz/docs/dashboards',
    description: 'Layouts, filters and standalone output',
  },
  {
    label: 'API reference',
    href: '/numviz/docs/api',
    description: 'Every public export, type and error code',
  },
];

export default function NumvizLandingPage() {
  return (
    <div data-product="numviz" className="min-h-screen overflow-x-clip bg-[#08080A] text-[#F5F5F0]">
      <SiteHeader />

      <main className="flex-1">
        <LandingHero
          product="numviz"
          eyebrow={products.numviz.role}
          headline="Visualize and present data."
          description="Numviz turns plain JavaScript data into charts, tables, KPI cards and dashboards. It works in any framework, needs no build-time integration, and can export a finished dashboard as a static site."
          docsLabel="Read the Numviz docs"
        />

        <CodeSection
          id="numviz-example"
          title="A first chart"
          intro="Give Numviz rows and the fields to read. It renders into any container and updates in place when the data changes."
          code={products.numviz.sample}
          footnote={
            <>
              Every named import above exists in the published{' '}
              <code className="font-mono text-[0.75rem] text-[#C8C8D1]">@munachi-me/numviz</code>{' '}
              package. See the{' '}
              <Link href="/numviz/docs/charts" className="text-[#4ADE80] hover:underline">
                chart guide
              </Link>{' '}
              for every type and option.
            </>
          }
        />

        <FeatureSection
          id="numviz-features"
          title="What Numviz does"
          intro="Capabilities in the published 1.0.2 release. Anything not listed here is not part of the package."
          tone="numviz"
          features={features}
        />

        <section
          aria-labelledby="numviz-independence"
          className="border-t border-white/[0.07] bg-[#0A0A0E]"
        >
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
            <h2
              id="numviz-independence"
              className="text-xl font-semibold tracking-[-0.02em] text-[#F5F5F0] sm:text-2xl"
            >
              Independent by design
            </h2>
            <p className="mt-3 max-w-2xl text-[0.875rem] leading-relaxed text-[#9A9AA6]">
              Numviz does not require Numiq. It accepts plain arrays of records, arrays of arrays
              with a column list, and any object that exposes `columns`, `rows` or `data`. React is
              optional too: the core entry never imports it.
            </p>
            <p className="mt-3 max-w-2xl text-[0.875rem] leading-relaxed text-[#9A9AA6]">
              When you already analyze data with Numiq, pass the resulting dataset straight to a
              chart or table. That combination is convenient, not mandatory.
            </p>
          </div>
        </section>

        <DocLinkList title="Numviz documentation" links={docsLinks} />
      </main>

      <SiteFooter />
    </div>
  );
}
