import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProductLogo } from '@/components/branding/logo';
import { CopyButton } from '@/components/marketing/copy-button';
import { Eyebrow, buttonStyles } from '@/components/marketing/section';
import { products, type ProductId } from '@/lib/products';

/**
 * Product landing sections.
 *
 * Shared by `/numiq` and `/numviz`. Every surface is dark so the supplied PNG
 * lockups (off-white wordmarks) render at their native colour.
 */
export function LandingHero({
  product,
  eyebrow,
  headline,
  description,
  docsLabel = 'Read the documentation',
}: {
  product: ProductId;
  eyebrow: string;
  headline: string;
  description: string;
  docsLabel?: string;
}) {
  const config = products[product];

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(55% 45% at 20% 0%, ${config.accent}1A 0%, transparent 70%)`,
        }}
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0">
            <div>
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: config.accent }}
                />
                <Eyebrow tone={product}>{eyebrow}</Eyebrow>
              </div>

              <h1 className="mt-4 max-w-2xl text-[2rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-[#F5F5F0] sm:text-[2.75rem]">
                {headline}
              </h1>
              <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-[#9A9AA6] sm:text-base">
                {description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href={config.docsBase} className={buttonStyles.primary}>
                  {docsLabel}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={config.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={buttonStyles.secondary}
                >
                  GitHub
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <a
                  href={config.npm}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={buttonStyles.secondary}
                >
                  npm
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-black/40 py-2 pr-2 pl-3 sm:max-w-sm">
                <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[0.75rem] whitespace-nowrap text-[#E6E6E9]">
                  {config.install}
                </code>
                <CopyButton value={config.install} />
              </div>
              <p className="mt-3 font-mono text-[0.6875rem] text-[#6A6A77]">
                Version documented here: {config.version}
              </p>
            </div>

            <div className="logo-plate flex items-center justify-center rounded-2xl border border-white/[0.08] px-8 py-10">
              <ProductLogo
                product={product}
                height={188}
                className="h-[188px] w-auto max-w-full drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CodeSection({
  id,
  title,
  intro,
  code,
  footnote,
  children,
}: {
  id: string;
  title: string;
  intro: string;
  code: string;
  footnote?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-white/[0.07]">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="min-w-0">
          <h2
            id={id}
            className="text-xl font-semibold tracking-[-0.02em] text-[#F5F5F0] sm:text-2xl"
          >
            {title}
          </h2>
          <p className="mt-3 max-w-md text-[0.875rem] leading-relaxed text-[#9A9AA6]">{intro}</p>
          {children}
          {footnote ? (
            <p className="mt-4 text-[0.8125rem] leading-relaxed text-[#6A6A77]">{footnote}</p>
          ) : null}
        </div>

        <div className="min-w-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0B10]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
            <span className="font-mono text-[0.625rem] tracking-[0.1em] text-[#6A6A77] uppercase">
              example.ts
            </span>
            <CopyButton value={code} label="Copy" />
          </div>
          <pre className="overflow-x-auto px-4 py-4 font-mono text-[0.75rem] leading-[1.75] text-[#C8C8D1]">
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

export function FeatureSection({
  id,
  title,
  intro,
  features,
  tone = 'neutral',
}: {
  id: string;
  title: string;
  intro?: string;
  features: readonly { title: string; body: string }[];
  tone?: 'neutral' | 'numiq' | 'numviz';
}) {
  return (
    <section aria-labelledby={id} className="border-t border-white/[0.07] bg-[#0A0A0E]">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <Eyebrow tone={tone}>Capabilities</Eyebrow>
        <h2
          id={id}
          className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F0] sm:text-2xl"
        >
          {title}
        </h2>
        {intro ? (
          <p className="mt-3 max-w-2xl text-[0.875rem] leading-relaxed text-[#9A9AA6]">{intro}</p>
        ) : null}

        <dl className="mt-9 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="bg-[#0B0B10] p-5">
              <dt className="text-[0.875rem] font-semibold text-[#F5F5F0]">{feature.title}</dt>
              <dd className="mt-1.5 text-[0.8125rem] leading-relaxed text-[#8A8A96]">
                {feature.body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function DocLinkList({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string; description?: string }[];
}) {
  return (
    <section aria-labelledby={`${title}-heading`} className="border-t border-white/[0.07]">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <h2
          id={`${title}-heading`}
          className="text-xl font-semibold tracking-[-0.02em] text-[#F5F5F0] sm:text-2xl"
        >
          {title}
        </h2>
        <ul className="mt-6 divide-y divide-white/[0.07] rounded-xl border border-white/[0.08]">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group flex flex-col gap-1 px-5 py-4 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="flex items-center gap-2 text-[0.875rem] font-medium text-[#F5F5F0]">
                  {link.label}
                  <ArrowRight
                    className="size-3.5 -translate-x-1 text-[#6A6A77] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </span>
                {link.description ? (
                  <span className="text-[0.8125rem] text-[#9A9AA6] sm:text-right">
                    {link.description}
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
