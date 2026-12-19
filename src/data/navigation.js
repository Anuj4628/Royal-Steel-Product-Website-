import {
  getCertificateUrl,
  getMaterialLandingUrl,
  getProductCategorySeoUrl,
  getQualityPageUrl,
} from '../utils/seoRoutes';

export const QUALITY_DROPDOWN_ITEMS = [
  {
    label: 'Quality Assurance',
    slug: 'quality-assurance',
    href: getQualityPageUrl('quality-assurance'),
  },
  {
    label: 'Inspection & Testing',
    slug: 'inspection-and-testing',
    href: getQualityPageUrl('inspection-and-testing'),
  },
  {
    label: 'Material Traceability & Documentation',
    slug: 'material-traceability-and-documentation',
    href: getQualityPageUrl('material-traceability-and-documentation'),
  },
  {
    label: 'Quality Standards & Compliance',
    slug: 'quality-standards-and-compliance',
    href: getQualityPageUrl('quality-standards-and-compliance'),
  },
];

export const CERTIFICATE_DROPDOWN_ITEMS = [
  {
    label: 'Udyam Registration Certificate',
    slug: 'udyam-registration-certificate',
    href: getCertificateUrl('udyam-registration-certificate'),
  },
];

export const MATERIAL_DROPDOWN_ITEMS = [
  {
    label: 'Stainless Steel',
    slug: 'stainless-steel',
    href: getMaterialLandingUrl('stainless-steel'),
  },
  {
    label: 'Carbon Steel',
    slug: 'carbon-steel',
    href: getMaterialLandingUrl('carbon-steel'),
  },
  {
    label: 'Alloy Steel',
    slug: 'alloy-steel',
    href: getMaterialLandingUrl('alloy-steel'),
  },
  {
    label: 'Duplex & Super Duplex Stainless Steel',
    slug: 'duplex-super-duplex-stainless-steel',
    href: getMaterialLandingUrl('duplex-super-duplex-stainless-steel'),
  },
  {
    label: 'Titanium',
    slug: 'titanium',
    href: getMaterialLandingUrl('titanium'),
  },
  {
    label: 'Monel',
    slug: 'monel',
    href: getMaterialLandingUrl('monel'),
  },
  {
    label: 'Inconel',
    slug: 'inconel',
    href: getMaterialLandingUrl('inconel'),
  },
  {
    label: 'Hastelloy',
    slug: 'hastelloy',
    href: getMaterialLandingUrl('hastelloy'),
  },
  {
    label: 'Copper',
    slug: 'copper',
    href: getMaterialLandingUrl('copper'),
  },
  {
    label: 'Aluminium',
    slug: 'aluminium',
    href: getMaterialLandingUrl('aluminium'),
  },
];

export const PRODUCT_DROPDOWN_COLUMNS = [
  [
    {
      label: 'PIPES & TUBES',
      slug: 'pipes-and-tubes',
      href: getProductCategorySeoUrl('pipes-and-tubes'),
    },
    { label: 'FLANGES', slug: 'flanges', href: getProductCategorySeoUrl('flanges') },
    { label: 'FASTENERS', slug: 'fasteners', href: getProductCategorySeoUrl('fasteners') },
    {
      label: 'FORGED FITTINGS',
      slug: 'forged-fittings',
      href: getProductCategorySeoUrl('forged-fittings'),
    },
    {
      label: 'BUTTWELD FITTINGS',
      slug: 'buttweld-fittings',
      href: getProductCategorySeoUrl('buttweld-fittings'),
    },
    {
      label: 'SHEETS & PLATES',
      slug: 'sheets-and-plates',
      href: getProductCategorySeoUrl('sheets-and-plates'),
    },
  ],
  [
    {
      label: 'RODS & BARS',
      slug: 'rods-and-bars',
      href: getProductCategorySeoUrl('rods-and-bars'),
    },
    {
      label: 'DAIRY & PHARMA FITTINGS',
      slug: 'dairy-and-pharma-fittings',
      href: getProductCategorySeoUrl('dairy-and-pharma-fittings'),
    },
    { label: 'FLAT BARS', slug: 'flat-bars', href: getProductCategorySeoUrl('flat-bars') },
    { label: 'RINGS', slug: 'rings', href: getProductCategorySeoUrl('rings') },
    { label: 'CIRCLES', slug: 'circles', href: getProductCategorySeoUrl('circles') },
    {
      label: 'FERRULE FITTINGS',
      slug: 'ferrule-fittings',
      href: getProductCategorySeoUrl('ferrule-fittings'),
    },
  ],
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Product', href: '#product', hasProductsDropdown: true },
  { label: 'Material', href: '#material', hasMaterialsDropdown: true },
  { label: 'Quality', href: '/quality/quality-assurance' },
  {
    label: 'Certificates',
    href: '/certificates/udyam-registration-certificate',
    hasCertificatesDropdown: true,
  },
  { label: 'Contact Us', href: '/contact' },
];

export const NAV_CTA = {
  label: 'Get Quote',
  href: '/contact#contact-inquiry-form',
};
