import Image from 'next/image';
import { products, type ProductId } from '@/lib/products';
import { cn } from '@/lib/cn';

/**
 * Brand marks.
 *
 * The product logos are the supplied PNG artwork in `public/logos`:
 *
 *   numiq-logo-flat.png   full lockup (mark + wordmark + "DATA ANALYSIS")
 *   numiq-icon-flat.png   symbol only
 *   numviz-logo-flat.png  full lockup (mark + wordmark + "DATA VISUALIZATION")
 *   numviz-icon-flat.png  symbol only
 *
 * Always render these files. Never redraw, recolour or replace them with an
 * icon font, an SVG approximation or CSS geometry.
 *
 * The wordmark in each PNG is off-white, so the lockups are placed on dark or
 * neutral-dark surfaces (see `.theme-ink` in `app/global.css`).
 */

interface IconProps {
  product: ProductId;
  className?: string;
  /** Rendered pixel size of the source file; scaled down by CSS. */
  size?: number;
}

/** Symbol-only mark. Use in compact placements: navigation, lists, footers. */
export function ProductIcon({ product, className, size = 28 }: IconProps) {
  return (
    <Image
      src={products[product].icon}
      alt=""
      width={size}
      height={size}
      className={cn('shrink-0 object-contain', className)}
      aria-hidden="true"
      priority={false}
    />
  );
}

/** Full lockup artwork. Use wherever the product is introduced. */
export function ProductLogo({
  product,
  className,
  height = 132,
}: {
  product: ProductId;
  className?: string;
  height?: number;
}) {
  const config = products[product];
  const aspect = config.logoAspect;
  const width = Math.round(height * aspect);

  return (
    <Image
      src={config.logo}
      alt={`${config.name} logo`}
      width={width}
      height={height}
      className={cn('h-auto w-auto max-w-full object-contain', className)}
      style={{ height, width: 'auto' }}
      priority={false}
    />
  );
}

interface LockupProps {
  product: ProductId;
  className?: string;
  iconClassName?: string;
  /** Show the product role under the name. */
  withRole?: boolean;
}

/** Icon + name, for documentation headers and navigation rows. */
export function ProductLockup({ product, className, iconClassName, withRole }: LockupProps) {
  const config = products[product];

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <ProductIcon product={product} className={cn('size-5', iconClassName)} size={22} />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-fd-foreground text-[1.0625rem] font-semibold tracking-tight">
          {config.name}
        </span>
        {withRole ? (
          <span className="text-fd-muted-foreground mt-1 text-[0.6875rem] tracking-[0.08em] uppercase">
            {config.role}
          </span>
        ) : null}
      </span>
    </span>
  );
}

/**
 * Parent brand mark for MyNum.
 *
 * There is no supplied MyNum logo file, and the product marks must not stand in
 * for the ecosystem, so the parent identity is a two-tone monogram built from
 * the two product accents: orange for the analysis half, green for the
 * visualization half. It is intentionally neutral, not a product logo.
 */
export function MyNumMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      role="img"
      aria-label="MyNum"
      focusable="false"
      className={cn('size-7 shrink-0', className)}
    >
      <rect width="32" height="32" rx="8" fill="#0A0A0A" />
      <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" fill="none" stroke="#2A2A32" />
      <g strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M8.4 23.2V10.4L16 19" stroke="#FF7900" />
        <path d="M16 19l7.6-8.6V23.2" stroke="#16A34A" />
      </g>
    </svg>
  );
}

/** Horizontal parent wordmark used in the site header and footer. */
export function MyNumWordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <MyNumMark className="size-7" />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[1.0625rem] font-semibold tracking-[-0.02em] text-[#F5F5F0]">
          MyNum
        </span>
        <span className="mt-1 text-[0.5625rem] font-medium tracking-[0.16em] text-[#737373] uppercase">
          Data tools
        </span>
      </span>
    </span>
  );
}
