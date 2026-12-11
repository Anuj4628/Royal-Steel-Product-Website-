const flangeGlobs = import.meta.glob(
  '../assets/types of product/flanges/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' }
);

const buttweldGlobs = import.meta.glob(
  '../assets/types of product/buttweld/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' }
);

const fastenerGlobs = import.meta.glob(
  '../assets/types of product/fasteners/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' }
);

const FLANGE_FOLDER_BY_MATERIAL = {
  'stainless-steel': 'ss',
  'carbon-alloy-steel': 'carbon',
  'duplex-super-duplex': 'duplex&super',
  inconel: 'iconel types',
  monel: 'monel',
  'nickel-alloy': 'nikle',
  copper: 'copper',
  titanium: 'titainium',
  hastelloy: 'hastelloy',
};

const BUTTWELD_FOLDER_BY_MATERIAL = {
  'stainless-steel': 'ss',
  'carbon-alloy-steel': 'carbon',
  'duplex-super-duplex': 'duplesx and super duples',
  inconel: 'iconel',
  monel: 'monel',
  'nickel-alloy': 'nilkle',
};

const FASTENER_FOLDER_BY_MATERIAL = {
  'stainless-steel': 'ss',
  'carbon-alloy-steel': 'carbon',
  inconel: 'iconel',
  monel: 'monel',
  titanium: 'titainium',
  hastelloy: 'hastelloy',
};

const FLANGE_TYPE_ORDER = [
  'Weld Neck Flange',
  'Slip-On Flange',
  'Blind Flange',
  'Socket Weld Flange',
  'Threaded Flange',
  'Lap Joint Flange',
  'Long Weld Neck Flange',
  'Reducing Flange',
  'Orifice Flange',
  'Spectacle Blind Flange',
  'Expander Flange',
  'Square Flange',
  'Elbow Flange',
  'Cast Flange',
];

const BUTTWELD_TYPE_ORDER = [
  '90° Long Radius Elbow',
  '45° Long Radius Elbow',
  '180° Return Bend',
  'Equal Tee',
  'Reducing Tee',
  'Pipe Bend',
];

const FASTENER_TYPE_ORDER = ['Bolts', 'Nuts', 'Washers', 'Anchors', 'Retaining Rings'];

function normalizeFlangeLabel(stem) {
  const s = stem.toLowerCase().trim();
  if (s.includes('long weld neck') || s.includes('lond weld neck')) return 'Long Weld Neck Flange';
  if (s.includes('weld neck')) return 'Weld Neck Flange';
  if (s.includes('slip on') || s.includes('slip-on')) return 'Slip-On Flange';
  if (s.includes('spect') || s.includes('soect') || s.includes('speck')) return 'Spectacle Blind Flange';
  if (s.includes('blind')) return 'Blind Flange';
  if (s.includes('socket')) return 'Socket Weld Flange';
  if (s.includes('thread') || s.includes('thred')) return 'Threaded Flange';
  if (s.includes('lap joint')) return 'Lap Joint Flange';
  if (s.includes('reducing')) return 'Reducing Flange';
  if (s.includes('orifice')) return 'Orifice Flange';
  if (s.includes('expander') || s.includes('exoander')) return 'Expander Flange';
  if (s.includes('square') || s.includes('sqare') || s.includes('sqaure') || s === 'monel') {
    return 'Square Flange';
  }
  if (s.includes('elbow')) return 'Elbow Flange';
  if (s.includes('cast')) return 'Cast Flange';
  return stem;
}

function normalizeButtweldLabel(stem) {
  const s = stem.toLowerCase().trim();
  if (s.includes('90-degree')) return '90° Long Radius Elbow';
  if (s.includes('45-degree')) return '45° Long Radius Elbow';
  if (s.includes('180-degree')) return '180° Return Bend';
  if (s.includes('equal-tee')) return 'Equal Tee';
  if (s.includes('reducing')) return 'Reducing Tee';
  if (s.includes('pipe-bend')) return 'Pipe Bend';
  return stem;
}

