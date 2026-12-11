import aboutInspectionImg from '../assets/images/about-company-inspection.webp';
import aboutFacilityImg from '../assets/images/about-hero-facility.webp';
import aboutWorkerJacketImg from '../assets/images/about-worker-jacket.webp';
import warehouseImg from '../assets/images/why-royal-steel-warehouse.webp';
import { getQualityPageUrl } from '../utils/seoRoutes';

export const QUALITY_PAGES_NAV = [
  {
    slug: 'quality-assurance',
    title: 'Quality Assurance',
    shortLabel: 'Quality Assurance',
    eyebrow: 'QUALITY MANAGEMENT · STOCKIST & SUPPLIER',
    href: getQualityPageUrl('quality-assurance'),
  },
  {
    slug: 'inspection-and-testing',
    title: 'Inspection & Testing',
    shortLabel: 'Inspection & Testing',
    eyebrow: 'VERIFICATION METHODS · ORDER-BASED TESTING',
    href: getQualityPageUrl('inspection-and-testing'),
  },
  {
    slug: 'material-traceability-and-documentation',
    title: 'Material Traceability & Documentation',
    shortLabel: 'Material Traceability & Docs',
    eyebrow: 'HEAT & BATCH TRACKING · MTC DOCUMENTATION',
    href: getQualityPageUrl('material-traceability-and-documentation'),
  },
  {
    slug: 'quality-standards-and-compliance',
    title: 'Quality Standards & Compliance',
    shortLabel: 'Standards & Compliance',
    eyebrow: 'ASTM · ASME · DIN · INDUSTRIAL SPECIFICATIONS',
    href: getQualityPageUrl('quality-standards-and-compliance'),
  },
];

