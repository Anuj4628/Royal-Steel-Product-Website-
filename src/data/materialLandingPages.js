import { PRODUCT_MATERIAL_CATALOG } from './productMaterials';
import { getMaterialLandingUrl, getMaterialSeoUrl } from '../utils/seoRoutes';

/**
 * Ordered list of product slugs matching Royal Steel's primary product hierarchy.
 * Only products where the material genuinely exists in PRODUCT_MATERIAL_CATALOG
 * are rendered on each Material Landing Page.
 */
const PRODUCT_DISPLAY_ORDER = [
  'pipes-and-tubes',
  'flanges',
  'fasteners',
  'forged-fittings',
  'buttweld-fittings',
  'sheets-and-plates',
  'rods-and-bars',
  'dairy-and-pharma-fittings',
  'flat-bars',
  'rings',
  'circles',
  'ferrule-fittings',
];

/**
 * Exact 10 material categories in required display order.
 * Maps each material landing page to its canonical catalogMaterialId in PRODUCT_MATERIAL_CATALOG.
 */
export const MATERIAL_LANDING_DEFINITIONS = [
  {
    slug: 'stainless-steel',
    catalogMaterialId: 'stainless-steel',
    name: 'Stainless Steel',
    cardPrefix: 'Stainless Steel',
    h1Prefix: 'Stainless Steel',
    h1Accent: 'Products',
    eyebrow: 'FERROUS METALS · CORROSION-RESISTANT ALLOYS',
    seoTitle: 'Stainless Steel Products | Stockist & Supplier in Mumbai – Royal Steel',
    seoDescription:
      'Explore Stainless Steel pipes, tubes, flanges, fasteners, forged & butt weld fittings, sheets, plates, rods, bars, and sanitary fittings supplied by Royal Steel, Mumbai.',
    intro:
      'Austenitic, ferritic, and martensitic stainless steels offering dependable corrosion resistance, clean surface finish, and mechanical stability across process piping, hygienic systems, and general fabrication.',
    highlights: [
      { label: 'Core Grades', value: 'SS 304, 304L, 316, 316L, 310, 321, 347, 410, 420' },
      { label: 'Key Properties', value: 'Oxidation resistance, weldability & hygienic cleanability' },
      { label: 'Typical Sectors', value: 'Chemical, Pharma, Food Processing & Petrochemical' },
    ],
    cardDescriptionOverride: null,
  },
  {
    slug: 'carbon-steel',
    catalogMaterialId: 'carbon-alloy-steel',
    name: 'Carbon Steel',
    cardPrefix: 'Carbon Steel',
    h1Prefix: 'Carbon Steel',
    h1Accent: 'Products',
    eyebrow: 'FERROUS METALS · STRUCTURAL & PRESSURE PIPING',
    seoTitle: 'Carbon Steel Products | Stockist & Supplier in Mumbai – Royal Steel',
    seoDescription:
      'Explore Carbon Steel pipes, tubes, flanges, fasteners, forged & butt weld fittings, sheets, plates, rods, and bars supplied by Royal Steel in Mumbai.',
    intro:
      'High-strength carbon steel industrial products engineered for oil and gas transmission, boiler and pressure-vessel service, structural frameworks, and utility piping networks.',
    highlights: [
      { label: 'Core Grades', value: 'ASTM A106 Gr. B/C, A105, A234 WPB, A333 Gr. 6, IS 2062' },
      { label: 'Key Properties', value: 'High tensile strength, impact toughness & machinability' },
      { label: 'Typical Sectors', value: 'Oil & Gas, Power Generation, Refineries & Construction' },
    ],
    cardDescriptionOverride: (productName) =>
      `Industrial-grade carbon steel ${productName.toLowerCase()} stocked in standard pressure ratings, thicknesses, and ASTM specifications for structural and process piping.`,
  },
  {
    slug: 'alloy-steel',
    catalogMaterialId: 'carbon-alloy-steel',
    name: 'Alloy Steel',
    cardPrefix: 'Alloy Steel',
    h1Prefix: 'Alloy Steel',
    h1Accent: 'Products',
    eyebrow: 'FERROUS METALS · HIGH-TEMPERATURE & CREEP SERVICE',
    seoTitle: 'Alloy Steel Products | Stockist & Supplier in Mumbai – Royal Steel',
    seoDescription:
      'Explore Chrome-Moly Alloy Steel pipes, tubes, flanges, fasteners, forged & butt weld fittings, plates, and bars supplied by Royal Steel in Mumbai.',
    intro:
      'Chromium-molybdenum and low-alloy steel products designed for elevated-temperature steam lines, heat exchangers, pressure vessels, and high-stress mechanical bolting.',
    highlights: [
      { label: 'Core Grades', value: 'ASTM A335 P5/P11/P22/P91, A182 F11/F22/F91, A193 B7/B16' },
      { label: 'Key Properties', value: 'Creep strength, thermal stability & wear resistance' },
      { label: 'Typical Sectors', value: 'Thermal Power Plants, Boilers, Petrochemicals & Heavy Engg.' },
    ],
    cardDescriptionOverride: (productName) =>
      `Chrome-moly and low-alloy steel ${productName.toLowerCase()} suited for high-temperature, high-pressure boiler, refinery, and power generation service.`,
  },
  {
    slug: 'duplex-super-duplex-stainless-steel',
    catalogMaterialId: 'duplex-super-duplex',
    name: 'Duplex & Super Duplex Stainless Steel',
    cardPrefix: 'Duplex & Super Duplex',
    h1Prefix: 'Duplex & Super Duplex',
    h1Accent: 'Products',
    eyebrow: 'DUAL-PHASE STAINLESS · CHLORIDE & MARINE SERVICE',
    seoTitle: 'Duplex & Super Duplex Stainless Steel Products | Royal Steel Mumbai',
    seoDescription:
      'Explore Duplex (UNS S31803/S32205) and Super Duplex (UNS S32750/S32760) pipes, flanges, fittings, fasteners, plates, and bars from Royal Steel, Mumbai.',
    intro:
      'Austenitic-ferritic dual-phase stainless steel combining roughly double the yield strength of standard austenitic grades with high resistance to chloride stress corrosion cracking and pitting.',
    highlights: [
      { label: 'Core Grades', value: 'UNS S31803 (2205), S32205, S32750 (2507), S32760' },
      { label: 'Key Properties', value: 'High yield strength, PREN > 35–40 & chloride resistance' },
      { label: 'Typical Sectors', value: 'Offshore Oil & Gas, Desalination, Marine & Subsea' },
    ],
    cardDescriptionOverride: null,
  },
  {
    slug: 'titanium',
    catalogMaterialId: 'titanium',
    name: 'Titanium',
    cardPrefix: 'Titanium',
    h1Prefix: 'Titanium',
    h1Accent: 'Products',
    eyebrow: 'NON-FERROUS METALS · LIGHTWEIGHT & CORROSION PROOF',
    seoTitle: 'Titanium Products | Stockist & Supplier in Mumbai – Royal Steel',
    seoDescription:
      'Explore commercially pure Grade 2 and Grade 5 (Ti-6Al-4V) Titanium pipes, flanges, fasteners, forged fittings, sheets, plates, and bars from Royal Steel, Mumbai.',
    intro:
      'Commercially pure and alloyed titanium products delivering an exceptional strength-to-weight ratio along with immunity to seawater, oxidizing acids, and wet chlorine environments.',
    highlights: [
      { label: 'Core Grades', value: 'Grade 1, Grade 2, Grade 5 (Ti-6Al-4V), Grade 7, Grade 12' },
      { label: 'Key Properties', value: 'Low density, seawater immunity & high fatigue strength' },
      { label: 'Typical Sectors', value: 'Aerospace, Marine, Chemical Processing & Heat Exchangers' },
    ],
    cardDescriptionOverride: null,
  },
  {
    slug: 'monel',
    catalogMaterialId: 'monel',
    name: 'Monel',
    cardPrefix: 'Monel',
    h1Prefix: 'Monel',
    h1Accent: 'Products',
    eyebrow: 'NICKEL-COPPER ALLOYS · MARINE & ACID RESISTANCE',
    seoTitle: 'Monel 400 & K500 Products | Stockist & Supplier in Mumbai – Royal Steel',
    seoDescription:
      'Explore Monel 400 and Monel K500 pipes, tubes, flanges, fasteners, forged & butt weld fittings, and round bars supplied by Royal Steel in Mumbai.',
    intro:
      'Solid-solution nickel-copper alloys formulated for flowing seawater, hydrofluoric acid, brines, and alkaline media where standard stainless steels suffer rapid attack.',
    highlights: [
      { label: 'Core Grades', value: 'Monel 400 (UNS N04400) & Monel K500 (UNS N05500)' },
      { label: 'Key Properties', value: 'Seawater & HF acid resistance, non-magnetic & tough' },
      { label: 'Typical Sectors', value: 'Marine Engineering, Offshore, Chemical & Pump Shafts' },
    ],
    cardDescriptionOverride: null,
  },
  {
    slug: 'inconel',
    catalogMaterialId: 'inconel',
    name: 'Inconel',
    cardPrefix: 'Inconel',
    h1Prefix: 'Inconel',
    h1Accent: 'Products',
    eyebrow: 'NICKEL-CHROMIUM SUPERALLOYS · EXTREME HEAT SERVICE',
    seoTitle: 'Inconel 600, 625 & 718 Products | Stockist in Mumbai – Royal Steel',
    seoDescription:
      'Explore Inconel 600, 625, 718, and 825 flanges, fasteners, forged & butt weld fittings, and round bars supplied by Royal Steel, Mumbai.',
    intro:
      'Oxidation- and corrosion-resistant nickel-chromium superalloys engineered to retain mechanical strength and resist scaling under extreme temperatures and severe chemical media.',
    highlights: [
      { label: 'Core Grades', value: 'Inconel 600, Inconel 625 (N06625), 718 (N07718), 825' },
      { label: 'Key Properties', value: 'High-temp creep resistance, oxidation & pitting resistance' },
      { label: 'Typical Sectors', value: 'Aerospace, Gas Turbines, Chemical Reactors & Offshore' },
    ],
    cardDescriptionOverride: null,
  },
  {
    slug: 'hastelloy',
    catalogMaterialId: 'hastelloy',
    name: 'Hastelloy',
    cardPrefix: 'Hastelloy',
    h1Prefix: 'Hastelloy',
    h1Accent: 'Products',
    eyebrow: 'NICKEL-MOLYBDENUM ALLOYS · SEVERE CHEMICAL SERVICE',
    seoTitle: 'Hastelloy C276 & C22 Products | Stockist in Mumbai – Royal Steel',
    seoDescription:
      'Explore Hastelloy C276, C22, and B2 flanges, fasteners, and round bars stocked and supplied by Royal Steel in Mumbai.',
    intro:
      'High-performance nickel-molybdenum-chromium alloys providing resistance against strong reducing and oxidizing acids, wet chlorine, and localized pitting or crevice corrosion.',
    highlights: [
      { label: 'Core Grades', value: 'Hastelloy C276 (N10276), Hastelloy C22 (N06022), B2' },
      { label: 'Key Properties', value: 'Resistance to mixed acids, wet chlorine & stress cracking' },
      { label: 'Typical Sectors', value: 'FGD Scrubbers, Pharma, Pulp & Paper, Acid Plants' },
    ],
    cardDescriptionOverride: null,
  },
  {
    slug: 'copper',
    catalogMaterialId: 'copper',
    name: 'Copper',
    cardPrefix: 'Copper',
    h1Prefix: 'Copper',
    h1Accent: 'Products',
    eyebrow: 'NON-FERROUS METALS · THERMAL & ELECTRICAL CONDUCTIVITY',
    seoTitle: 'Copper & Cu-Ni Products | Stockist & Supplier in Mumbai – Royal Steel',
    seoDescription:
      'Explore Copper and Cupro-Nickel (Cu-Ni 90/10 & 70/30) flanges, forged fittings, and rods & bars supplied by Royal Steel in Mumbai.',
    intro:
      'Electrolytic tough pitch copper and copper-nickel alloys valued for high thermal and electrical conductivity, ductility, and marine biofouling resistance.',
    highlights: [
      { label: 'Core Grades', value: 'C11000 (ETP), C12200 (DHP), Cu-Ni 90/10 & 70/30' },
      { label: 'Key Properties', value: 'Superior thermal/electrical conductivity & marine durability' },
      { label: 'Typical Sectors', value: 'Heat Exchangers, Shipbuilding, Electrical & HVAC' },
    ],
    cardDescriptionOverride: null,
  },
  {
    slug: 'aluminium',
    catalogMaterialId: 'aluminium',
    name: 'Aluminium',
    cardPrefix: 'Aluminium',
    h1Prefix: 'Aluminium',
    h1Accent: 'Products',
    eyebrow: 'NON-FERROUS METALS · LIGHTWEIGHT INDUSTRIAL PIPING',
    seoTitle: 'Aluminium Pipes & Tubes | Stockist & Supplier in Mumbai – Royal Steel',
    seoDescription:
      'Explore Aluminium 6061-T6, 6063, 5052, 5083, and 6082 industrial pipes and tubes supplied by Royal Steel in Mumbai.',
    intro:
      'Lightweight, corrosion-resistant structural and marine-grade aluminium piping products offering excellent formability, thermal transfer, and strength-to-weight efficiency.',
    highlights: [
      { label: 'Core Grades', value: '6061-T6, 6063-T5/T6, 5052, 5083, 6082' },
      { label: 'Key Properties', value: 'Low weight, atmospheric corrosion resistance & weldability' },
      { label: 'Typical Sectors', value: 'Marine Structures, Aerospace, Transport & Pneumatic Lines' },
    ],
    cardDescriptionOverride: null,
  },
];

