import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Puzzle, Terminal } from 'lucide-react';
import { SiteHeader } from '@/components/navigation/site-header';
import { SiteFooter } from '@/components/navigation/site-footer';
import { ProductIcon, ProductLogo } from '@/components/branding/logo';
import { GitHubMark } from '@/components/branding/icons';
import { CopyButton } from '@/components/marketing/copy-button';
import { HeroVisual } from '@/components/marketing/hero-visual';
import { Eyebrow, Section, SectionHeading, buttonStyles } from '@/components/marketing/section';
import { productList, products } from '@/lib/products';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'MyNum — Developer Tools for Data Analysis and Visualization',
  },
  description: siteConfig.description,
  alternates: { canonical: '/' },
};

const workflow = [
  {
    step: '01',
    tone: 'numiq',
    title: 'Load the data',
    body: 'Numiq reads CSV, TSV and JSON from files, URLs, Blobs or in-memory rows and returns a normalized, immutable dataset with an import report.',
    code: "const sales = await loadCSV('./sales.csv');",
  },
  {
    step: '02',
    tone: 'numiq',
    title: 'Analyze and reshape',
    body: 'Filter, group, aggregate and test. Every operation returns a new dataset, so the source you started from is never mutated.',
    code: "const byRegion = sales.groupBy('region')",
  },
  {
    step: '03',
    tone: 'numviz',
    title: 'Hand the rows over',
    body: 'Numviz accepts plain arrays of records, arrays of arrays with a column list, or an object that exposes columns and rows.',
    code: 'const data = byRegion.toRows();',
  },
  {
    step: '04',
    tone: 'numviz',
    title: 'Present the result',
    body: 'Render a chart, a table, a KPI card or a full dashboard — then export it as SVG, PNG, CSV, JSON or standalone HTML.',
    code: "createChart({ type: 'bar', data, x: 'region' })",
  },
] as const;

const developerExperience = [
  {
    title: 'JavaScript and TypeScript',
    body: 'Both packages ship complete type declarations. Numiq publishes ESM and CommonJS builds; Numviz is ESM with an optional React entry.',
  },
  {
    title: 'No runtime dependencies',
    body: 'Neither package installs anything at runtime. Numviz never imports React in its core entry, and Numiq keeps filesystem access out of the browser entry point.',
  },
  {
    title: 'npm install, nothing else',
    body: 'No CLI, no config file, no build plugin. Install the package and import the exports you need.',
  },
  {
    title: 'Runs where your code runs',
    body: 'Node.js 18 or later. Numviz writes plain DOM and SVG into the element you hand it, so it also works inside an iframe or a static HTML file.',
  },
] as const;

/** Verified against `@munachi-me/numiq@2.0.2` and `@munachi-me/numviz@1.0.2`. */
const ecosystemSample = `// Numiq — analyze
import { useSampleDataset } from '@munachi-me/numiq';

const sales = await useSampleDataset();
const byRegion = sales.groupBy('region').aggregate({
  revenue: { column: 'revenue', op: 'sum' },
  orders: { op: 'count' },
});

// Numviz — visualize
import { createChart } from '@munachi-me/numviz';

const chart = createChart({
  type: 'bar',
  data: byRegion.toRows(),
  x: 'region',
  y: 'revenue',
  title: 'Revenue by region',
});

chart.render('#chart');`;

