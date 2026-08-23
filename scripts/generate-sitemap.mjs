// Generates public/sitemap.xml from live categories/products so it always
// reflects what's actually in the catalog. Run manually (`npm run generate-sitemap`)
// against a running backend before deploying — not wired into `build` automatically
// since CI/build environments won't always have the API reachable.
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const SITE_URL = process.env.SITEMAP_SITE_URL || 'https://craftzone.com';
const API_BASE_URL = process.env.SITEMAP_API_BASE_URL || 'http://localhost:5000';

const urlEntry = (path, { changefreq = 'weekly', priority = '0.5' } = {}) =>
  `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;

async function fetchAllProducts() {
  const products = [];
  let page = 1;
  const limit = 100;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const res = await fetch(`${API_BASE_URL}/api/products?page=${page}&limit=${limit}`);
    if (!res.ok) throw new Error(`Failed to fetch products (page ${page}): ${res.status}`);
    const data = await res.json();
    products.push(...data.products);
    if (page >= data.pagination.totalPages) break;
    page += 1;
  }
  return products;
}

async function fetchCategories() {
  const res = await fetch(`${API_BASE_URL}/api/categories`);
  if (!res.ok) throw new Error(`Failed to fetch categories: ${res.status}`);
  return res.json();
}

async function main() {
  const entries = [
    urlEntry('/', { changefreq: 'daily', priority: '1.0' }),
    urlEntry('/shop', { changefreq: 'daily', priority: '0.9' }),
    urlEntry('/about', { changefreq: 'monthly', priority: '0.3' }),
    urlEntry('/contact', { changefreq: 'monthly', priority: '0.3' }),
  ];

  try {
    const categories = await fetchCategories();
    for (const category of categories) {
      const key = category.slug || category.id;
      entries.push(urlEntry(`/shop?category=${encodeURIComponent(key)}`, { changefreq: 'weekly', priority: '0.7' }));
      for (const sub of category.subCategories || []) {
        const subKey = sub.slug || sub.id;
        entries.push(
          urlEntry(`/shop?category=${encodeURIComponent(key)}&subcategory=${encodeURIComponent(subKey)}`, {
            changefreq: 'weekly',
            priority: '0.6',
          })
        );
      }
    }

    const products = await fetchAllProducts();
    for (const product of products) {
      entries.push(urlEntry(`/product/${product.slug}`, { changefreq: 'weekly', priority: '0.8' }));
    }

    console.log(`Sitemap: ${categories.length} categories, ${products.length} products.`);
  } catch (err) {
    console.warn(`Warning: could not reach backend at ${API_BASE_URL} (${err.message}). Writing a static-only sitemap.`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
  const outPath = join(__dirname, '../public/sitemap.xml');
  writeFileSync(outPath, xml, 'utf-8');
  console.log(`Wrote ${outPath} (${entries.length} URLs)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