function normalizeFastenerLabel(stem) {
  const s = stem.toLowerCase().trim();
  if (s.includes('bolt')) return 'Bolts';
  if (s.includes('nut')) return 'Nuts';
  if (s.includes('washer')) return 'Washers';
  if (s.includes('anchor')) return 'Anchors';
  if (s.includes('ring')) return 'Retaining Rings';
  return stem;
}

function toSlug(name) {
  return name
    .toLowerCase()
    .replace(/°/g, '-degree')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function collectTypes(globs, categoryToken, folderName, normalizer, orderList, materialLabel) {
  if (!folderName) return [];

  const byName = new Map();
  const entries = Object.entries(globs).sort(([a], [b]) => {
    // Prefer .webp over duplicate extensions if the same stem appears twice (e.g. buttweld/nilkle)
    const aIsWebp = a.toLowerCase().endsWith('.webp') ? 0 : 1;
    const bIsWebp = b.toLowerCase().endsWith('.webp') ? 0 : 1;
    return aIsWebp - bIsWebp || a.localeCompare(b);
  });

  for (const [fullPath, src] of entries) {
    const normalized = fullPath.replace(/\\/g, '/');
    const marker = `/${categoryToken}/`;
    const idx = normalized.toLowerCase().indexOf(marker);
    if (idx === -1) continue;

    const rest = normalized.slice(idx + marker.length);
    const slashIdx = rest.indexOf('/');
    if (slashIdx === -1) continue;

    const folder = rest.slice(0, slashIdx).toLowerCase();
    if (folder !== folderName.toLowerCase()) continue;

    const file = rest.slice(slashIdx + 1);
    const stem = file.replace(/\.[^.]+$/, '');
    const name = normalizer(stem);

    if (!byName.has(name)) {
      byName.set(name, {
        slug: toSlug(name),
        name,
        image: src,
        imageAlt: `${materialLabel} ${name}`,
      });
    }
  }

  return Array.from(byName.values()).sort((a, b) => {
    const ai = orderList.indexOf(a.name);
    const bi = orderList.indexOf(b.name);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi) || a.name.localeCompare(b.name);
  });
}

export const PRODUCT_TYPE_HEADINGS = {
  flanges: 'Types of Flanges',
  'buttweld-fittings': 'Types of Butt Weld Fittings',
  fasteners: 'Types of Fasteners',
};

/**
 * Returns material-specific product types sourced strictly from src/assets/types of product/.
 * Returns [] if no verified folder/images exist for that product + material combination.
 */
export function getProductTypesForMaterial(productSlug, materialSlug, materialLabel) {
  if (productSlug === 'flanges') {
    const folder = FLANGE_FOLDER_BY_MATERIAL[materialSlug];
    return {
      heading: PRODUCT_TYPE_HEADINGS.flanges,
      types: collectTypes(
        flangeGlobs,
        'types of product/flanges',
        folder,
        normalizeFlangeLabel,
        FLANGE_TYPE_ORDER,
        materialLabel
      ),
    };
  }

  if (productSlug === 'buttweld-fittings') {
    const folder = BUTTWELD_FOLDER_BY_MATERIAL[materialSlug];
    return {
      heading: PRODUCT_TYPE_HEADINGS['buttweld-fittings'],
      types: collectTypes(
        buttweldGlobs,
        'types of product/buttweld',
        folder,
        normalizeButtweldLabel,
        BUTTWELD_TYPE_ORDER,
        materialLabel
      ),
    };
  }

  if (productSlug === 'fasteners') {
    const folder = FASTENER_FOLDER_BY_MATERIAL[materialSlug];
    return {
      heading: PRODUCT_TYPE_HEADINGS.fasteners,
      types: collectTypes(
        fastenerGlobs,
        'types of product/fasteners',
        folder,
        normalizeFastenerLabel,
        FASTENER_TYPE_ORDER,
        materialLabel
      ),
    };
  }

  return { heading: null, types: [] };
}
