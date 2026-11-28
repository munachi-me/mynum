import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { MyNumMark } from '@/components/branding/logo';
import { GitHubMark } from '@/components/branding/icons';
import { products } from '@/lib/products';
import { siteConfig } from '@/lib/site';

const columns = [
  {
    title: 'Products',
    links: [
      { label: 'Numiq', href: '/numiq', internal: true },
      { label: 'Numviz', href: '/numviz', internal: true },
      { label: 'Compare both', href: '/#products', internal: true },
    ],
  },
  {
    title: 'Documentation',
    links: [
      { label: 'Numiq docs', href: '/numiq/docs', internal: true },
      { label: 'Numiq API', href: '/numiq/docs/api', internal: true },
      { label: 'Numviz docs', href: '/numviz/docs', internal: true },
      { label: 'Numviz API', href: '/numviz/docs/api', internal: true },
    ],
  },
  {
    title: 'Packages',
    links: [
      { label: 'Numiq on npm', href: products.numiq.npm },
      { label: 'Numviz on npm', href: products.numviz.npm },
      { label: 'Numiq on GitHub', href: products.numiq.github },
      { label: 'Numviz on GitHub', href: products.numviz.github },
    ],
  },
  {
    title: 'This site',
    links: [
      { label: 'Ecosystem overview', href: '/', internal: true },
      { label: 'About MyNum', href: '/#about', internal: true },
      { label: 'Source repository', href: siteConfig.repo },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#08080A]">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_2.6fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="MyNum home">
              <MyNumMark className="size-8" />
              <span className="font-heading text-lg font-semibold tracking-[-0.02em] text-[#F5F5F0]">
                MyNum
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8A8A96]">
              An ecosystem of developer-focused tools for data analysis and visualization. Numiq and
              Numviz are independent packages that share a data shape, not a dependency.
            </p>
            <a
              href={siteConfig.repo}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/12 px-3 py-1.5 text-xs font-medium text-[#C8C8D1] transition-colors hover:border-white/25 hover:text-white"
            >
              <GitHubMark className="size-3.5" />
              munachi-me
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[0.625rem] font-semibold tracking-[0.16em] text-[#6A6A77] uppercase">
                  {column.title}
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {'internal' in link && link.internal ? (
                        <Link
                          href={link.href}
                          className="text-sm text-[#9A9AA6] transition-colors hover:text-[#F5F5F0]"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="text-sm text-[#9A9AA6] transition-colors hover:text-[#F5F5F0]"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-[#6A6A77] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} MyNum. Numiq and Numviz are MIT-licensed packages
            maintained by{' '}
            <a
              href={siteConfig.authorUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="text-[#9A9AA6] hover:text-[#F5F5F0]"
            >
              {siteConfig.author}
            </a>
            .
          </p>
          <p>Built with Next.js and Fumadocs.</p>
        </div>
      </div>
    </footer>
  );
}
