import aboutHeroFacilityImg from '../assets/images/about-hero-facility.webp';
import aboutCompanyInspectionImg from '../assets/images/about-company-inspection.webp';
import aboutFastenersImg from '../assets/images/about-fasteners.webp';
import aboutSheetsPlatesImg from '../assets/images/about-sheets-plates.webp';
import aboutWorkerJacketImg from '../assets/images/about-worker-jacket.webp';
import pipesWarehouseImg from '../assets/our product images/pipes-and-tubes-card.webp';
import pipesStudioImg from '../assets/our product images/pipes and tubes.webp';
import flangesHeroImg from '../assets/our product images/hero-flanges.webp';
import flangesStudioImg from '../assets/our product images/flanges.webp';
import fastenersStudioImg from '../assets/our product images/fasteners.webp';
import buttweldCardImg from '../assets/our product images/buttweld-fittings-card.webp';
import rodsCardImg from '../assets/our product images/rods-and-bars-card.webp';
import sheetsStudioImg from '../assets/our product images/sheet and plates.webp';

export const ABOUT_HERO = {
  eyebrow: 'ABOUT ROYAL STEEL · MUMBAI, INDIA',
  titleLine1: 'ENGINEERING STRENGTH.',
  titleLine2: 'DELIVERING STEEL EXCELLENCE.',
  description:
    'Royal Steel is an ISO 9001:2015 certified Indian stockist and supplier of ferrous and non-ferrous metals, serving industrial, structural, and engineering requirements with dependable stainless steel, carbon steel, alloy steel, and nickel alloy products.',
  image: aboutHeroFacilityImg,
  imageAlt:
    'Royal Steel industrial steel distribution warehouse bay with racked stainless steel pipes, round bars, and forged flanges under natural skylight',
  highlights: [
    { label: 'CERTIFICATION', value: 'ISO 9001:2015 Certified' },
    { label: 'BUSINESS FOCUS', value: 'Ferrous & Non-Ferrous Stockist' },
    { label: 'SUPPLY HUB', value: '1st Kumbharwada, Mumbai' },
  ],
};

export const ABOUT_COMPANY = {
  eyebrow: 'ABOUT ROYAL STEEL',
  heading: 'A DEPENDABLE PARTNER FOR INDUSTRIAL METAL REQUIREMENTS',
  paragraphs: [
    'Headquartered in Mumbai’s industrial steel trade hub at 1st Kumbharwada, Royal Steel operates as a dedicated stockist and supplier of ferrous and non-ferrous metals for engineering contractors, OEM fabricators, and process industries across India.',
    'Our inventory covers stainless steel, carbon steel, alloy steel, and nickel alloys across core industrial product categories including Pipes & Tubes, Flanges, Fasteners, Butt Weld Fittings, Rods & Bars, and Sheets & Plates.',
    'With ready material availability across key austenitic, ferritic, and martensitic stainless steel grades—including 304, 304L, 316, 316L, 310, 410, and 420—our team focuses on accurate grade matching, clear communication, and consistent product quality.',
  ],
  image: aboutCompanyInspectionImg,
  imageAlt:
    'Indian industrial steel specialist using a vernier caliper to check the outer diameter of bundled stainless steel pipes',
  caption: 'Dimensional & Grade Verification · Mumbai Stockyard',
  portfolioTags: [
    'Stainless Steel',
    'Carbon Steel',
    'Alloy Steel',
    'Nickel Alloys',
    'Pipes & Tubes',
    'Flanges',
    'Fasteners',
    'Butt Weld Fittings',
    'Rods & Bars',
    'Sheets & Plates',
  ],
};

export const ABOUT_PIPES = {
  eyebrow: '01 · PIPING SOLUTIONS',
  heading: 'PIPES & TUBES',
  description:
    'Royal Steel supplies industrial pipes and tubes engineered for fluid conveyance, structural frameworks, heat exchangers, and general engineering utilities. Available in round, square, and rectangular profiles, our piping stock supports both high-pressure process lines and architectural fabrication.',
  image: pipesWarehouseImg,
  imageAlt:
    'Bundled seamless and welded stainless steel pipes with precision-finished hollow ends in warehouse storage',
  specs: [
    { label: 'Materials', value: 'Stainless Steel, Carbon Steel & Alloy Steel' },
    { label: 'Configurations', value: 'Seamless & Welded Pipes and Tubes' },
    { label: 'SS Grades', value: '304, 304L, 316, 316L, 310, 410 & 420' },
    { label: 'Applications', value: 'Process Piping, Utilities & Structural Works' },
  ],
};

export const ABOUT_FLANGES = {
  eyebrow: '02 · PRECISION CONNECTIONS',
  heading: 'INDUSTRIAL FLANGES',
  description:
    'Designed for secure bolted pipeline joints, valve connections, and pressure vessel assemblies, our industrial flange range covers multiple pressure classes and facing profiles. Every flange is supplied with clean machining, accurate bolt-hole alignment, and consistent metallic integrity.',
  image: flangesHeroImg,
  imageAlt:
    'Precision-machined stainless steel weld neck, slip-on, blind, and socket weld industrial flanges',
  types: [
    'Weld Neck Flanges',
    'Slip-On Flanges',
    'Blind Flanges',
    'Socket Weld Flanges',
    'Threaded Flanges',
    'Lap Joint Flanges',
  ],
  materials: ['Stainless Steel', 'Carbon Steel', 'Alloy Steel', 'Nickel Alloys'],
};

