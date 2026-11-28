import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/navigation/site-header';
import { SiteFooter } from '@/components/navigation/site-footer';
import { products } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you requested does not exist on this documentation site.',
};

const destinations = [
  { label: 'Numiq documentation', href: products.numiq.docsBase },
  { label: 'Numviz documentation', href: products.numviz.docsBase },
  { label: 'Ecosystem overview', href: '/' },
];

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-20 sm:px-6">
        <p className="text-fd-muted-foreground font-mono text-xs tracking-[0.1em] uppercase">404</p>
        <h1 className="font-heading mt-4 max-w-2xl text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl">
          This page does not exist.
        </h1>
        <p className="text-fd-muted-foreground mt-4 max-w-xl text-base leading-relaxed">
          The address may be mistyped, or the page may have moved. Both package references are still
          available:
        </p>
        <ul className="border-fd-border mt-8 max-w-xl border-t">
          {destinations.map((item) => (
            <li key={item.href} className="border-fd-border border-b">
              <Link
                href={item.href}
                className="text-fd-foreground group flex items-center justify-between gap-4 py-3 text-sm"
              >
                {item.label}
                <ArrowRight
                  className="text-fd-muted-foreground size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
