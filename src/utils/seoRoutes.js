/**
 * Centralized SEO-friendly URL builders and legacy-route resolvers for Royal Steel.
 * Truthfully reflects Royal Steel's verified role (Stockist & Suppliers of Ferrous &
 * Non-Ferrous Metals in Mumbai) without fabricating manufacturing claims.
 */

export const PRODUCT_CATEGORY_SEO_SUFFIX = {
  'pipes-and-tubes': 'pipes-and-tubes-stockist-in-mumbai',
  flanges: 'flanges-stockist-in-mumbai',
  fasteners: 'industrial-fasteners-supplier-in-mumbai',
  'forged-fittings': 'forged-fittings-stockist-in-mumbai',
  'buttweld-fittings': 'buttweld-fittings-stockist-in-mumbai',
  'sheets-and-plates': 'sheets-and-plates-stockist-in-mumbai',
  'rods-and-bars': 'rods-and-bars-stockist-in-mumbai',
  'dairy-and-pharma-fittings': 'dairy-pharma-fittings-supplier-in-mumbai',
  'flat-bars': 'flat-bars-stockist-in-mumbai',
  rings: 'industrial-rings-supplier-in-mumbai',
  circles: 'metal-circles-stockist-in-mumbai',
  'ferrule-fittings': 'ferrule-fittings-supplier-in-mumbai',
};

export function getMaterialLandingUrl(materialSlug) {
  return `/materials/${materialSlug}`;
}

export function getQualityPageUrl(qualitySlug = 'quality-assurance') {
  return `/quality/${qualitySlug}`;
}

export function getCertificateUrl(certificateSlug = 'udyam-registration-certificate') {
  return `/certificates/${certificateSlug}`;
}

export function getContactPageUrl() {
  return '/contact';
}

export function getProductCategorySeoUrl(productSlug) {
  const suffix =
    PRODUCT_CATEGORY_SEO_SUFFIX[productSlug] || `${productSlug}-stockist-in-mumbai`;
  return `/products/${productSlug}/${suffix}`;
}

export function getMaterialSeoUrl(productSlug, materialSlug) {
  return `/products/${productSlug}/${materialSlug}-${productSlug}-stockist-in-mumbai`;
}

export function getGradeSeoUrl(productSlug, materialSlug, gradeSlug) {
  return `/products/${productSlug}/${materialSlug}-${productSlug}/grades/${gradeSlug}-${productSlug}-stockist-in-mumbai`;
}

export function getTypeSeoUrl(productSlug, materialSlug, typeSlug) {
  const hasProductWord =
    (productSlug === 'flanges' && typeSlug.endsWith('-flange')) ||
    (productSlug === 'fasteners' &&
      (typeSlug === 'bolts' ||
        typeSlug === 'nuts' ||
        typeSlug === 'washers' ||
        typeSlug === 'anchors' ||
        typeSlug === 'retaining-rings'));

  const typeSeoSegment = hasProductWord
    ? `${typeSlug}-stockist-in-mumbai`
    : `${typeSlug}-${productSlug}-stockist-in-mumbai`;

  return `/products/${productSlug}/${materialSlug}-${productSlug}/types/${typeSeoSegment}`;
}

/**
 * Strips SEO suffixes from URL segments to extract stable internal IDs.
 */
export function extractMaterialSlug(segment, productSlug) {
  if (!segment) return null;
  const suffixWithLoc = `-${productSlug}-stockist-in-mumbai`;
  if (segment.endsWith(suffixWithLoc)) {
    return segment.slice(0, -suffixWithLoc.length);
  }
  const suffixOnlyProduct = `-${productSlug}`;
  if (segment.endsWith(suffixOnlyProduct)) {
    return segment.slice(0, -suffixOnlyProduct.length);
  }
  return segment;
}

export function extractGradeSlug(segment, productSlug) {
  if (!segment) return null;
  const fullSuffix = `-${productSlug}-stockist-in-mumbai`;
  if (segment.endsWith(fullSuffix)) {
    return segment.slice(0, -fullSuffix.length);
  }
  if (segment.endsWith('-stockist-in-mumbai')) {
    return segment.slice(0, -'-stockist-in-mumbai'.length);
  }
  return segment;
}

export function extractTypeSlug(segment, productSlug) {
  if (!segment) return null;
  const fullSuffix = `-${productSlug}-stockist-in-mumbai`;
  if (segment.endsWith(fullSuffix)) {
    return segment.slice(0, -fullSuffix.length);
  }
  if (segment.endsWith('-stockist-in-mumbai')) {
    return segment.slice(0, -'-stockist-in-mumbai'.length);
  }
  return segment;
}

export function isCategorySeoSegment(segment, productSlug) {
  return PRODUCT_CATEGORY_SEO_SUFFIX[productSlug] === segment;
}
