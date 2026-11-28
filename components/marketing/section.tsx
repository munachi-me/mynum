import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Small uppercase label used above headings. */
export function Eyebrow({
  children,
  className,
  tone = 'neutral',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'neutral' | 'numiq' | 'numviz';
}) {
  const toneColor =
    tone === 'numiq' ? 'text-[#FFA25C]' : tone === 'numviz' ? 'text-[#4ADE80]' : 'text-ink-400';

  return (
    <p
      className={cn(
        'text-[0.6875rem] font-semibold tracking-[0.18em] uppercase',
        toneColor,
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Section shell with consistent vertical rhythm. */
export function Section({
  id,
  children,
  className,
  bordered = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn('relative scroll-mt-20', bordered && 'border-t border-white/[0.07]', className)}
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        {children}
      </div>
    </section>
  );
}

/** Heading block used by every section. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'neutral',
  align = 'left',
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'neutral' | 'numiq' | 'numviz';
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-3 text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.025em] text-balance text-[#F5F5F0] sm:text-[2.125rem]">
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-[#9A9AA6] sm:text-base">{intro}</p>
      ) : null}
    </div>
  );
}

/** Consistent pill/button styling for marketing surfaces. */
export const buttonStyles = {
  primary:
    'group inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F5F0] px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:bg-white hover:shadow-[0_0_0_1px_rgba(255,255,255,0.6),0_8px_30px_-12px_rgba(255,255,255,0.5)] active:scale-[0.99]',
  secondary:
    'group inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#E6E6E9] transition-all duration-200 hover:border-white/25 hover:bg-white/[0.06] hover:text-white active:scale-[0.99]',
  accent:
    'group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity duration-200 hover:opacity-90 active:scale-[0.99]',
} as const;
