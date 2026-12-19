import pipesAndTubesImg from '../assets/our product images/pipes and tubes.webp';
import pipesAndTubesCardImg from '../assets/our product images/pipes-and-tubes-card.webp';
import flangesImg from '../assets/our product images/flanges.webp';
import heroFlangesImg from '../assets/our product images/hero-flanges.webp';
import fastenersImg from '../assets/our product images/fasteners.webp';
import heroFastenersImg from '../assets/our product images/hero-fasteners.webp';
import buttweldFittingsImg from '../assets/our product images/butt weld fittings.webp';
import buttweldFittingsCardImg from '../assets/our product images/buttweld-fittings-card.webp';
import sheetsAndPlatesImg from '../assets/our product images/sheet and plates.webp';
import rodsAndBarsCardImg from '../assets/our product images/rods-and-bars-card.webp';
import { getProductCategorySeoUrl } from '../utils/seoRoutes';

export const HERO_SLIDES = [
  {
    id: 'ss-pipes-tubes',
    number: '01',
    shortTitle: 'Pipes & Tubes',
    eyebrow: 'PRECISION ENGINEERED STEEL PRODUCTS',
    headingLine1: 'STAINLESS STEEL',
    headingLine2: 'PIPES & TUBES',
    description:
      'Premium quality stainless steel pipes and tubes engineered for demanding industrial applications.',
    image: pipesAndTubesImg,
    imageAlt:
      'Precision stainless steel round pipes, square tubes, and seamless tubing arranged on a brushed steel surface',
    specTag: 'SEAMLESS & WELDED · ASTM / ASME',
    gradesTag: 'SS 304 / 316L · Duplex · Nickel Alloys',
    primaryCta: { label: 'Explore Products', href: '#product' },
    secondaryCta: { label: 'Get a Quote', href: '/contact#contact-inquiry-form' },
  },
  {
    id: 'industrial-flanges',
    number: '02',
    shortTitle: 'Steel Flanges',
    eyebrow: 'PRECISION ENGINEERED STEEL PRODUCTS',
    headingLine1: 'INDUSTRIAL',
    headingLine2: 'STEEL FLANGES',
    description:
      'Precision-engineered flanges designed for reliable connections across demanding industrial systems.',
    image: heroFlangesImg,
    imageAlt:
      'Comprehensive lineup of precision stainless steel weld neck, slip-on, blind, and raised-face industrial flanges',
    specTag: 'WELD NECK · BLIND · SLIP-ON · ANSI / DIN',
    gradesTag: 'Class 150 to 2500 · Forged Precision',
    primaryCta: { label: 'Explore Products', href: '#product' },
    secondaryCta: { label: 'Get a Quote', href: '/contact#contact-inquiry-form' },
  },
  {
    id: 'industrial-fasteners',
    number: '03',
    shortTitle: 'Fasteners',
    eyebrow: 'PRECISION ENGINEERED STEEL PRODUCTS',
    headingLine1: 'INDUSTRIAL',
    headingLine2: 'FASTENERS',
    description:
      'Reliable fastening solutions manufactured for strength, precision and demanding applications.',
    image: heroFastenersImg,
    imageAlt:
      'Industrial stainless steel A4-70 hex bolts, threaded studs, heavy hex nuts, socket cap screws, and washers',
    specTag: 'HEX BOLTS · STUDS · NUTS · WASHERS',
    gradesTag: 'High Tensile · Corrosion-Resistant Alloys',
    primaryCta: { label: 'Explore Products', href: '#product' },
    secondaryCta: { label: 'Get a Quote', href: '/contact#contact-inquiry-form' },
  },
  {
    id: 'buttweld-fittings',
    number: '04',
    shortTitle: 'Buttweld Fittings',
    eyebrow: 'PRECISION ENGINEERED STEEL PRODUCTS',
    headingLine1: 'BUTTWELD',
    headingLine2: 'PIPE FITTINGS',
    description:
      'Precision-engineered pipe fittings for dependable industrial piping connections.',
    image: buttweldFittingsImg,
    imageAlt:
      'Industrial stainless steel buttweld elbows, equal tee, concentric and eccentric reducers, and pipe caps',
    specTag: 'ELBOWS · TEES · REDUCERS · END CAPS',
    gradesTag: 'Seamless & Welded · ASME B16.9',
    primaryCta: { label: 'Explore Products', href: '#product' },
    secondaryCta: { label: 'Get a Quote', href: '/contact#contact-inquiry-form' },
  },
];