export const MATERIAL_LANDING_MAP = Object.fromEntries(
  MATERIAL_LANDING_DEFINITIONS.map((m) => [m.slug, m])
);

/**
 * Returns the full Material Landing Page view model for a given material slug,
 * including only the products genuinely available in PRODUCT_MATERIAL_CATALOG
 * with their exact matched product/material photography and canonical description URLs.
 */
export function getMaterialLandingData(materialSlug) {
  const materialDef =
    MATERIAL_LANDING_MAP[materialSlug] || MATERIAL_LANDING_DEFINITIONS[0];

  const availableProducts = [];

  for (const productSlug of PRODUCT_DISPLAY_ORDER) {
    const product = PRODUCT_MATERIAL_CATALOG[productSlug];
    if (!product) continue;

    const matchedMaterial = product.materials.find(
      (mat) => mat.id === materialDef.catalogMaterialId
    );
    if (!matchedMaterial) continue;

    const cardTitle = `${materialDef.cardPrefix} ${product.name}`;
    const cardDescription = materialDef.cardDescriptionOverride
      ? materialDef.cardDescriptionOverride(product.name)
      : matchedMaterial.description;

    availableProducts.push({
      productSlug: product.slug,
      productName: product.name,
      catalogMaterialId: matchedMaterial.id,
      title: cardTitle,
      description: cardDescription,
      image: matchedMaterial.image,
      imageAlt: `${cardTitle} supplied by Royal Steel`,
      href: getMaterialSeoUrl(product.slug, matchedMaterial.id),
    });
  }

  return {
    ...materialDef,
    canonicalPath: getMaterialLandingUrl(materialDef.slug),
    products: availableProducts,
  };
}
