import { Helmet } from "react-helmet-async";

// Canonical production origin. Kept in sync with the default used by
// scripts/generate-sitemap.mjs (SITEMAP_SITE_URL) so canonical/OG URLs and
// sitemap URLs always agree.
export const SITE_URL = "https://craftzone.com";
export const SITE_NAME = "Craftzone";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

interface SeoProps {
  title: string;
  description?: string;
  /** Site-relative path (e.g. "/shop" or "/product/resin-keychain") used to build the canonical + og:url. */
  path?: string;
  ogType?: "website" | "product" | "article";
  ogImage?: string;
  /** Set true on transactional/private pages that are excluded from indexing. */
  noindex?: boolean;
  /** One or more JSON-LD objects to embed as <script type="application/ld+json"> tags. */
  jsonLd?: object | object[];
}

/**
 * Per-page <head> tags for a client-rendered SPA. Renders through react-helmet-async
 * so document.title/meta update on client-side route changes, not just hard reloads.
 */
export function Seo({ title, description, path, ogType = "website", ogImage, noindex, jsonLd }: SeoProps) {
  const url = path ? `${SITE_URL}${path}` : undefined;
  const jsonLdList = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      {url && <link rel="canonical" href={url} />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image" content={ogImage || DEFAULT_OG_IMAGE} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}

      {jsonLdList.map((obj, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(obj)}
        </script>
      ))}
    </Helmet>
  );
}
