/**
 * Dynamic On-Page SEO metadata manager for Royal Steel SPA routes.
 * Updates document title, meta description, canonical <link>, and BreadcrumbList JSON-LD
 * without fabricating unverified business claims, ratings, or prices.
 */

function upsertMetaDescription(content) {
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'description');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

function upsertMetaKeywords(content) {
  if (!content) return;
  let meta = document.querySelector('meta[name="keywords"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'keywords');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

function upsertCanonicalLink(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertBreadcrumbJsonLd(items) {
  const id = 'rs-breadcrumb-jsonld';
  let script = document.getElementById(id);

  if (!items || items.length === 0) {
    script?.remove();
    return;
  }

  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };

  script.textContent = JSON.stringify(schema);
}

export function applySeoMetadata({ title, description, keywords, canonicalPath, breadcrumbs }) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const origin = window.location.origin;
  const canonicalUrl = `${origin}${canonicalPath || '/'}`;

  document.title = title;
  upsertMetaDescription(description);
  if (keywords) {
    upsertMetaKeywords(keywords);
  }
  upsertCanonicalLink(canonicalUrl);
  upsertBreadcrumbJsonLd(
    breadcrumbs?.map((b) => ({
      name: b.name,
      url: `${origin}${b.path}`,
    }))
  );
}