export const ABOUT_FASTENERS = {
  eyebrow: '03 · HIGH-STRENGTH BOLTING',
  heading: 'INDUSTRIAL FASTENERS',
  description:
    'Industrial assemblies depend on fasteners that maintain clamping force under vibration, thermal shifts, and corrosive exposure. Royal Steel supplies precision-threaded bolts, nuts, stud bolts, threaded rods, and washers built for structural joints, flanged piping, and heavy machinery.',
  image: aboutFastenersImg,
  imageAlt:
    'Heavy stainless steel hex bolts, stud bolts, threaded rods, nuts, and washers on a steel inspection bench',
  items: [
    'Hex Bolts & Heavy Hex Bolts',
    'Stud Bolts & Threaded Rods',
    'Hex Nuts & Lock Nuts',
    'Flat & Spring Washers',
    'Socket Head Cap Screws',
  ],
  materials: ['Stainless Steel (304 / 316 / 410)', 'Carbon Steel', 'Alloy Steel'],
};

export const ABOUT_SHEETS = {
  eyebrow: '04 · FLAT ROLLED STEEL',
  heading: 'STEEL SHEETS & PLATES',
  description:
    'From precision cold-rolled sheets for fabrication and equipment enclosures to heavy plates for structural baseplates, tanks, and industrial vessels, our flat-rolled steel stock delivers uniform thickness, clean surface finishes, and dependable mechanical properties.',
  image: aboutSheetsPlatesImg,
  imageAlt:
    'Stacked brushed cold-rolled stainless steel sheets and thick hot-rolled steel plates on wooden pallets in an Indian warehouse',
  highlights: [
    {
      title: 'Cold-Rolled & Hot-Rolled Stock',
      detail: 'Supplied across thin gauge sheets and heavy industrial plates in Stainless Steel, Carbon Steel, and Alloy Steel.',
    },
    {
      title: 'Clean Surface & Edge Integrity',
      detail: 'Properly palletized and handled to preserve flat surfaces, brushed finishes, and clean sheared or cut edges.',
    },
  ],
};

export const ABOUT_EXPERTISE = [
  {
    code: '01',
    name: 'Pipes & Tubes',
    description:
      'Seamless and welded stainless steel, carbon steel, and alloy steel pipes and tubes for industrial fluid lines and structural fabrication.',
    image: pipesStudioImg,
    imageAlt: 'Stainless steel round pipes and square hollow tubes',
  },
  {
    code: '02',
    name: 'Flanges',
    description:
      'Weld neck, slip-on, blind, socket weld, and threaded flanges machined for dependable pipeline and equipment connections.',
    image: flangesStudioImg,
    imageAlt: 'Machined industrial steel flanges in multiple sizes',
  },
  {
    code: '03',
    name: 'Fasteners',
    description:
      'Bolts, stud bolts, threaded rods, nuts, and washers engineered for clamping reliability across corrosive and high-load assemblies.',
    image: fastenersStudioImg,
    imageAlt: 'Stainless steel hex bolts, studs, nuts, and washers',
  },
  {
    code: '04',
    name: 'Butt Weld Fittings',
    description:
      'Elbows, equal and reducing tees, concentric/eccentric reducers, stub ends, and pipe caps for welded piping networks.',
    image: buttweldCardImg,
    imageAlt: 'Stainless steel butt weld elbows, tee, reducer, and end cap',
  },
  {
    code: '05',
    name: 'Rods & Bars',
    description:
      'Round bars, bright bars, hexagonal, square, and flat bars offering consistent machinability for OEM and engineering applications.',
    image: rodsCardImg,
    imageAlt: 'Precision-cut stainless steel round bright bars',
  },
  {
    code: '06',
    name: 'Sheets & Plates',
    description:
      'Flat-rolled sheets, heavy plates, and chequered plates delivering uniform thickness and surface quality across industrial grades.',
    image: sheetsStudioImg,
    imageAlt: 'Stacked stainless steel sheets, plates, and chequered plates',
  },
];

export const ABOUT_OPERATIONS = {
  eyebrow: 'OPERATIONAL DISCIPLINE · ISO 9001:2015',
  headingLine1: 'DRIVEN BY PEOPLE.',
  headingLine2: 'BUILT ON INDUSTRIAL EXPERTISE.',
  paragraphs: [
    'Behind every dispatch from Royal Steel is hands-on inspection, systematic stock management, and careful verification before materials leave our floor.',
    'From checking pipe schedules and flange bolt-hole geometry to matching heat numbers and material test documentation, our team upholds practical accountability on every order.',
  ],
  image: aboutWorkerJacketImg,
  imageAlt:
    'Royal Steel industrial quality specialist in branded uniform jacket measuring a stainless steel flange with vernier calipers inside the Mumbai pipe and flange stockyard',
  pillars: [
    {
      title: 'Dimensional Verification',
      detail: 'Visual and caliper checks on outer diameters, wall thickness, and flange tolerances prior to dispatch.',
    },
    {
      title: 'Material Traceability',
      detail: 'Grade segregation across SS 304, 304L, 316, 316L, 310, 410, 420, carbon steel, and alloy steel lots.',
    },
    {
      title: 'Organized Mumbai Stockyard',
      detail: 'Structured racking and pallet handling at 1st Kumbharwada for prompt order preparation and loading.',
    },
  ],
};
