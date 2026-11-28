'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { GitHubMark } from '@/components/branding/icons';
import { MyNumWordmark } from '@/components/branding/logo';
import { productList } from '@/lib/products';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/cn';

/**
 * Marketing navigation for the ecosystem site.
 *
 * Every destination is either a route that exists in this repository or a
 * verified external URL. Documentation pages use the Fumadocs docs layout
 * instead, so this header never has to invent a route.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { href: '/', label: 'Home', match: pathname === '/' },
    { href: '/#about', label: 'About', match: false },
    { href: '/numiq/docs', label: 'Docs', match: pathname.includes('/docs') },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#08080A]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-2 px-5 sm:px-8">
        <Link
          href="/"
          aria-label="MyNum home"
          className="rounded-md transition-opacity hover:opacity-85"
        >
          <MyNumWordmark />
        </Link>

        <span aria-hidden="true" className="mx-2 hidden h-6 w-px bg-white/10 sm:block" />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.match ? 'page' : undefined}
              className={cn(
                'rounded-full px-3 py-1.5 text-sm transition-colors',
                link.match
                  ? 'bg-white/[0.06] text-[#F5F5F0]'
                  : 'text-[#9A9AA6] hover:bg-white/[0.04] hover:text-[#F5F5F0]',
              )}
            >
              {link.label}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen((value) => !value)}
              aria-expanded={productsOpen}
              aria-haspopup="true"
              className={cn(
                'flex items-center gap-1 rounded-full px-3 py-1.5 text-sm transition-colors',
                productList.some((product) => pathname.startsWith(product.landing))
                  ? 'bg-white/[0.06] text-[#F5F5F0]'
                  : 'text-[#9A9AA6] hover:bg-white/[0.04] hover:text-[#F5F5F0]',
              )}
            >
              Products
              <ChevronDown
                className={cn('size-3.5 transition-transform', productsOpen && 'rotate-180')}
                aria-hidden="true"
              />
            </button>

            {productsOpen ? (
              <div className="absolute top-full left-0 w-72 pt-2">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0D0D12] p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
                  {productList.map((product) => (
                    <Link
                      key={product.id}
                      href={product.landing}
                      onClick={() => setProductsOpen(false)}
                      className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.05]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: product.accent }}
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-[#F5F5F0]">
                          {product.name}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug text-[#9A9AA6]">
                          {product.role}
                        </span>
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/#products"
                    onClick={() => setProductsOpen(false)}
                    className="mt-1 flex items-center justify-between rounded-lg border-t border-white/[0.07] px-3 pt-3 pb-2 text-xs font-medium text-[#9A9AA6] transition-colors hover:text-[#F5F5F0]"
                  >
                    Compare both packages
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={siteConfig.authorUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-2 rounded-full border border-white/12 px-3 py-1.5 text-xs font-medium text-[#C8C8D1] transition-colors hover:border-white/25 hover:text-white sm:flex"
          >
            <GitHubMark className="size-3.5" />
            GitHub
          </a>

          <Link
            href="/#products"
            className="hidden items-center gap-1.5 rounded-full bg-[#F5F5F0] px-3.5 py-1.5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-white sm:flex"
          >
            Explore products
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex size-9 items-center justify-center rounded-lg border border-white/12 text-[#C8C8D1] transition-colors hover:border-white/25 hover:text-white lg:hidden"
          >
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          'grid overflow-hidden border-white/[0.07] transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden',
          open ? 'grid-rows-[1fr] border-t opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="min-h-0">
          <nav aria-label="Mobile" className="mx-auto w-full max-w-6xl px-5 py-4 sm:px-8">
            <ul className="flex flex-col">
              {[
                { href: '/', label: 'Home' },
                { href: '/#products', label: 'Products' },
                { href: '/#about', label: 'About' },
              ].map((link) => (
                <li key={link.href} className="border-b border-white/[0.06] last:border-0">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-sm font-medium text-[#E6E6E9]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-ink-400 mt-5 text-[0.625rem] font-semibold tracking-[0.16em] uppercase">
              Products
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-2">
              {productList.map((product) => (
                <li key={product.id}>
                  <Link
                    href={product.landing}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: product.accent }}
                      />
                      <span className="text-sm font-semibold text-[#F5F5F0]">{product.name}</span>
                    </span>
                    <span className="mt-0.5 block text-[0.6875rem] text-[#9A9AA6]">
                      {product.role}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-col gap-2">
              <Link
                href="/numiq/docs"
                onClick={() => setOpen(false)}
                className="text-sm text-[#C8C8D1]"
              >
                Numiq documentation
              </Link>
              <Link
                href="/numviz/docs"
                onClick={() => setOpen(false)}
                className="text-sm text-[#C8C8D1]"
              >
                Numviz documentation
              </Link>
              <a
                href={siteConfig.authorUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm text-[#C8C8D1]"
              >
                <GitHubMark className="size-3.5" />
                GitHub
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
