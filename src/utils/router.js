import {
  extractGradeSlug,
  extractMaterialSlug,
  extractTypeSlug,
  getCertificateUrl,
  getContactPageUrl,
  getGradeSeoUrl,
  getMaterialLandingUrl,
  getMaterialSeoUrl,
  getProductCategorySeoUrl,
  getQualityPageUrl,
  getTypeSeoUrl,
  isCategorySeoSegment,
} from './seoRoutes';

const VALID_QUALITY_SLUGS = new Set([
  'quality-assurance',
  'inspection-and-testing',
  'material-traceability-and-documentation',
  'quality-standards-and-compliance',
]);

const VALID_CERTIFICATE_SLUGS = new Set(['udyam-registration-certificate']);

const VALID_MATERIAL_LANDING_SLUGS = new Set([
  'stainless-steel',
  'carbon-steel',
  'alloy-steel',
  'duplex-super-duplex-stainless-steel',
  'titanium',
  'monel',
  'inconel',
  'hastelloy',
  'copper',
  'aluminium',
]);

const NAVIGATE_EVENT = 'royalsteel:navigate';

export function parseRoute(loc = window.location) {
  const pathname = loc.pathname || '/';
  const hash = loc.hash || '';

  if (pathname === '/contact' || pathname === '/contact-us') {
    return {
      page: 'contact',
      slug: null,
      materialSlug: null,
      gradeSlug: null,
      typeSlug: null,
      canonicalPath: getContactPageUrl(),
      hash,
    };
  }

  if (pathname === '/quality' || pathname.startsWith('/quality/')) {
    const rawSlug = pathname
      .slice('/quality'.length)
      .replace(/^\/+|\/+$/g, '')
      .split('/')[0];
    const qualitySlug = VALID_QUALITY_SLUGS.has(rawSlug)
      ? rawSlug
      : 'quality-assurance';

    return {
      page: 'quality',
      slug: qualitySlug,
      materialSlug: null,
      gradeSlug: null,
      typeSlug: null,
      canonicalPath: getQualityPageUrl(qualitySlug),
      hash,
    };
  }

  if (pathname === '/certificates' || pathname.startsWith('/certificates/')) {
    const rawSlug = pathname
      .slice('/certificates'.length)
      .replace(/^\/+|\/+$/g, '')
      .split('/')[0];
    const certSlug = VALID_CERTIFICATE_SLUGS.has(rawSlug)
      ? rawSlug
      : 'udyam-registration-certificate';

    return {
      page: 'certificate',
      slug: certSlug,
      materialSlug: null,
      gradeSlug: null,
      typeSlug: null,
      canonicalPath: getCertificateUrl(certSlug),
      hash,
    };
  }

  if (pathname === '/materials' || pathname.startsWith('/materials/')) {
    const rawSlug = pathname
      .slice('/materials'.length)
      .replace(/^\/+|\/+$/g, '')
      .split('/')[0];
    const materialSlug = VALID_MATERIAL_LANDING_SLUGS.has(rawSlug)
      ? rawSlug
      : 'stainless-steel';

    return {
      page: 'material-landing',
      slug: null,
      materialSlug,
      gradeSlug: null,
      typeSlug: null,
      canonicalPath: getMaterialLandingUrl(materialSlug),
      hash,
    };
  }

  if (pathname.startsWith('/products/')) {
    const segments = pathname
      .slice('/products/'.length)
      .replace(/\/+$/, '')
      .split('/')
      .filter(Boolean);

    const productSlug = segments[0] || 'flanges';

    // Level 3A: /products/:slug/:materialSeo/grades/:gradeSeo (or legacy /grades/:grade)
    if (segments.length >= 4 && segments[2] === 'grades') {
      const materialSlug = extractMaterialSlug(segments[1], productSlug);
      const gradeSlug = extractGradeSlug(segments[3], productSlug);
      return {
        page: 'grade-detail',
        slug: productSlug,
        materialSlug,
        gradeSlug,
        typeSlug: null,
        canonicalPath: getGradeSeoUrl(productSlug, materialSlug, gradeSlug),
        hash,
      };
    }

    // Level 3B: /products/:slug/:materialSeo/types/:typeSeo (or legacy /types/:type)
    if (segments.length >= 4 && segments[2] === 'types') {
      const materialSlug = extractMaterialSlug(segments[1], productSlug);
      const typeSlug = extractTypeSlug(segments[3], productSlug);
      return {
        page: 'type-detail',
        slug: productSlug,
        materialSlug,
        gradeSlug: null,
        typeSlug,
        canonicalPath: getTypeSeoUrl(productSlug, materialSlug, typeSlug),
        hash,
      };
    }

    // Level 1 SEO Category route: /products/:slug/:categorySeoSlug
    if (segments.length === 2 && isCategorySeoSegment(segments[1], productSlug)) {
      return {
        page: 'product',
        slug: productSlug,
        materialSlug: null,
        gradeSlug: null,
        typeSlug: null,
        canonicalPath: getProductCategorySeoUrl(productSlug),
        hash,
      };
    }

    // Level 2 Material Description route: /products/:slug/:materialSeo (or legacy /:slug/:material)
    if (segments.length >= 2) {
      const materialSlug = extractMaterialSlug(segments[1], productSlug);
      return {
        page: 'product-detail',
        slug: productSlug,
        materialSlug,
        gradeSlug: null,
        typeSlug: null,
        canonicalPath: getMaterialSeoUrl(productSlug, materialSlug),
        hash,
      };
    }

    // Legacy Level 1 fallback: /products/:slug -> canonical category SEO path
    return {
      page: 'product',
      slug: productSlug,
      materialSlug: null,
      gradeSlug: null,
      typeSlug: null,
      canonicalPath: getProductCategorySeoUrl(productSlug),
      hash,
    };
  }

  if (pathname === '/products') {
    return {
      page: 'product',
      slug: 'flanges',
      materialSlug: null,
      gradeSlug: null,
      typeSlug: null,
      canonicalPath: getProductCategorySeoUrl('flanges'),
      hash,
    };
  }

  if (hash === '#about' || hash.startsWith('#about-') || pathname === '/about') {
    return {
      page: 'about',
      slug: null,
      materialSlug: null,
      gradeSlug: null,
      typeSlug: null,
      canonicalPath: '/#about',
      hash,
    };
  }

  return {
    page: 'home',
    slug: null,
    materialSlug: null,
    gradeSlug: null,
    typeSlug: null,
    canonicalPath: '/',
    hash,
  };
}

export function navigateTo(targetUrl) {
  if (typeof window === 'undefined') return;
  const current = `${window.location.pathname}${window.location.hash}`;
  if (current !== targetUrl) {
    window.history.pushState({}, '', targetUrl);
  }
  window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT));
}

export function getNavigateEventName() {
  return NAVIGATE_EVENT;
}