export const QUALITY_PAGE_CONTENT = {
  'quality-assurance': {
    slug: 'quality-assurance',
    h1Prefix: 'Quality',
    h1Accent: 'Assurance',
    eyebrow: 'QUALITY MANAGEMENT · PROCUREMENT & DISPATCH',
    seoTitle: 'Quality Assurance | Ferrous & Non-Ferrous Metal Stockist – Royal Steel',
    seoDescription:
      'Learn how Royal Steel approaches quality assurance in sourcing, grade segregation, visual & dimensional stock checks, and order-specific documentation in Mumbai.',
    intro:
      'At Royal Steel, quality assurance begins with disciplined procurement, grade-segregated storage, and careful verification against customer purchase order specifications before dispatch.',
    heroImage: aboutInspectionImg,
    heroImageAlt: 'Dimensional caliper inspection of stainless steel flanges at Royal Steel Mumbai stockyard',
    heroCaption: 'Pre-dispatch dimensional and visual verification at Royal Steel stockyard',
    pillars: [
      {
        code: '01',
        title: 'Supplier & Mill Coordination',
        description:
          'Procurement is aligned with established mills and qualified manufacturers capable of supplying material to recognized ASTM, ASME, DIN, or EN specifications.',
      },
      {
        code: '02',
        title: 'Specification & Grade Verification',
        description:
          'Incoming and outgoing stock lots are matched against purchase order requirements—checking material grade, schedule, pressure class, and dimensional tolerances.',
      },
      {
        code: '03',
        title: 'Grade-Segregated Storage',
        description:
          'Stainless steel, carbon steel, alloy steel, duplex, and nickel alloy inventories are organized separately to prevent cross-grade mixing during handling and dispatch.',
      },
      {
        code: '04',
        title: 'Pre-Dispatch Visual & Dimensional Checks',
        description:
          'Basic visual surface checks and caliper/gauge dimensional verification are performed on stocked items prior to packing and dispatch.',
      },
      {
        code: '05',
        title: 'Documentation Review',
        description:
          'Where manufacturer test certificates or third-party inspection reports are specified on the purchase order, supporting records are reviewed and compiled for delivery.',
      },
      {
        code: '06',
        title: 'Customer-Focused Accountability',
        description:
          'Clear communication on material availability, applicable standards, and documentation scope helps engineering and procurement teams avoid site delays.',
      },
    ],
    workflowNoteTitle: 'Scope of Quality Assurance',
    workflowNoteBody:
      'As a stockist and supplier of ferrous and non-ferrous metals, Royal Steel coordinates material supply in accordance with the specific technical requirements, applicable standards, and inspection clauses agreed upon in each customer purchase order.',
  },

  'inspection-and-testing': {
    slug: 'inspection-and-testing',
    h1Prefix: 'Inspection &',
    h1Accent: 'Testing',
    eyebrow: 'VERIFICATION METHODS · PRODUCT & ORDER DEPENDENT',
    seoTitle: 'Inspection & Testing | Industrial Metal Verification – Royal Steel',
    seoDescription:
      'Overview of dimensional inspection, visual examination, PMI, mechanical testing, chemical analysis, and NDT methods applicable to industrial steel supply.',
    intro:
      'Depending on product form, material grade, and customer purchase order requirements, industrial steel products may undergo stock-level verification as well as mill or third-party laboratory testing.',
    heroImage: aboutWorkerJacketImg,
    heroImageAlt: 'Quality inspector examining steel pipes and flanges for dimensional accuracy',
    heroCaption: 'Visual examination and dimensional checks prior to dispatch',
    methods: [
      {
        category: 'STOCK-LEVEL VERIFICATION',
        title: 'Dimensional Inspection',
        description:
          'Verification of outer diameter, wall thickness, bolt-hole pitch, flange thickness, length, and thread pitch against ASME, ASTM, or DIN dimensional tolerances.',
        applicability: 'Performed using calibrated Vernier calipers, micrometers, and thread gauges on stocked lots.',
      },
      {
        category: 'STOCK-LEVEL VERIFICATION',
        title: 'Visual & Surface Examination',
        description:
          'Check for surface finish uniformity, bevel preparation, heat/grade stamping legibility, absence of visible cracks, scale defects, or transit damage.',
        applicability: 'Standard pre-dispatch inspection across pipes, flanges, fittings, plates, and fasteners.',
      },
      {
        category: 'ALLOY VERIFICATION',
        title: 'Positive Material Identification (PMI)',
        description:
          'Non-destructive XRF alloy verification to confirm key alloying elements (such as Cr, Ni, Mo, Ti, Cu) match the ordered stainless, duplex, or nickel alloy grade.',
        applicability: 'Available when specified in the purchase order or arranged via third-party inspection.',
      },
      {
        category: 'MILL / LABORATORY TESTING',
        title: 'Mechanical Testing',
        description:
          'Tensile strength, yield strength, elongation, hardness (Rockwell/Brinell), flattening, flaring, or Charpy V-notch impact testing per applicable ASTM standards.',
        applicability: 'Performed by the producing mill or NABL-accredited third-party laboratories when required by order.',
      },
      {
        category: 'MILL / LABORATORY TESTING',
        title: 'Chemical Composition Analysis',
        description:
          'Spectroscopic / wet chemical analysis verifying carbon, chromium, nickel, molybdenum, and trace element limits against the material specification.',
        applicability: 'Documented in manufacturer Material Test Certificates (MTC) or independent lab reports per order.',
      },
      {
        category: 'SPECIALIZED INSPECTION',
        title: 'Non-Destructive Testing (NDT)',
        description:
          'Ultrasonic Testing (UT), Radiographic Testing (RT) on welded seams, Magnetic Particle Inspection (MPI), and Dye Penetrant Testing (DPT) for critical service.',
        applicability: 'Conducted only where required by product specification, code, or customer purchase order.',
      },
    ],
    clarificationTitle: 'Important Testing & Scope Clarification',
    clarificationPoints: [
      'Not every product undergoes every test listed above; testing scope depends on product type, grade, applicable standard, and customer purchase order.',
      'Laboratory mechanical, chemical, and specialized NDT tests are carried out by the producing mill or independent third-party testing agencies when specified.',
      'Witnessed third-party inspection (TPI) can be coordinated prior to dispatch when agreed in the order terms.',
    ],
  },

  'material-traceability-and-documentation': {
    slug: 'material-traceability-and-documentation',
    h1Prefix: 'Material Traceability &',
    h1Accent: 'Documentation',
    eyebrow: 'HEAT NUMBER TRACKING · TECHNICAL RECORDS',
    seoTitle: 'Material Traceability & Documentation | Royal Steel Mumbai',
    seoDescription:
      'How heat numbers, batch markings, purchase order verification, and Material Test Certificates (MTC) support traceability in industrial steel supply.',
    intro:
      'In pressure piping, chemical plants, and structural fabrication, reliable traceability connects each physical component back to its heat number, material grade, and supporting test documentation.',
    heroImage: warehouseImg,
    heroImageAlt: 'Organized industrial steel pipe and metal inventory racks at Royal Steel',
    heroCaption: 'Segregated inventory storage supporting batch and grade identification',
    whyItMatters: [
      {
        title: 'Grade Integrity in Critical Service',
        description:
          'Ensures austenitic stainless, duplex, alloy steel, and nickel alloy components are not interchanged during stocking, cutting, or site installation.',
      },
      {
        title: 'Audit & Engineering Compliance',
        description:
          'Allows project engineers and third-party inspectors to verify chemical and mechanical compliance against the ordered ASTM or ASME specification.',
      },
      {
        title: 'Heat & Batch Accountability',
        description:
          'Links stamped or stenciled markings on pipes, flanges, fittings, and plates to corresponding mill or manufacturer batch records where applicable.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Purchase Specification Review',
        description:
          'Order requirements—including product form, grade, dimensional standard, and required documentation type—are reviewed at inquiry and order confirmation.',
      },
      {
        step: '02',
        title: 'Heat / Batch Identification',
        description:
          'Where provided by the manufacturer and applicable to the product form, heat numbers, lot codes, and grade markings are checked on the physical material.',
      },
      {
        step: '03',
        title: 'Document Correlation & Verification',
        description:
          'Manufacturer Material Test Certificates (MTC) or inspection records are matched against the physical batch markings and ordered specification.',
      },
      {
        step: '04',
        title: 'Dispatch Packaging & Record Handover',
        description:
          'Verified material is packed with clear identification labels, and agreed documentation copies are shared with the customer upon dispatch.',
      },
    ],
    documentationCards: [
      {
        title: 'Material Test Certificates (MTC)',
        body: 'EN 10204 Type 3.1 or manufacturer test certificates are not automatically issued for every stock item; availability depends on the supplied product, manufacturer documentation, and applicable purchase order requirements.',
      },
      {
        title: 'Third-Party & Lab Reports',
        body: 'When an order specifies independent chemical analysis, mechanical testing, PMI, or witnessed inspection, corresponding laboratory or TPI reports are compiled per the agreed inspection plan.',
      },
      {
        title: 'Packing & Identification Records',
        body: 'Commercial invoices, packing lists, item descriptions, sizes, and quantities are prepared to match the dispatched consignment for smooth receiving inspection.',
      },
    ],
  },

  'quality-standards-and-compliance': {
    slug: 'quality-standards-and-compliance',
    h1Prefix: 'Quality Standards &',
    h1Accent: 'Compliance',
    eyebrow: 'PRODUCT SPECIFICATIONS · INDUSTRY CODES',
    seoTitle: 'Quality Standards & Compliance | ASTM, ASME & DIN – Royal Steel',
    seoDescription:
      'Understand how ASTM material specifications and ASME/DIN dimensional standards apply across Royal Steel pipes, flanges, fittings, fasteners, plates, and bars.',
    intro:
      'Industrial metal procurement relies on two complementary sets of standards: dimensional standards defining geometry and pressure ratings, and material specifications defining chemical and mechanical properties.',
    heroImage: aboutFacilityImg,
    heroImageAlt: 'Industrial steel pipes, flanges, and stockyard facility at Royal Steel',
    heroCaption: 'Stocked industrial steel product categories aligned with recognized standards',
    standardsGrid: [
      {
        product: 'Pipes & Tubes',
        dimensional: 'ASME B36.19M, ASME B36.10M',
        materialSpecs: 'ASTM A312, A213, A269, A106, A333, A335, A790, B165, B338',
        note: 'Schedule, seamless/welded construction, and end finish depend on order specification.',
      },
      {
        product: 'Flanges',
        dimensional: 'ASME B16.5, ASME B16.47 (Series A/B), EN 1092-1 / DIN',
        materialSpecs: 'ASTM A182, A105, A350, A694, B564, B381',
        note: 'Pressure class (150#–2500#) and facing (RF, FF, RTJ) supplied per purchase order.',
      },
      {
        product: 'Butt Weld Fittings',
        dimensional: 'ASME B16.9, ASME B16.28, MSS SP-43',
        materialSpecs: 'ASTM A403, A234, A420, A815, B366',
        note: 'Seamless or welded construction matched to pipe schedule and bevel requirements.',
      },
      {
        product: 'Forged Fittings',
        dimensional: 'ASME B16.11, MSS SP-79 / SP-83 / SP-95 / SP-97',
        materialSpecs: 'ASTM A182, A105, A350, B564, B381',
        note: 'Class 2000, 3000, 6000 & 9000 socket-weld or NPT/BSP threaded configurations.',
      },
      {
        product: 'Industrial Fasteners',
        dimensional: 'ASME B18.2.1, B18.2.2, DIN 931 / 933 / 934, ISO 4014 / 4017',
        materialSpecs: 'ASTM A193, A194, A320, A307, F593, F594',
        note: 'Thread series (UNC, UNF, 8UN, Metric) and coatings configured per order.',
      },
      {
        product: 'Sheets, Plates & Bars',
        dimensional: 'ASTM A480/A480M, A20/A20M, A484/A484M',
        materialSpecs: 'ASTM A240, A276, A479, A516, IS 2062, B265, B348',
        note: 'Surface finish (2B, No.1, HR/CR, bright) and tolerances depend on grade and form.',
      },
    ],
    complianceClarification:
      'Listing an industry standard above explains the recognized specification framework for that product category. It does not imply that Royal Steel manufactures every item or that every stock item automatically carries every certification. Conformity to a given standard depends on the specific product grade, manufacturer documentation, inspection scope, and purchase order terms.',
  },
};