export default function HomePage() {
  return (
    <div data-product="numiq" className="min-h-screen overflow-x-clip bg-[#08080A] text-[#F5F5F0]">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_-10%,rgba(255,121,0,0.10),transparent_70%),radial-gradient(45%_40%_at_85%_10%,rgba(22,163,74,0.08),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />
          <div className="relative mx-auto w-full max-w-6xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div>
                <div className="reveal inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1 pr-3 pl-1.5">
                  <span className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2 py-0.5">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-[#FF7900]" />
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-[#16A34A]" />
                  </span>
                  <span className="text-[0.6875rem] font-medium tracking-[0.14em] text-[#C8C8D1] uppercase">
                    The developer data ecosystem
                  </span>
                </div>

                <h1 className="reveal reveal-1 mt-6 text-[2.35rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-[3.25rem] lg:text-[3.5rem]">
                  Build with data.
                  <br />
                  <span className="text-[#9A9AA6]">Understand more.</span>
                  <br />
                  Visualize everything.
                </h1>

                <p className="reveal reveal-2 mt-6 max-w-xl text-base leading-relaxed text-[#9A9AA6] sm:text-[1.0625rem]">
                  MyNum brings together developer-focused tools for data analysis and visualization.
                  Explore <span className="text-[#FFA25C]">Numiq</span> and{' '}
                  <span className="text-[#4ADE80]">Numviz</span>, two independent packages designed
                  to make working with data more intuitive and productive.
                </p>

                <div className="reveal reveal-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link href="#products" className={buttonStyles.primary}>
                    Explore products
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={siteConfig.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={buttonStyles.secondary}
                  >
                    <GitHubMark className="size-4" />
                    View on GitHub
                  </a>
                </div>

                <dl className="reveal reveal-4 mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/[0.07] pt-6">
                  {[
                    { label: 'Packages', value: '2' },
                    { label: 'Runtime deps', value: '0' },
                    { label: 'Licence', value: 'MIT' },
                  ].map((item) => (
                    <div key={item.label}>
                      <dt className="text-[0.625rem] font-medium tracking-[0.12em] text-[#6A6A77] uppercase">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-mono text-lg text-[#F5F5F0]">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="reveal reveal-2">
                <HeroVisual />
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <Section id="products">
          <SectionHeading
            eyebrow="Two packages"
            title="One ecosystem. Two focused engines."
            intro="Numiq works on the data; Numviz works on how it is understood. Each package stands on its own, and neither depends on the other."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {productList.map((product) => {
              const isNumiq = product.id === 'numiq';
              const accentText = isNumiq ? 'text-[#FFA25C]' : 'text-[#4ADE80]';
              const ring = isNumiq
                ? 'hover:border-[#FF7900]/35 hover:shadow-[0_0_0_1px_rgba(255,121,0,0.10),0_30px_80px_-40px_rgba(255,121,0,0.45)]'
                : 'hover:border-[#16A34A]/35 hover:shadow-[0_0_0_1px_rgba(22,163,74,0.10),0_30px_80px_-40px_rgba(22,163,74,0.45)]';

              return (
                <article
                  key={product.id}
                  aria-labelledby={`${product.id}-title`}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B10] transition-all duration-300 ${ring}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-40 opacity-70"
                    style={{
                      background: `radial-gradient(70% 100% at 50% 0%, ${product.accent}1F 0%, transparent 72%)`,
                    }}
                  />

                  <div className="relative flex flex-col gap-6 p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="logo-plate flex h-[104px] w-[92px] items-center justify-center rounded-xl border border-white/[0.07] p-2">
                        <ProductLogo
                          product={product.id}
                          height={84}
                          className="h-[84px] w-auto drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
                        />
                      </div>
                      <span
                        className={`rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.625rem] ${accentText}`}
                      >
                        v{product.version}
                      </span>
                    </div>

                    <div>
                      <h3
                        id={`${product.id}-title`}
                        className="text-xl font-semibold tracking-[-0.02em] text-[#F5F5F0]"
                      >
                        {product.name}
                      </h3>
                      <p
                        className={`mt-1 text-[0.6875rem] font-medium tracking-[0.14em] uppercase ${accentText}`}
                      >
                        {product.role}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#9A9AA6]">
                        {product.description}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {product.capabilities.map((capability) => (
                        <li
                          key={capability}
                          className="flex gap-2.5 text-[0.8125rem] leading-relaxed text-[#C8C8D1]"
                        >
                          <Check
                            className={`mt-0.5 size-3.5 shrink-0 ${accentText}`}
                            aria-hidden="true"
                          />
                          <span>{capability}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-black/40 py-2 pr-2 pl-3">
                      <Terminal className="size-3.5 shrink-0 text-[#6A6A77]" aria-hidden="true" />
                      <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[0.75rem] whitespace-nowrap text-[#E6E6E9]">
                        {product.install}
                      </code>
                      <CopyButton value={product.install} />
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] pt-5 text-sm">
                      <Link
                        href={product.docsBase}
                        className={`inline-flex items-center gap-1.5 font-medium ${accentText} hover:underline`}
                      >
                        Documentation
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                      <a
                        href={product.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-[#9A9AA6] transition-colors hover:text-[#F5F5F0]"
                      >
                        GitHub
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={product.npm}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-[#9A9AA6] transition-colors hover:text-[#F5F5F0]"
                      >
                        npm
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>

        {/* How they work together */}
        <Section id="together" className="bg-[#0A0A0E]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
            <div className="min-w-0 lg:sticky lg:top-24">
              <SectionHeading
                eyebrow="How they work together"
                title="From raw data to meaningful insights."
                intro="A typical workflow moves through analysis first and presentation second. This is a pattern you can follow, not a hard-wired integration: Numiq never imports Numviz, and Numviz accepts plain data from anywhere."
              />

              <div className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-[#F5F5F0]">
                  <Puzzle className="size-4 text-[#9A9AA6]" aria-hidden="true" />
                  Shared shape, not a dependency
                </p>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-[#9A9AA6]">
                  Numiq datasets expose their rows as plain records, which is one of the input
                  shapes Numviz already accepts. That is why passing data from one to the other is
                  convenient — and why either package is still useful on its own.
                </p>
              </div>
            </div>

            <ol className="relative min-w-0 space-y-3">
              <span
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[1.4375rem] w-px bg-gradient-to-b from-[#FF7900]/50 via-white/10 to-[#16A34A]/50"
              />
              {workflow.map((item) => {
                const isAnalysis = item.tone === 'numiq';
                return (
                  <li
                    key={item.step}
                    className="relative flex gap-4 rounded-xl border border-white/[0.07] bg-[#0B0B10] p-4 transition-colors hover:border-white/15 sm:p-5"
                  >
                    <span
                      className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border font-mono text-[0.6875rem]"
                      style={{
                        borderColor: isAnalysis ? 'rgba(255,121,0,0.35)' : 'rgba(22,163,74,0.35)',
                        color: isAnalysis ? '#FFA25C' : '#4ADE80',
                        backgroundColor: isAnalysis
                          ? 'rgba(255,121,0,0.10)'
                          : 'rgba(22,163,74,0.10)',
                      }}
                    >
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[0.9375rem] font-semibold text-[#F5F5F0]">
                          {item.title}
                        </h3>
                        <span
                          className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[0.5625rem] tracking-[0.08em] uppercase"
                          style={{ color: isAnalysis ? '#FFA25C' : '#4ADE80' }}
                        >
                          {isAnalysis ? 'Numiq' : 'Numviz'}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-[#9A9AA6]">
                        {item.body}
                      </p>
                      <pre className="mt-3 overflow-x-auto rounded-md border border-white/[0.06] bg-black/40 px-3 py-2 font-mono text-[0.6875rem] leading-relaxed text-[#C8C8D1]">
                        <code>{item.code}</code>
                      </pre>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Section>

        {/* Developer experience */}
        <Section id="developers">
          <SectionHeading
            eyebrow="Developer experience"
            title="Small APIs, no ceremony."
            intro="Both packages are ordinary npm dependencies: import what you need, keep the rest out of the bundle."
          />

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-14">
            <div className="grid min-w-0 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2">
              {developerExperience.map((item) => (
                <div key={item.title} className="bg-[#0B0B10] p-5">
                  <h3 className="text-sm font-semibold text-[#F5F5F0]">{item.title}</h3>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-[#8A8A96]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="min-w-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0B10]">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
                <span className="font-mono text-[0.625rem] tracking-[0.1em] text-[#6A6A77] uppercase">
                  ecosystem.ts
                </span>
                <CopyButton value={ecosystemSample} label="Copy" />
              </div>
              <pre className="overflow-x-auto px-4 py-4 font-mono text-[0.75rem] leading-[1.7] text-[#C8C8D1]">
                <code>{ecosystemSample}</code>
              </pre>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/[0.07] px-4 py-2.5 font-mono text-[0.625rem] text-[#6A6A77]">
                <span>npm i @munachi-me/numiq</span>
                <span aria-hidden="true" className="text-[#3A3A45]">
                  ·
                </span>
                <span>npm i @munachi-me/numviz</span>
              </div>
            </div>
          </div>
        </Section>

        {/* About / philosophy */}
        <Section id="about" className="bg-[#0A0A0E]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>About MyNum</Eyebrow>
              <h2 className="mt-3 text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.025em] text-balance text-[#F5F5F0] sm:text-[2.125rem]">
                Tools that make working with data easier.
              </h2>
              <div className="mt-5 space-y-4 text-[0.9375rem] leading-relaxed text-[#9A9AA6]">
                <p>
                  Most data work is not glamorous. It is a spreadsheet export, a few columns that
                  need cleaning, a question about a trend, and a chart for someone who needs the
                  answer more than the method.
                </p>
                <p>
                  MyNum exists so that those steps do not require a notebook, a language switch or a
                  charting service. Numiq handles the analysis in the language you already write;
                  Numviz renders the result without asking you to adopt a framework.
                </p>
                <p>
                  The two packages are deliberately separate. If you only need to analyze data,
                  install one. If you only need to visualize it, install the other.
                </p>
              </div>
            </div>

            <div className="min-w-0 space-y-3">
              {[
                {
                  title: 'One job per package',
                  body: 'Analysis is not bolted onto a chart library, and visualization is not buried in an analysis engine. Each package stays accountable for one thing.',
                },
                {
                  title: 'Plain data in the middle',
                  body: 'Records, columns and rows. Nothing proprietary has to travel between the tools, so you can leave at any point and keep your data.',
                },
                {
                  title: 'Explicit over clever',
                  body: 'Results that do not apply are null with a reason, imports carry warnings, and pipelines record what each step did. The API does not guess.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.07] bg-[#0B0B10] p-5 transition-colors hover:border-white/15"
                >
                  <h3 className="text-sm font-semibold text-[#F5F5F0]">{item.title}</h3>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-[#8A8A96]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Final CTA */}
        <section className="relative overflow-hidden border-t border-white/[0.07]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_120%,rgba(255,121,0,0.12),transparent_70%)]"
          />
          <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <div className="flex items-center justify-center gap-3">
                {productList.map((product, index) => (
                  <span key={product.id} className="flex items-center gap-3">
                    {index === 1 ? (
                      <span aria-hidden="true" className="h-6 w-px bg-white/15" />
                    ) : null}
                    <ProductIcon product={product.id} className="size-7" size={28} />
                  </span>
                ))}
              </div>

              <h2 className="mt-6 text-[1.85rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-[#F5F5F0] sm:text-[2.5rem]">
                Ready to build something with data?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-[#9A9AA6] sm:text-base">
                Explore the MyNum ecosystem and discover the tools that fit your workflow.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href={products.numiq.landing} className={buttonStyles.primary}>
                  Get started with Numiq
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link href={products.numviz.landing} className={buttonStyles.secondary}>
                  Get started with Numviz
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <p className="mt-5 text-xs text-[#6A6A77]">
                Or browse the{' '}
                <Link
                  href="/numiq/docs"
                  className="text-[#9A9AA6] underline-offset-2 hover:text-white hover:underline"
                >
                  Numiq docs
                </Link>{' '}
                and the{' '}
                <Link
                  href="/numviz/docs"
                  className="text-[#9A9AA6] underline-offset-2 hover:text-white hover:underline"
                >
                  Numviz docs
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