export const PRODUCTS = [
  {
    id: 'pipes-and-tubes',
    code: 'RS-01',
    name: 'Pipes & Tubes',
    category: 'Seamless & Welded Piping',
    description:
      'Round, square, and rectangular pipes and tubes engineered for high-pressure fluid transport, heat exchangers, and structural fabrication.',
    specs: 'SS 304/316L · Carbon & Alloy Steel · ASTM A312 / A213',
    image: pipesAndTubesCardImg,
    imageAlt: 'Bundled stainless steel seamless and welded industrial pipes stacked in warehouse',
    href: getProductCategorySeoUrl('pipes-and-tubes'),
  },
  {
    id: 'flanges',
    code: 'RS-02',
    name: 'Flanges',
    category: 'Forged & Plate Flanges',
    description:
      'Weld neck, slip-on, blind, socket weld, and threaded flanges machined to tight dimensional tolerances for leak-free pipeline joints.',
    specs: 'ASME B16.5 / DIN / EN · Class 150 to 2500',
    image: flangesImg,
    imageAlt: 'Precision machined industrial steel flanges in multiple sizes and facings',
    href: getProductCategorySeoUrl('flanges'),
  },
  {
    id: 'fasteners',
    code: 'RS-03',
    name: 'Fasteners',
    category: 'High-Strength Bolting',
    description:
      'Heavy hex bolts, stud bolts, nuts, washers, and socket head screws built for high-load and corrosive industrial assemblies.',
    specs: 'ASTM A193 / A194 · SS, Duplex & Nickel Alloys',
    image: fastenersImg,
    imageAlt: 'Industrial stainless steel bolts, threaded studs, nuts, and washers',
    href: getProductCategorySeoUrl('fasteners'),
  },
  {
    id: 'sheets-and-plates',
    code: 'RS-04',
    name: 'Sheets & Plates',
    category: 'Flat Rolled Steel',
    description:
      'Hot-rolled and cold-rolled sheets, heavy plates, coils, and chequered plates delivering uniform surface quality and structural strength.',
    specs: 'ASTM A240 · 2B, BA, No.1 & Chequered Finishes',
    image: sheetsAndPlatesImg,
    imageAlt: 'Stacked stainless steel sheets, heavy plates, and chequered diamond plates',
    href: getProductCategorySeoUrl('sheets-and-plates'),
  },
  {
    id: 'buttweld-fittings',
    code: 'RS-05',
    name: 'Buttweld Fittings',
    category: 'Seamless & Welded Fittings',
    description:
      'Long and short radius elbows, equal and reducing tees, concentric/eccentric reducers, and caps for continuous process piping.',
    specs: 'ASME B16.9 / MSS SP-43 · Sch 10S to XXS',
    image: buttweldFittingsCardImg,
    imageAlt: 'Stainless steel SS 304 buttweld elbow, equal tee, reducer, stub end, and pipe cap',
    href: getProductCategorySeoUrl('buttweld-fittings'),
  },
  {
    id: 'rods-and-bars',
    code: 'RS-06',
    name: 'Rods & Bars',
    category: 'Round, Hex & Flat Bars',
    description:
      'Bright, black, hex, square, and flat bars offering consistent machinability and mechanical reliability for OEM and engineering applications.',
    specs: 'ASTM A276 / A479 · Round, Hex, Square & Flat',
    image: rodsAndBarsCardImg,
    imageAlt: 'Stacked stainless steel round bright bars and rods with precision cut ends',
    href: getProductCategorySeoUrl('rods-and-bars'),
  },
];
