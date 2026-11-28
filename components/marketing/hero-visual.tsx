import { cn } from '@/lib/cn';

/**
 * Hero composition: a dataset fragment (Numiq) flowing into a rendered chart
 * (Numviz). It is a static, illustrative graphic built from HTML, CSS and
 * inline SVG — no stock imagery, no screenshot of a real product UI.
 */
export function HeroVisual({ className }: { className?: string }) {
  const rows = [
    { region: 'North', revenue: '48,200', share: 0.62 },
    { region: 'West', revenue: '41,850', share: 0.54 },
    { region: 'East', revenue: '36,400', share: 0.47 },
  ];

  const bars = [
    { label: 'Jan', value: 0.42 },
    { label: 'Feb', value: 0.58 },
    { label: 'Mar', value: 0.51 },
    { label: 'Apr', value: 0.72 },
    { label: 'May', value: 0.66 },
    { label: 'Jun', value: 0.9 },
  ];

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B10]',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-[#16A34A]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-16 size-64 rounded-full bg-[#FF7900]/12 blur-3xl"
      />

      <div className="relative flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#FF7900]/70" />
          <span aria-hidden="true" className="size-2 rounded-full bg-[#16A34A]/70" />
          <span aria-hidden="true" className="size-2 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[0.625rem] tracking-[0.12em] text-[#6A6A77] uppercase">
          analysis → visualization
        </span>
      </div>

      <div className="relative grid gap-3 p-4 sm:grid-cols-2 sm:gap-4">
        {/* Numiq: normalized dataset */}
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.08em] text-[#9A9AA6] uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#FF7900]" />
              numiq · dataset
            </span>
            <span className="font-mono text-[0.5625rem] text-[#6A6A77]">3 × 2</span>
          </div>

          <table className="mt-2.5 w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="text-[0.5625rem] tracking-[0.06em] text-[#6A6A77] uppercase">
                <th scope="col" className="pb-1.5 font-medium">
                  region
                </th>
                <th scope="col" className="pb-1.5 text-right font-medium">
                  revenue
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.region} className="border-t border-white/[0.05]">
                  <td className="py-1.5 font-mono text-[0.6875rem] text-[#C8C8D1]">{row.region}</td>
                  <td className="py-1.5 text-right font-mono text-[0.6875rem] text-[#FFA25C]">
                    {row.revenue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-2.5 flex items-center justify-between border-t border-white/[0.05] pt-2">
            <span className="font-mono text-[0.5625rem] text-[#6A6A77]">
              groupBy(&apos;region&apos;)
            </span>
            <span className="flex items-center gap-1 font-mono text-[0.5625rem] text-[#4ADE80]">
              immutable
              <span aria-hidden="true">✓</span>
            </span>
          </div>
        </div>

        {/* Numviz: rendered chart */}
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.08em] text-[#9A9AA6] uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#16A34A]" />
              numviz · chart
            </span>
            <span className="flex items-center gap-1.5 text-[0.5625rem] text-[#6A6A77]">
              <span aria-hidden="true" className="h-1 w-3 rounded-full bg-[#16A34A]" />
              bar
            </span>
          </div>

          <div className="mt-3 flex h-[86px] items-end justify-between gap-1.5">
            {bars.map((bar, index) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5">
                <div
                  className="w-full rounded-t-[2px] bg-gradient-to-t from-[#16A34A]/35 to-[#16A34A]"
                  style={{ height: `${Math.round(bar.value * 66)}px` }}
                  aria-hidden="true"
                />
                <span className="font-mono text-[0.5rem] text-[#6A6A77]">{bar.label}</span>
                {index === 0 ? <span className="sr-only">Chart bars are illustrative</span> : null}
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-white/[0.05] pt-2">
            <div>
              <p className="font-mono text-[0.5rem] tracking-[0.06em] text-[#6A6A77] uppercase">
                total
              </p>
              <p className="font-mono text-[0.75rem] text-[#F5F5F0]">126,450</p>
            </div>
            <div>
              <p className="font-mono text-[0.5rem] tracking-[0.06em] text-[#6A6A77] uppercase">
                trend
              </p>
              <p className="font-mono text-[0.75rem] text-[#4ADE80]">+18.2%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex items-center gap-2 border-t border-white/[0.07] px-4 py-2">
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-gradient-to-r from-[#FF7900]/60 to-transparent"
        />
        <span className="font-mono text-[0.5625rem] text-[#6A6A77]">plain records in, DOM out</span>
      </div>
    </div>
  );
}
