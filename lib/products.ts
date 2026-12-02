export type ProductId = 'numiq' | 'numviz';

export interface ProductConfig {
  id: ProductId;
  /** Product brand name. Never rename these: they are the npm package names. */
  name: string;
  /** Short role statement used in navigation and cards. */
  role: string;
  /** One-sentence description. */
  description: string;
  /** Positioning line used on the homepage product cards. */
  positioning: string;
  /** npm package name, exactly as published. */
  packageName: string;
  /** Version documented by this site. Keep in sync with the published package. */
  version: string;
  /** Install command shown in documentation. */
  install: string;
  /** Primary accent colour for this product. */
  accent: string;
  /** Accessible foreground colour for text placed on the accent. */
  accentForeground: string;
  /** Documentation route prefix. */
  docsBase: string;
  /** Landing page route. */
  landing: string;
  github: string;
  npm: string;
  /** Path to the full lockup PNG (mark + wordmark). */
  logo: string;
  /** Aspect ratio (width / height) of the lockup PNG. */
  logoAspect: number;
  /** Path to the symbol-only PNG, used for compact placements. */
  icon: string;
  /** Capabilities verified against the published package. */
  capabilities: readonly string[];
  /** Short, accurate code sample taken from the documented API. */
  sample: string;
}

export const products: Record<ProductId, ProductConfig> = {
  numiq: {
    id: 'numiq',
    name: 'Numiq',
    role: 'Data analysis engine',
    description:
      'Load, normalize, prepare, query and analyze structured data with an immutable dataset API.',
    positioning: 'Analyze, transform, and explore datasets with a developer-friendly engine.',
    packageName: '@munachi-me/numiq',
    version: '2.0.2',
    install: 'npm install @munachi-me/numiq',
    accent: '#FF7900',
    accentForeground: '#0A0A0A',
    docsBase: '/numiq/docs',
    landing: '/numiq',
    github: 'https://github.com/munachi-me/numiq',
    npm: 'https://www.npmjs.com/package/@munachi-me/numiq',
    logo: '/logos/numiq-logo-flat.png',
    logoAspect: 359 / 399,
    icon: '/logos/numiq-icon-flat.png',
    capabilities: [
      'CSV, TSV and JSON from files, URLs, Blobs and strings',
      'Immutable datasets with filtering, sorting and casting',
      'Query builder, grouping and aggregation',
      'Descriptions, correlations, outliers and hypothesis tests',
      'Joins, pivots, window functions and calendar resampling',
      'Schema validation and pipelines with per-step reports',
    ],
    sample: `import { useSampleDataset } from '@munachi-me/numiq';

const sales = await useSampleDataset();

const byRegion = sales.groupBy('region').aggregate({
  revenue: { column: 'revenue', op: 'sum' },
  orders: { op: 'count' },
});

console.log(byRegion.table());`,
  },
  numviz: {
    id: 'numviz',
    name: 'Numviz',
    role: 'Data visualization engine',
    description:
      'Render charts, data tables, KPI metrics and dashboards from plain JavaScript data.',
    positioning: 'Turn data into meaningful charts, metrics, tables and dashboards.',
    packageName: '@munachi-me/numviz',
    version: '1.0.2',
    install: 'npm install @munachi-me/numviz',
    accent: '#16A34A',
    accentForeground: '#FFFFFF',
    docsBase: '/numviz/docs',
    landing: '/numviz',
    github: 'https://github.com/munachi-me/numviz',
    npm: 'https://www.npmjs.com/package/@munachi-me/numviz',
    logo: '/logos/numviz-logo-flat.png',
    logoAspect: 410 / 400,
    icon: '/logos/numviz-icon-flat.png',
    capabilities: [
      'Eleven SVG chart types with axes, legends and tooltips',
      'Accessible tables with sorting, search and pagination',
      'KPI cards with comparisons, trends and semantic states',
      'Responsive dashboards with filters and cross-filtering',
      'SVG, PNG, CSV, JSON and HTML export',
      'Standalone HTML dashboard export from Node.js',
    ],
    sample: `import { createChart } from '@munachi-me/numviz';

const chart = createChart({
  type: 'bar',
  data: [
    { month: 'Jan', revenue: 32000 },
    { month: 'Feb', revenue: 41000 },
    { month: 'Mar', revenue: 38500 },
  ],
  x: 'month',
  y: 'revenue',
  title: 'Monthly revenue',
});

chart.render('#chart');`,
  },
};

export const productList = [products.numiq, products.numviz];

export function getProduct(id: ProductId): ProductConfig {
  return products[id];
}

/** Resolve the product that owns a documentation URL. */
export function productFromUrl(url: string): ProductConfig | null {
  if (url.startsWith('/numiq')) return products.numiq;
  if (url.startsWith('/numviz')) return products.numviz;
  return null;
}
