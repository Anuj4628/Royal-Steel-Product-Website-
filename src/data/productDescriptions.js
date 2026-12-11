import { getProductBySlug } from './productMaterials';

/**
 * Product-form engineering specifications & industry standards database.
 * Keeps ASTM product-form standards strictly accurate per product category and material family.
 */

const PRODUCT_FORM_PROFILES = {
  flanges: {
    formNoun: 'Flanges',
    standardsSummary:
      'ASME B16.5 (up to NPS 24), ASME B16.47 Series A & B (NPS 26 and above), ASME B16.48, DIN, and EN 1092-1 subject to customer order',
    specTemplate: (mat) => [
      { label: 'Dimensional Standards', value: 'ASME B16.5, ASME B16.47 (Series A & B), ASME B16.36, DIN / EN 1092-1 (as specified)' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Pressure Class Ratings', value: 'Class 150, 300, 600, 900, 1500 & 2500 / PN6 to PN100 (dependent on flange standard & material)' },
      { label: 'Flange Facings', value: 'Raised Face (RF), Flat Face (FF), Ring-Type Joint (RTJ), Tongue & Groove' },
      { label: 'Manufacturing Method', value: 'Drop forged, ring-rolled, or plate-cut machining depending on NPS size and class' },
      { label: 'Testing & Documentation', value: 'PMI, hydrostatic/dimensional checks, and EN 10204 3.1 MTC arranged per project specification' },
    ],
  },
  'buttweld-fittings': {
    formNoun: 'Butt Weld Fittings',
    standardsSummary:
      'ASME B16.9, ASME B16.28 (short radius elbows & returns), MSS SP-43, and MSS SP-75 where specified',
    specTemplate: (mat) => [
      { label: 'Dimensional Standards', value: 'ASME B16.9, ASME B16.28, MSS SP-43 (thin-wall corrosion-resistant), MSS SP-75' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Wall Thickness Schedules', value: 'SCH 5S, 10S, 10, 20, STD, 40S, 40, XS, 80S, 80, 160 & XXS (schedule matched to pipe)' },
      { label: 'Construction Types', value: 'Seamless formed (smaller/medium bore) and 100% radiographed welded construction (larger bore)' },
      { label: 'End Finish', value: 'Beveled ends (ASME B16.25), plain ends for light wall thickness' },
      { label: 'Testing & Inspection', value: 'Hydrostatic proof basis, radiography on welded joints, and PMI / dimensional inspection per order' },
    ],
  },
  fasteners: {
    formNoun: 'Fasteners',
    standardsSummary:
      'ASME B18.2.1, ASME B18.2.2, DIN 931 / 933 / 934, and ISO 4014 / 4017 dimensional series',
    specTemplate: (mat) => [
      { label: 'Dimensional Standards', value: 'ASME B18.2.1, ASME B18.2.2, DIN 931, DIN 933, DIN 934, DIN 975, ISO 4014 / 4017' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Thread Profiles', value: 'UNC, UNF, UN, 8UN (ASME B1.1), and ISO Metric Coarse / Fine Pitch threads' },
      { label: 'Manufacturing Process', value: 'Cold forged, hot forged, CNC bar-turned, and roll-threaded depending on diameter and alloy' },
      { label: 'Surface Finish Options', value: 'Natural self-finish, PTFE/Xylan coating, hot-dip galvanized, or pickled & passivated per grade' },
      { label: 'Testing & Documentation', value: 'Proof load, tensile, hardness verification, and EN 10204 3.1 certification subject to order' },
    ],
  },
  'pipes-and-tubes': {
    formNoun: 'Pipes & Tubes',
    standardsSummary:
      'ASME B36.19M (stainless schedules) and ASME B36.10M (welded & seamless wrought steel pipe)',
    specTemplate: (mat) => [
      { label: 'Dimensional Standards', value: 'ASME B36.19M, ASME B36.10M, and tube OD/wall BWG tolerances per ASTM specification' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Construction', value: 'Seamless (SMLS), Electric Resistance Welded (ERW), and Electric Fusion Welded (EFW)' },
      { label: 'Wall Thickness / Schedules', value: 'SCH 5S, 10S, 40S, 80S, STD, XS, XXS, or precision BWG / SWG tube gauges' },
      { label: 'End Conditions', value: 'Plain end (PE), beveled end (BE), and threaded/coupled on specified utility pipes' },
      { label: 'Testing & Inspection', value: 'Hydrostatic or non-destructive eddy-current / ultrasonic testing and MTC per ASTM requirements' },
    ],
  },
  'forged-fittings': {
    formNoun: 'Forged Fittings',
    standardsSummary:
      'ASME B16.11 high-pressure socket-weld and NPT/BSP threaded forged pipe fittings',
    specTemplate: (mat) => [
      { label: 'Dimensional Standards', value: 'ASME B16.11, MSS SP-79, MSS SP-83, MSS SP-95, MSS SP-97' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Pressure Classes', value: 'Class 2000, 3000 & 6000 (Threaded) · Class 3000, 6000 & 9000 (Socket Weld)' },
      { label: 'End Connections', value: 'Socket Weld (SW) and Threaded (NPT per ASME B1.20.1 / BSPT)' },
      { label: 'Forms Covered', value: 'Elbows (45°/90°), Tees, Crosses, Full/Half Couplings, Unions, Plugs, Bushings & Bosses' },
      { label: 'Testing & Documentation', value: 'Ultrasonic / MPI on forgings, thread gauging, and EN 10204 3.1 MTC arranged as required' },
    ],
  },
  'sheets-and-plates': {
    formNoun: 'Sheets & Plates',
    standardsSummary:
      'ASTM A480/A480M (flat-rolled stainless) and ASTM A20/A20M (general requirements for pressure-vessel steel plates)',
    specTemplate: (mat) => [
      { label: 'Delivery Standards', value: 'ASTM A480/A480M, ASTM A20/A20M, EN 10029 / EN 10088 tolerance standards' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Product Forms', value: 'Cold-rolled sheets, hot-rolled plates, perforated sheets, chequered plates, and coils/strips' },
      { label: 'Surface Finishes', value: '2B, BA, No. 1 (HRAP), No. 4 Brushed, Hairline, and Mill Scale / Shot-blasted depending on alloy' },
      { label: 'Edges & Supply Condition', value: 'Mill edge or slit/sheared cut-to-size plates; annealed, pickled, or normalized condition' },
      { label: 'Testing & Certification', value: 'Chemical & mechanical verification, UT examination for heavy plates per project specification' },
    ],
  },
  'rods-and-bars': {
    formNoun: 'Rods & Bars',
    standardsSummary:
      'ASTM A484/A484M tolerances for stainless/heat-resisting bars and EN 10278 precision ground shafts',
    specTemplate: (mat) => [
      { label: 'Tolerance Standards', value: 'ASTM A484/A484M, ASTM A29/A29M, DIN 1013 / EN 10278 (h9/h11 bright tolerance on request)' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Available Profiles', value: 'Round Bars, Bright Bars, Hexagonal Bars, Square Bars & Pump Shafting stock' },
      { label: 'Surface Condition', value: 'Hot rolled & annealed, cold drawn, centerless ground, peeled & polished' },
      { label: 'Cut-Length Supply', value: 'Standard random lengths or precision band-saw cut blanks matched to machining billets' },
      { label: 'Testing & Traceability', value: 'Heat-number traceability, ultrasonic bar inspection, and EN 10204 3.1 MTC on request' },
    ],
  },
  'dairy-and-pharma-fittings': {
    formNoun: 'Dairy & Pharma Fittings',
    standardsSummary:
      'ASTM A270, ASME BPE (Bioprocessing Equipment), DIN 11850, SMS 1145, and IDF hygienic union standards',
    specTemplate: (mat) => [
      { label: 'Sanitary Standards', value: 'ASTM A270, ASME BPE, DIN 11850, SMS 1145, ISO 2037 & 3-A Sanitary guidelines' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Hygienic Components', value: 'Tri-clamp ferrules, sanitary bends (45°/90°/180°), concentric/eccentric reducers, tees & SMS unions' },
      { label: 'Internal Surface Polish', value: 'Mechanical polish (ID 180–320 grit) or electropolished finishes dependent on Ra roughness spec' },
      { label: 'End Configurations', value: 'Tri-clamp ferrule ends, orbital butt-weld ends, and hygienic threaded union connections' },
      { label: 'Cleanliness & QC', value: 'Bore smoothness verification, passivation, and PMI identification prior to dispatch' },
    ],
  },
  'flat-bars': {
    formNoun: 'Flat Bars',
    standardsSummary:
      'ASTM A484/A484M flat bar dimensional tolerances and ASTM A6/A6M structural bar tolerances',
    specTemplate: (mat) => [
      { label: 'Tolerance Standards', value: 'ASTM A484/A484M, ASTM A6/A6M, DIN 1017 / EN 10058 rectangular bar profiles' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Manufacturing Routes', value: 'True-mill hot-rolled flat bars, sheared/slit flat stock with deburred edges, or cold-drawn flats' },
      { label: 'Edge Profile Options', value: 'Square mill edge, rounded edge, and precision machined/dressed edges' },
      { label: 'Condition Options', value: 'Solution annealed & pickled, bright drawn, or quenched/tempered for alloy grades' },
      { label: 'Inspection', value: 'Dimensional gauge checks, flatness inspection, and heat-lot documentation per requirement' },
    ],
  },
  rings: {
    formNoun: 'Industrial Rings',
    standardsSummary:
      'Rolled seamless ring forgings and machined blanks conforming to ASME / ASTM forging specifications',
    specTemplate: (mat) => [
      { label: 'Manufacturing Route', value: 'Seamless mandrel-rolled ring forgings, open-die forged blanks, and CNC rough/finish machining' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Cross-Section Geometry', value: 'Rectangular, stepped L/T profiles, flange blanks, bearing races, and manway neck rings' },
      { label: 'Surface Condition', value: 'Proof-machined (black forging allowance removed) or precision finish-turned per drawing' },
      { label: 'Heat Treatment', value: 'Solution annealed, normalized, or quenched & tempered according to base alloy code' },
      { label: 'Non-Destructive Testing', value: '100% ultrasonic testing (UT), hardness testing, and PMI checks subject to customer spec' },
    ],
  },
  circles: {
    formNoun: 'Metal Circles',
    standardsSummary:
      'Blanked, laser-cut, and waterjet-cut circular discs sourced from ASTM A480 / A20 flat-rolled plate stock',
    specTemplate: (mat) => [
      { label: 'Cutting Processes', value: 'Power-press circle blanking, CNC laser cutting, high-definition plasma, and waterjet cutting' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Edge Condition', value: 'Edge-deburred clean cut, chamfered edge, or machined OD blank depending on thickness' },
      { label: 'Surface Finishes', value: '2B, No. 1, BA, matte finish, or PVC-protected polished circle discs' },
      { label: 'Typical Industrial Uses', value: 'Heat-exchanger baffle plates, spectacle blind blanks, pressure vessel dished-end blanks, and covers' },
      { label: 'Quality Verification', value: 'Diameter/thickness dimensional tolerances and heat traceability from base coil/plate' },
    ],
  },
  'ferrule-fittings': {
    formNoun: 'Ferrule Fittings',
    standardsSummary:
      'Precision double-ferrule instrumentation compression fittings compatible with ASTM A213 / A269 seamless tubing',
    specTemplate: (mat) => [
      { label: 'Tube Compatibility', value: 'Fractional (1/8" to 2") & metric (3 mm to 25 mm) instrumentation tubing per ASTM A213 / A269' },
      { label: 'Applicable Material Spec', value: mat.astmSpec },
      { label: 'Connection Styles', value: 'Double-ferrule compression ends paired with NPT, BSPT, BSPP, or SAE parallel threads' },
      { label: 'Fitting Configurations', value: 'Straight unions, male/female connectors, bulkhead unions, 90° elbows, tees & crosses' },
      { label: 'Galling & Seal Design', value: 'Silver-plated or precision hardened back ferrules engineered for repeatable leak-tight make-up' },
      { label: 'Inspection & Testing', value: 'Thread go/no-go gauging, hydrostatic/pneumatic leak proof validation where specified' },
    ],
  },
};

/**
 * Product-specific Material Metadata (ASTM spec + verified grades + rich copy) keyed by
 * (productSlug, materialId) or cleanly derived per product form so standards never leak
 * across pipes, flanges, fittings, and fasteners.
 */
const SPECIFIC_ENTRIES = {
  // ============================== FLANGES ==============================
  'flanges:stainless-steel': {
    heading: 'Stainless Steel Flanges',
    astmSpec: 'ASTM A182 / ASME SA182 (Forged), ASTM A240 / SA240 (Plate Flanges)',
    gradesNote:
      'Forged stainless flange grades under ASTM A182 (note F-prefix denotes forged/rolled flange form vs pipe TP grades).',
    grades: ['F304', 'F304L', 'F304H', 'F316', 'F316L', 'F316Ti', 'F310 / F310S', 'F321', 'F347', 'F410', 'F420'],
    intro:
      'Stainless Steel Flanges manufactured from forged ASTM A182 billets and precision-machined plate rings provide dependable, leak-tight bolted connections across corrosive, clean, and high-temperature process lines.',
    overview:
      'Widely specified in chemical processing, food and pharmaceutical utilities, coastal water handling, and petrochemical units, stainless steel flanges resist scaling, pitting, and intergranular attack while supporting repeated assembly and maintenance.',
    applications: 'Chemical plants, refineries, dairy & pharma utilities, HVAC chillers, marine piping',
  },
  'flanges:carbon-alloy-steel': {
    heading: 'Carbon Steel & Alloy Steel Flanges',
    astmSpec: 'ASTM A105 / A105N, ASTM A350 LF2 / LF3, ASTM A694 (Carbon); ASTM A182 F-Series (Alloy)',
    gradesNote:
      'Includes ambient/high-temperature carbon steel forgings (A105), low-temperature impact-tested forgings (A350), high-yield transmission grades (A694), and chrome-moly alloy forgings (A182).',
    grades: [
      'ASTM A105 / A105N',
      'A350 LF2',
      'A350 LF3',
      'A694 F42',
      'A694 F52',
      'A694 F60',
      'A694 F65',
      'A182 F1',
      'A182 F5',
      'A182 F9',
      'A182 F11',
      'A182 F22',
      'A182 F91',
    ],
    intro:
      'Carbon Steel and Chrome-Moly Alloy Steel Flanges deliver high mechanical strength, thermal creep resistance, and cost-effective pressure containment for steam, hydrocarbon transmission, and heavy utility networks.',
    overview:
      'Standard A105/A105N forgings cover general ambient and elevated temperature piping, while A350 LF2/LF3 handles sub-zero notch toughness service and A182 F11/F22/F91 alloy grades serve high-pressure boiler and refinery headers.',
    applications: 'Power boilers, steam headers, crude oil pipelines, compressor stations, heavy skid piping',
  },
  'flanges:duplex-super-duplex': {
    heading: 'Duplex & Super Duplex Stainless Steel Flanges',
    astmSpec: 'ASTM A182 / ASME SA182 (Ferritic-Austenitic Forgings)',
    gradesNote:
      'Dual-phase forged flange grades combining austenitic corrosion resistance with higher yield strength than standard 300-series stainless steel.',
    grades: [
      'F51 (UNS S31803)',
      'F60 (UNS S32205)',
      'F53 (UNS S32750)',
      'F55 (UNS S32760)',
    ],
    intro:
      'Duplex and Super Duplex Flanges feature a balanced ferrite-austenite microstructure that achieves roughly double the yield strength of standard austenitic grades alongside high PREN pitting resistance.',
    overview:
      'Specifically chosen where chloride stress-corrosion cracking, crevice corrosion, and high system pressures overlap—such as offshore topsides, subsea risers, desalination brine lines, and aggressive pulp-bleach digesters.',
    applications: 'Offshore platforms, desalination RO skids, seawater injection, chemical tankers',
  },
  'flanges:inconel': {
    heading: 'Inconel Flanges',
    astmSpec: 'ASTM B564 / ASME SB564 (Nickel-Alloy Forgings)',
    gradesNote:
      'High-temperature nickel-chromium superalloy forging designations recognized under ASTM B564.',
    grades: [
      'Alloy 600 (N06600)',
      'Alloy 601 (N06601)',
      'Alloy 625 (N06625)',
      'Alloy 718 (N07718)',
      'Alloy 800 (N08800)',
      'Alloy 825 (N08825)',
    ],
    intro:
      'Inconel Nickel-Chromium Alloy Flanges retain structural strength and oxidation stability across severe thermal cycling, carburizing gases, and sour oilfield media.',
    overview:
      'Alloy 625 and Alloy 718 deliver high fatigue strength from cryogenic temperatures up to elevated thermal zones, while Alloy 825 provides reliable defense against sulfuric and phosphoric acid streams.',
    applications: 'Heat-treatment furnaces, flare headers, sour gas wells (NACE), gas turbine exhausts',
  },
  'flanges:monel': {
    heading: 'Monel Flanges',
    astmSpec: 'ASTM B564 / ASME SB564 (Nickel-Copper Alloy Forgings)',
    gradesNote:
      'Forged nickel-copper flange designations per ASTM B564 engineered for marine and reducing-acid environments.',
    grades: ['Monel 400 (UNS N04400)', 'Monel K-500 (UNS N05500)'],
    intro:
      'Monel Flanges combine nickel and copper to resist rapidly flowing seawater, brackish cooling streams, alkalis, and non-oxidizing mineral acids without pitting.',
    overview:
      'Monel 400 offers outstanding weldability and sub-zero toughness, whereas age-hardened Monel K-500 supplies higher mechanical yield strength where compact high-pressure flanged joints are specified.',
    applications: 'Marine seawater intakes, hydrofluoric acid alkylation units, offshore risers, brine heaters',
  },
  'flanges:nickel-alloy': {
    heading: 'Nickel Alloy Flanges',
    astmSpec: 'ASTM B564 / ASME SB564 (Pure Nickel & Nickel-Alloy Forgings)',
    gradesNote:
      'Commercially pure wrought nickel forgings specified under ASTM B564 for caustic and high-purity media.',
    grades: ['Nickel 200 (UNS N02200)', 'Nickel 201 (UNS N02201)'],
    intro:
      'Commercially pure Nickel 200 and low-carbon Nickel 201 Flanges offer virtual immunity to concentrated caustic alkalis across wide temperature ranges.',
    overview:
      'Used where product purity must be preserved free of copper or iron contamination, including caustic soda evaporation, synthetic fiber spinning, and food-grade halogen chemical handling.',
    applications: 'Chlor-alkali evaporators, sodium hydroxide production, synthetic resin reactors',
  },
  'flanges:copper': {
    heading: 'Copper Flanges',
    astmSpec: 'ASTM B61, ASTM B62, ASTM B151, ASTM B171 (Copper & Cupro-Nickel Alloys)',
    gradesNote:
      'Includes copper-nickel forged/machined flanges and cast steam/composition bronze flange standards.',
    grades: [
      'C70600 (90/10 Cu-Ni)',
      'C71500 (70/30 Cu-Ni)',
      'C12200 (DHP Copper)',
      'C11000 (ETP Copper)',
      'ASTM B61 (C92200)',
      'ASTM B62 (C83600)',
    ],
    intro:
      'Copper and Copper-Nickel Alloy Flanges excel in seawater biofouling resistance, thermal conductivity, and low magnetic permeability across marine and heat-exchange loops.',
    overview:
      '90/10 and 70/30 Cu-Ni flanges pair directly with cupro-nickel seawater condenser headers, while ASTM B61/B62 bronze castings support firewater mains and shipboard utility piping.',
    applications: 'Shipbuilding ballast lines, seawater condensers, heat exchangers, HVAC manifolds',
  },
  'flanges:titanium': {
    heading: 'Titanium Flanges',
    astmSpec: 'ASTM B381 / ASME SB381 (Titanium & Titanium Alloy Forgings)',
    gradesNote:
      'Forged titanium flange grades governed by ASTM B381 for corrosive oxidizing and chloride service.',
    grades: [
      'Grade 1 (UNS R50250)',
      'Grade 2 (UNS R50400)',
      'Grade 5 (Ti-6Al-4V)',
      'Grade 7 (UNS R52400)',
      'Grade 12 (UNS R53400)',
    ],
    intro:
      'Titanium Flanges deliver a self-healing passive oxide film that resists wet chlorine, seawater, nitric acid, and hypochlorite solutions at roughly half the weight of steel.',
    overview:
      'Unalloyed Grade 2 is the workhorse across desalination and chemical condensers; palladium-modified Grade 7 extends crevice corrosion immunity into hot reducing acids; Grade 5 provides elevated strength.',
    applications: 'Bleach plants, offshore seawater coolers, PTA chemical reactors, aerospace test rigs',
  },
  'flanges:hastelloy': {
    heading: 'Hastelloy Flanges',
    astmSpec: 'ASTM B564 / ASME SB564 (Nickel-Molybdenum-Chromium Forgings)',
    gradesNote:
      'Superalloy forging designations recognized under ASTM B564 for mixed-acid and severe chemical environments.',
    grades: [
      'C-276 (UNS N10276)',
      'C-22 (UNS N06022)',
      'C-2000 (UNS N06200)',
      'B-2 (UNS N10665)',
      'B-3 (UNS N10675)',
    ],
    intro:
      'Hastelloy Nickel-Molybdenum-Chromium Flanges maintain tight pressure integrity in severe chemical service involving wet chlorine gas, ferric/cupric chlorides, and contaminated mineral acids.',
    overview:
      'Grade C-276 resists carbide grain-boundary precipitation during welding so flanges can enter welded chemical process service directly, while B-2/B-3 serves hot hydrochloric and sulfuric acid lines.',
    applications: 'Flue-gas desulfurization, pharmaceutical reactors, acetic acid units, hazardous waste scrubbers',
  },

  // ========================== BUTTWELD FITTINGS ==========================
  'buttweld-fittings:stainless-steel': {
    heading: 'Stainless Steel Butt Weld Fittings',
    astmSpec: 'ASTM A403 / ASME SA403 (Wrought Austenitic Stainless Pipe Fittings)',
    gradesNote:
      'Wrought pressure fitting grades use the WP-prefix (ASTM A403) matched to stainless pipe metallurgy.',
    grades: ['WP304', 'WP304L', 'WP304H', 'WP316', 'WP316L', 'WP316Ti', 'WP310S', 'WP321', 'WP347'],
    intro:
      'Stainless Steel Butt Weld Pipe Fittings provide smooth internal bore transitions and leak-free welded continuity for corrosion-resistant process piping networks.',
    overview:
      'Formed to ASME B16.9 / MSS SP-43 tolerances, seamless and 100% X-ray tested welded fittings minimize pressure drop across elbows, tees, and reducers while resisting pitting and chemical scaling.',
    applications: 'Process refineries, pharmaceutical piping, food & dairy transport, chemical tank farms',
  },
  'buttweld-fittings:carbon-alloy-steel': {
    heading: 'Carbon Steel & Alloy Steel Butt Weld Fittings',
    astmSpec: 'ASTM A234, ASTM A420 (Low-Temp), ASTM A860 (High-Yield Carbon)',
    gradesNote:
      'Covers A234 moderate/high-temp carbon & Cr-Mo fittings, A420 sub-zero fittings, and A860 pipeline grades.',
    grades: [
      'WPB (A234)',
      'WPC (A234)',
      'WPL6 (A420)',
      'WPL3 (A420)',
      'WPHY 42 / 52 / 60',
      'WP1',
      'WP5',
      'WP9',
      'WP11',
      'WP22',
      'WP91',
    ],
    intro:
      'Carbon and Alloy Steel Butt Weld Fittings deliver structural rigidity and high-temperature strength across high-pressure steam headers, oil transmission lines, and refinery units.',
    overview:
      'Grade WPB matches ASTM A106 Gr. B seamless lines in utility duty; WPL6 handles low-temperature refrigeration; Cr-Mo WP11/WP22/WP91 resist hydrogen attack and thermal creep in power plants.',
    applications: 'Power generation headers, cross-country pipelines, petrochemical heaters, steam distribution',
  },
  'buttweld-fittings:duplex-super-duplex': {
    heading: 'Duplex & Super Duplex Butt Weld Fittings',
    astmSpec: 'ASTM A815 / ASME SA815 (Wrought Ferritic / Austenitic Fittings)',
    gradesNote:
      'Dual-phase wrought fitting UNS designations specified under ASTM A815.',
    grades: ['UNS S31803', 'UNS S32205', 'UNS S32750 (2507)', 'UNS S32760'],
    intro:
      'Duplex and Super Duplex Butt Weld Fittings provide strong mechanical yield performance alongside immunity to chloride stress-corrosion cracking in welded pipeline turns.',
    overview:
      'Supplied in solution-annealed and pickled condition to restore optimum phase balance across formed bends and branch tees used in marine, oilfield, and brine desalination service.',
    applications: 'Subsea manifolds, seawater RO desalination, offshore firewater systems, chemical tankers',
  },
  'buttweld-fittings:high-alloy-steel': {
    heading: 'High Alloy Steel Butt Weld Fittings',
    astmSpec: 'ASTM A403 / ASME SA403 & ASTM B366 (Super-Austenitic / Heat-Resistant Alloys)',
    gradesNote:
      'High-nickel / molybdenum austenitic stainless & iron-nickel alloy fitting designations.',
    grades: ['WP904L (N08904)', 'UNS S31254 (6Mo / WP254)', 'Alloy 20 (WPNI20)', 'WP310H', 'Incoloy 800H'],
    intro:
      'High Alloy Steel Butt Weld Fittings bridge standard stainless steels and nickel superalloys, delivering elevated resistance to sulfuric acid, hot chlorides, and oxidizing heat.',
    overview:
      'Super-austenitic grades such as 904L and 254 SMO resist crevice corrosion in stagnant seawater and acid coolers where 316L reaches its pitting threshold.',
    applications: 'Sulfuric acid absorption, flue gas scrubbers, seawater heat recovery, fertilizer synthesis',
  },
  'buttweld-fittings:inconel': {
    heading: 'Inconel Butt Weld Fittings',
    astmSpec: 'ASTM B366 / ASME SB366 (Wrought Nickel-Alloy Fittings)',
    gradesNote:
      'ASTM B366 wrought fitting designations correspond to Inconel base metallurgy.',
    grades: ['WPNCI (Alloy 600)', 'WPNCMC (Alloy 625)', 'WPNIC (Alloy 800/800H)', 'WPNICMC (Alloy 825)'],
    intro:
      'Inconel Butt Weld Fittings are engineered to maintain dimensional stability and creep strength in high-temperature reformers, flare manifolds, and aggressive acid lines.',
    overview:
      'ASTM B366 fittings such as WPNCMC (Alloy 625) provide strong fatigue life and chloride immunity across continuous welded piping without post-weld cracking.',
    applications: 'Ethylene crackers, sour gas recovery, furnace pigtails, high-temperature exhaust manifolds',
  },
  'buttweld-fittings:monel': {
    heading: 'Monel Butt Weld Fittings',
    astmSpec: 'ASTM B366 / ASME SB366 (Wrought Nickel-Copper Fittings)',
    gradesNote:
      'ASTM B366 Grade WPNC designation covers wrought Monel 400 seamless and welded fittings.',
    grades: ['WPNC (Monel 400 / N04400)'],
    intro:
      'Monel 400 Butt Weld Fittings provide leak-tight welded flow direction changes in seawater cooling circuits, caustic tanks, and hydrofluoric acid alkylation piping.',
    overview:
      'Formed to ASME B16.9 schedules with pickled oxide-free bevels, WPNC elbows and tees preserve uniform corrosion defense across marine splash and submerged piping runs.',
    applications: 'Marine seawater risers, HF alkylation reactors, brine concentrators, caustic lines',
  },
  'buttweld-fittings:nickel-alloy': {
    heading: 'Nickel Alloy Butt Weld Fittings',
    astmSpec: 'ASTM B366 / ASME SB366 (Wrought Unalloyed Nickel Fittings)',
    gradesNote:
      'Commercially pure wrought nickel butt weld fitting grades specified under ASTM B366.',
    grades: ['WPN (Nickel 200 / N02200)', 'WPNL (Nickel 201 / N02201)'],
    intro:
      'Nickel Alloy Butt Weld Fittings resist hot concentrated sodium and potassium hydroxide solutions while keeping sensitive chemical process media free of metallic contamination.',
    overview:
      'Low-carbon Grade WPNL prevents intergranular graphitization when operated continuously above 315 °C in caustic evaporator and synthetic polymer manifolds.',
    applications: 'Caustic soda concentration, fine chemical synthesis, food hydrogenation piping',
  },
  'buttweld-fittings:exotic-alloys': {
    heading: 'Exotic Alloys Butt Weld Fittings',
    astmSpec: 'ASTM B366 (Nickel-Molybdenum-Cr) & ASTM B363 (Wrought Titanium Fittings)',
    gradesNote:
      'Exotic corrosion-resistant alloy fitting grades under ASTM B366 and ASTM B363.',
    grades: ['WPHC276 (C-276)', 'WPHC22 (C-22)', 'WPHB2 (Alloy B-2)', 'WPHB3 (Alloy B-3)', 'WPT2 (Titanium Gr. 2)', 'WPT7 (Titanium Gr. 7)'],
    intro:
      'Exotic Alloy Butt Weld Fittings serve the most severe chemical process streams where mixed oxidizing-reducing acids, wet halogens, or hot brines rapidly attack conventional alloys.',
    overview:
      'Covering Hastelloy C-276/C-22 under ASTM B366 and Titanium WPT grades under ASTM B363, these specialty fittings deliver long service intervals in high-risk chemical loops.',
    applications: 'Pharmaceutical API reactors, wet chlorine headers, acid pickling systems, geothermal brine',
  },

  // ============================ FASTENERS ============================
  'fasteners:stainless-steel': {
    heading: 'Stainless Steel Fasteners',
    astmSpec: 'ASTM A193 / A194, ASTM A320, ASTM F593 / F594, ISO 3506',
    gradesNote:
      'Pressure-bolting classes (B8, B8M, B6) under ASTM A193/A194 and commercial property classes under ISO 3506.',
    grades: [
      'A193 B8 (304)',
      'A193 B8M (316)',
      'A193 B8C (347)',
      'A193 B8T (321)',
      'A193 B6 (410)',
      'A194 Gr. 8 / 8M',
      'ISO A2-70',
      'ISO A4-70 / A4-80',
    ],
    intro:
      'Stainless Steel Fasteners provide dependable clamping tension and clean atmospheric corrosion resistance for flanged pipe joints, process machinery, and coastal structures.',
    overview:
      'Available in solution-annealed Class 1 and strain-hardened Class 2 tensile conditions under ASTM A193 alongside cold-forged A2-70 / A4-70 metric hardware for plant-wide maintenance.',
    applications: 'Flange stud bolting, food & pharma machinery, coastal infrastructure, pump housings',
  },
  'fasteners:carbon-alloy-steel': {
    heading: 'Carbon Steel & Alloy Steel Fasteners',
    astmSpec: 'ASTM A193 / A194 (High-Temp), ASTM A320 (Low-Temp), ASTM A307 / SAE J429',
    gradesNote:
      'Cr-Mo alloy pressure-bolting studs (B7/B16), low-temperature impact studs (L7), matching heavy hex nuts (2H/4/7), and structural bolts.',
    grades: [
      'A193 B7',
      'A193 B7M',
      'A193 B16',
      'A194 Gr. 2H',
      'A194 Gr. 7 / Gr. 4',
      'A320 L7 / L7M',
      'A307 Gr. A / B',
      'Class 8.8 / 10.9',
    ],
    intro:
      'Carbon and Cr-Mo Alloy Steel Fasteners—anchored by ASTM A193 Grade B7 studs and A194 Grade 2H heavy hex nuts—deliver high tensile clamping loads for industrial pressure vessels and flanges.',
    overview:
      'Quenched and tempered B7/B16 studs sustain preload across elevated thermal cycles, while Charpy impact-tested A320 L7 prevents brittle joint failure in cryogenic and cold-climate service.',
    applications: 'Refinery flange joints, steam turbines, pressure vessel closures, structural steelwork',
  },
  'fasteners:duplex-super-duplex': {
    heading: 'Duplex & Super Duplex Fasteners',
    astmSpec: 'ASTM A182 / A276 / A479 Bar-Stock & Machined Bolting',
    gradesNote:
      'Dual-phase stainless grades machined or forged for high-strength offshore and subsea bolting.',
    grades: ['UNS S31803 (2205)', 'UNS S32205', 'UNS S32750 (2507)', 'UNS S32760'],
    intro:
      'Duplex and Super Duplex Fasteners pair high tensile proof strength with robust resistance to crevice corrosion, hydrogen embrittlement, and saltwater spray.',
    overview:
      'Engineered to pair cleanly with Duplex and Super Duplex flanges without galvanic mismatch in subsea valve bonnets, desalination frames, and offshore splash zones.',
    applications: 'Offshore topside bolting, subsea christmas trees, SWRO membrane housings, marine shafts',
  },
  'fasteners:inconel': {
    heading: 'Inconel Fasteners',
    astmSpec: 'ASTM F467 / F468 & AMS / ASTM B166 / B446 / B637 Bar-Turned Fasteners',
    gradesNote:
      'Nickel-chromium superalloy fasteners designed for oxidation resistance and high-heat stress relaxation immunity.',
    grades: ['Inconel 600 (N06600)', 'Inconel 625 (N06625)', 'Inconel 718 (N07718)', 'Inconel 825 (N08825)'],
    intro:
      'Inconel Superalloy Fasteners maintain preload stability at temperatures where standard alloy steel B7 studs experience rapid stress relaxation and oxidation scaling.',
    overview:
      'Precipitation-hardened Inconel 718 and solid-solution Inconel 625 bolts withstand severe vibration, hot exhaust gases, and sour H2S environments.',
    applications: 'Gas turbines, exhaust manifolds, aerospace test assemblies, sour oilfield valves',
  },
  'fasteners:monel': {
    heading: 'Monel Fasteners',
    astmSpec: 'ASTM F467 (Nuts), ASTM F468 (Bolts/Studs) — Alloy 400 & K-500',
    gradesNote:
      'Nonferrous marine & chemical nickel-copper bolting grades per ASTM F467 / F468.',
    grades: ['Monel 400 (UNS N04400)', 'Monel K-500 (UNS N05500)'],
    intro:
      'Monel Fasteners deliver long-term structural clamping under continuous seawater immersion, coastal salt mist, and reducing acid service.',
    overview:
      'Age-hardened Monel K-500 achieves significantly higher tensile strength than Monel 400 while maintaining low magnetic permeability and immunity to marine stress corrosion.',
    applications: 'Submarine & naval hardware, pump flanges, desalination vessels, chemical agitators',
  },
  'fasteners:nickel-alloy': {
    heading: 'Nickel Alloy Fasteners',
    astmSpec: 'ASTM B160 / ASTM F467 / F468 (Nickel 200 / 201 Bolting)',
    gradesNote:
      'Commercially pure nickel fastener grades machined for caustic alkali and chemical stability.',
    grades: ['Nickel 200 (UNS N02200)', 'Nickel 201 (UNS N02201)'],
    intro:
      'Commercially pure Nickel 200 and Nickel 201 Fasteners maintain mechanical fastening reliability inside caustic soda evaporators and halogen process enclosures.',
    overview:
      'Used inside process internals where standard stainless hardware risks caustic embrittlement or copper contamination.',
    applications: 'Caustic recovery assemblies, chemical reactor internals, electrical switchgear',
  },
  'fasteners:titanium': {
    heading: 'Titanium Fasteners',
    astmSpec: 'ASTM F467 / F468, ASTM B348 (Bar-Turned Aerospace & Marine Grades)',
    gradesNote:
      'Lightweight, high-strength titanium fastener alloys covered under ASTM F467 / F468 and B348.',
    grades: ['Grade 2 (UNS R50400)', 'Grade 5 (Ti-6Al-4V / R56400)', 'Grade 7 (UNS R52400)'],
    intro:
      'Titanium Fasteners offer high tensile strength-to-weight efficiency, low thermal expansion, and immunity to seawater, wet chlorine, and bodily fluids.',
    overview:
      'Grade 5 (Ti-6Al-4V) suits high-stress dynamic assemblies and aerospace tooling, whereas commercially pure Grade 2 handles chemical tanks and anodizing racks.',
    applications: 'Marine subsea sensors, anodizing jigs, chemical condensers, motorsports & aerospace',
  },
  'fasteners:hastelloy': {
    heading: 'Hastelloy Fasteners',
    astmSpec: 'ASTM F467 / F468 & ASTM B574 Bar-Turned Superalloy Bolting',
    gradesNote:
      'Severe-service nickel-molybdenum-chromium fastener alloys specified under ASTM B574 / F468.',
    grades: ['C-276 (UNS N10276)', 'C-22 (UNS N06022)', 'B-2 (UNS N10665)', 'B-3 (UNS N10675)'],
    intro:
      'Hastelloy Fasteners prevent localized pitting and stress-corrosion fracture on internal chemical trays, reactor nozzles, and wet-gas scrubber internals.',
    overview:
      'Manufactured from solid solution-annealed bar stock with precision cut or rolled threads to resist seizing across hot mineral acid environments.',
    applications: 'Scrubber internals, reactor baffles, acid neutralization skids, pharma mixers',
  },
};

/**
 * Fallback technical specification & grade profiles for the remaining 9 product categories
 * keyed cleanly by (productSlug, materialId) so every Explore link renders accurate ASTM product-form data.
 */
const FAMILY_DEFAULTS = {
  'pipes-and-tubes': {
    'stainless-steel': {
      astmSpec: 'ASTM A312, A358 (Pipes); ASTM A213, A269, A249 (Tubes)',
      grades: ['TP304', 'TP304L', 'TP316', 'TP316L', 'TP310S', 'TP321', 'TP347'],
      intro:
        'Seamless and welded Stainless Steel Pipes and Tubes engineered for hygienic transport, chemical process lines, and heat-exchanger bundles.',
    },
    'carbon-alloy-steel': {
      astmSpec: 'ASTM A106, A53, A333 (Carbon); ASTM A335 P-Series, A213 T-Series (Alloy)',
      grades: ['A106 Gr. B', 'A106 Gr. C', 'A333 Gr. 6', 'API 5L Gr. B', 'A335 P5', 'A335 P11', 'A335 P22', 'A335 P91', 'A213 T11 / T22'],
      intro:
        'Carbon and Chrome-Moly Alloy Steel Pipes designed for elevated boiler pressures, refinery steam distribution, and mechanical pipelines.',
    },
    'duplex-super-duplex': {
      astmSpec: 'ASTM A790 (Pipes) & ASTM A789 (Tubes)',
      grades: ['UNS S31803 (2205)', 'UNS S32205', 'UNS S32750 (2507)', 'UNS S32760'],
      intro:
        'Ferritic-Austenitic Duplex and Super Duplex Pipes combining high pressure rating capability with chloride corrosion protection.',
    },
    monel: {
      astmSpec: 'ASTM B165 (Seamless Pipe/Tube) & ASTM B163 (Condenser Tubes)',
      grades: ['Monel 400 (UNS N04400)'],
      intro:
        'Monel Nickel-Copper Seamless Pipes and Condenser Tubes trusted across marine seawater cooling, brine heaters, and chemical processing.',
    },
    'nickel-alloy': {
      astmSpec: 'ASTM B161 (Seamless), ASTM B163 (Condenser Tube), ASTM B725 (Welded)',
      grades: ['Nickel 200 (UNS N02200)', 'Nickel 201 (UNS N02201)'],
      intro:
        'Commercially pure Nickel 200 and low-carbon Nickel 201 Pipes built for hot caustic alkalis and high-purity synthetic processing.',
    },
    aluminium: {
      astmSpec: 'ASTM B210 (Drawn Tubes), ASTM B241 (Extruded Seamless Pipe & Tube)',
      grades: ['6061-T6', '6063-T5 / T6', '5052', '5083', '6082'],
      intro:
        'Lightweight extruded and drawn Aluminium Pipes and Structural Tubes combining natural atmospheric corrosion resistance with clean machinability.',
    },
    titanium: {
      astmSpec: 'ASTM B337 / B861 (Pipe) & ASTM B338 (Seamless/Welded Heat-Exchanger Tubes)',
      grades: ['Grade 1', 'Grade 2', 'Grade 5 (Ti-6Al-4V)', 'Grade 7', 'Grade 12'],
      intro:
        'Thin-wall seamless and welded Titanium Tubes specifically engineered for surface condensers, MSF desalination units, and seawater cooling.',
    },
  },
  'forged-fittings': {
    'stainless-steel': {
      astmSpec: 'ASTM A182 / ASME SA182 (Forged High-Pressure Pipe Fittings)',
      grades: ['F304', 'F304L', 'F316', 'F316L', 'F310S', 'F321', 'F347'],
    },
    'carbon-alloy-steel': {
      astmSpec: 'ASTM A105, ASTM A350 LF2, ASTM A182 F-Series',
      grades: ['ASTM A105', 'A350 LF2', 'A182 F5', 'A182 F9', 'A182 F11', 'A182 F22', 'A182 F91'],
    },
    'duplex-super-duplex': {
      astmSpec: 'ASTM A182 / ASME SA182',
      grades: ['F51 (S31803)', 'F60 (S32205)', 'F53 (S32750)', 'F55 (S32760)'],
    },
    inconel: {
      astmSpec: 'ASTM B564 / ASME SB564',
      grades: ['Alloy 600 (N06600)', 'Alloy 625 (N06625)', 'Alloy 718 (N07718)', 'Alloy 825 (N08825)'],
    },
    monel: {
      astmSpec: 'ASTM B564 / ASME SB564',
      grades: ['Monel 400 (N04400)', 'Monel K-500 (N05500)'],
    },
    'nickel-alloy': {
      astmSpec: 'ASTM B564 / ASME SB564',
      grades: ['Nickel 200 (N02200)', 'Nickel 201 (N02201)'],
    },
    copper: {
      astmSpec: 'ASTM B61, ASTM B62, ASME B16.11 Cupro-Nickel Machining',
      grades: ['C70600 (90/10 Cu-Ni)', 'C71500 (70/30 Cu-Ni)', 'C12200', 'ASTM B62 Bronze'],
    },
    titanium: {
      astmSpec: 'ASTM B381 / ASME SB381',
      grades: ['Grade 2 (R50400)', 'Grade 5 (Ti-6Al-4V)', 'Grade 7 (R52400)'],
    },
    'exotic-alloys': {
      astmSpec: 'ASTM B564 & ASTM A182 Super-Austenitic Forgings',
      grades: ['Hastelloy C-276 (N10276)', 'Hastelloy C-22 (N06022)', 'Alloy 20 (N08020)', 'F44 (S31254)'],
    },
  },
  'sheets-and-plates': {
    'stainless-steel': {
      astmSpec: 'ASTM A240 / ASME SA240',
      grades: ['304', '304L', '316', '316L', '310 / 310S', '321', '410', '420'],
    },
    'carbon-alloy-steel': {
      astmSpec: 'ASTM A516, ASTM A36, IS 2062 (Carbon); ASTM A387 Cr-Mo (Alloy)',
      grades: ['A516 Gr. 60', 'A516 Gr. 70', 'ASTM A36', 'A387 Gr. 11', 'A387 Gr. 22', 'A387 Gr. 91'],
    },
    'duplex-super-duplex': {
      astmSpec: 'ASTM A240 / ASME SA240',
      grades: ['UNS S31803 (2205)', 'UNS S32205', 'UNS S32750 (2507)', 'UNS S32760'],
    },
    'nickel-alloy': {
      astmSpec: 'ASTM B162 (Nickel), B127 (Monel), B168 (Inconel 600), B443 (Inconel 625)',
      grades: ['Nickel 200', 'Nickel 201', 'Monel 400', 'Inconel 600', 'Inconel 625', 'Hastelloy C-276'],
    },
    titanium: {
      astmSpec: 'ASTM B265 / ASME SB265',
      grades: ['Grade 1', 'Grade 2', 'Grade 5 (Ti-6Al-4V)', 'Grade 7', 'Grade 12'],
    },
  },
  'rods-and-bars': {
    'stainless-steel': {
      astmSpec: 'ASTM A276 & ASTM A479',
      grades: ['304', '304L', '316', '316L', '310S', '321', '410', '420', '17-4PH'],
    },
    'carbon-alloy-steel': {
      astmSpec: 'ASTM A105, ASTM A36, AISI / SAE Bar Standards (EN-Series)',
      grades: ['AISI 1018', 'EN8 / C45', 'EN19 / 4140', 'EN24 / 4340', 'ASTM A193 B7 Bar', 'A182 F11 / F22 Bar'],
    },
    'duplex-super-duplex': {
      astmSpec: 'ASTM A276 & ASTM A479',
      grades: ['UNS S31803', 'UNS S32205', 'UNS S32750', 'UNS S32760'],
    },
    inconel: {
      astmSpec: 'ASTM B166, B446 & B637',
      grades: ['Inconel 600', 'Inconel 601', 'Inconel 625', 'Inconel 718', 'Inconel 825'],
    },
    monel: {
      astmSpec: 'ASTM B164 & ASTM B865 (K-500)',
      grades: ['Monel 400 (N04400)', 'Monel R-405', 'Monel K-500 (N05500)'],
    },
    copper: {
      astmSpec: 'ASTM B187 (Copper Busbar & Rod), ASTM B150 (Aluminium Bronze), ASTM B151 (Cu-Ni)',
      grades: ['C11000 (ETP Copper)', 'C12200', 'C70600 (90/10 Cu-Ni)', 'C71500 (70/30 Cu-Ni)'],
    },
    titanium: {
      astmSpec: 'ASTM B348 / ASME SB348',
      grades: ['Grade 1', 'Grade 2', 'Grade 5 (Ti-6Al-4V)', 'Grade 7'],
    },
    hastelloy: {
      astmSpec: 'ASTM B574 / ASME SB574',
      grades: ['C-276 (N10276)', 'C-22 (N06022)', 'B-2 (N10665)', 'B-3 (N10675)'],
    },
  },
  'dairy-and-pharma-fittings': {
    'stainless-steel': {
      astmSpec: 'ASTM A270 / ASME BPE / DIN 11850 / 3-A Sanitary',
      grades: ['TP304', 'TP304L', 'TP316', 'TP316L (BPE)'],
    },
    'carbon-alloy-steel': {
      astmSpec: 'ASTM A234 / Utility Jacket & Auxiliary Steam Headers',
      grades: ['WPB Utility', 'WP11', 'A36 / A105 Auxiliary'],
    },
    'duplex-super-duplex': {
      astmSpec: 'ASTM A790 / A815 Hygienic & CIP Line Components',
      grades: ['UNS S31803 (2205)', 'UNS S32205', 'UNS S32750'],
    },
    'high-alloy-steel': {
      astmSpec: 'ASTM A403 / ASTM B462 (High-Corrosion Pharma Skids)',
      grades: ['904L (N08904)', 'UNS S31254 (6Mo)', 'Alloy 20 (N08020)'],
    },
    'nickel-alloy': {
      astmSpec: 'ASTM B160 / B366 Sanitary Specialty Components',
      grades: ['Nickel 200 (N02200)', 'Nickel 201 (N02201)'],
    },
    titanium: {
      astmSpec: 'ASTM B338 / B363 Sterile Corrosion-Proof Tubing & Bends',
      grades: ['Grade 2 (R50400)', 'Grade 7 (R52400)'],
    },
    'exotic-alloys': {
      astmSpec: 'ASTM B366 / B574 Pharma Active-Ingredient Alloys',
      grades: ['Hastelloy C-276', 'Hastelloy C-22', 'Inconel 625'],
    },
  },
  'flat-bars': {
    'stainless-steel': {
      astmSpec: 'ASTM A276, A479 & A484 Flat Bar Tolerances',
      grades: ['304', '304L', '316', '316L', '310', '410', '420'],
    },
    'carbon-alloy-steel': {
      astmSpec: 'ASTM A36, IS 2062 & AISI Alloy Bar Specs',
      grades: ['ASTM A36', 'AISI 1018', 'IS 2062 E250', 'EN8 / C45', 'EN19 / 4140'],
    },
    'duplex-super-duplex': {
      astmSpec: 'ASTM A240 / A276 Flat & Slit Structural Stock',
      grades: ['UNS S31803', 'UNS S32205', 'UNS S32750', 'UNS S32760'],
    },
    'high-alloy-steel': {
      astmSpec: 'ASTM A240 / ASTM A276 High-Alloy Flat Stock',
      grades: ['310S', '321', '904L', 'S31254 (254 SMO)'],
    },
    'nickel-alloy': {
      astmSpec: 'ASTM B160 (Nickel), B166 (Inconel), B164 (Monel)',
      grades: ['Nickel 200', 'Nickel 201', 'Monel 400', 'Inconel 600', 'Inconel 625'],
    },
    titanium: {
      astmSpec: 'ASTM B265 / B348 Titanium Flat Stock',
      grades: ['Grade 1', 'Grade 2', 'Grade 5 (Ti-6Al-4V)'],
    },
    'exotic-alloys': {
      astmSpec: 'ASTM B575 / B574 Exotic Superalloy Flat Bars',
      grades: ['Hastelloy C-276', 'Hastelloy C-22', 'Inconel 718'],
    },
  },
  rings: {
    'stainless-steel': {
      astmSpec: 'ASTM A182 / A240 Seamless Rolled & Plate-Cut Rings',
      grades: ['F304 / 304L', 'F316 / 316L', 'F310S', 'F321', 'F347', '410'],
    },
    'carbon-alloy-steel': {
      astmSpec: 'ASTM A105, A350 LF2, A516 & A182 Cr-Mo Rolled Rings',
      grades: ['ASTM A105', 'A350 LF2', 'A516 Gr. 70', '4140 / F11', 'F22'],
    },
    'duplex-super-duplex': {
      astmSpec: 'ASTM A182 / ASME SA182 Forged & Rolled Rings',
      grades: ['F51 (S31803)', 'F60 (S32205)', 'F53 (S32750)', 'F55 (S32760)'],
    },
    'nickel-alloy': {
      astmSpec: 'ASTM B564 / B160 Nickel Alloy Ring Forgings',
      grades: ['Nickel 200', 'Nickel 201', 'Inconel 625', 'Inconel 718', 'Monel 400'],
    },
    titanium: {
      astmSpec: 'ASTM B381 / B265 Forged & Ring-Rolled Titanium',
      grades: ['Grade 2', 'Grade 5 (Ti-6Al-4V)', 'Grade 7'],
    },
    'exotic-alloys': {
      astmSpec: 'ASTM B564 Superalloy Seamless Rings',
      grades: ['Hastelloy C-276', 'Hastelloy C-22', 'Alloy 20', '904L'],
    },
  },
  circles: {
    'stainless-steel': {
      astmSpec: 'ASTM A240 / ASTM A480 Precision Blanks & Circles',
      grades: ['304', '304L', '316', '316L', '310S', '410', '430'],
    },
    'carbon-alloy-steel': {
      astmSpec: 'ASTM A516, A36 & A387 Heavy Plate Circles',
      grades: ['ASTM A36', 'A516 Gr. 60', 'A516 Gr. 70', 'A387 Gr. 11', 'A387 Gr. 22'],
    },
    'duplex-super-duplex': {
      astmSpec: 'ASTM A240 / ASME SA240 Duplex Plate Discs',
      grades: ['UNS S31803', 'UNS S32205', 'UNS S32750', 'UNS S32760'],
    },
    'high-alloy-steel': {
      astmSpec: 'ASTM A240 High-Alloy Plate Circles',
      grades: ['310S', '321', '904L', 'S31254'],
    },
    'nickel-alloy': {
      astmSpec: 'ASTM B162 (Nickel), B127 (Monel), B168 / B443 (Inconel)',
      grades: ['Nickel 200', 'Nickel 201', 'Monel 400', 'Inconel 600', 'Inconel 625'],
    },
    titanium: {
      astmSpec: 'ASTM B265 Cut Titanium Discs & Blanks',
      grades: ['Grade 1', 'Grade 2', 'Grade 5 (Ti-6Al-4V)', 'Grade 7'],
    },
    'exotic-alloys': {
      astmSpec: 'ASTM B575 / B463 Exotic Alloy Circles',
      grades: ['Hastelloy C-276', 'Hastelloy C-22', 'Alloy 20'],
    },
  },
  'ferrule-fittings': {
    'stainless-steel': {
      astmSpec: 'ASTM A479 / A276 / A182 Precision Instrumentation Bar & Forgings',
      grades: ['SS 316', 'SS 316L', 'SS 304', 'SS 304L', 'SS 321'],
    },
    'carbon-alloy-steel': {
      astmSpec: 'ASTM A108 / A105 / A182 Instrumentation Bar Stock',
      grades: ['A105', 'AISI 12L14 / 1018', 'A350 LF2', 'A182 F11'],
    },
    'duplex-super-duplex': {
      astmSpec: 'ASTM A479 / A276 Offshore Instrumentation Stock',
      grades: ['UNS S31803 (2205)', 'UNS S32205', 'UNS S32750 (2507)', 'UNS S32760'],
    },
    'high-alloy-steel': {
      astmSpec: 'ASTM A479 / B473 Super-Austenitic Bar Stock',
      grades: ['6Mo (S31254)', '904L (N08904)', 'Alloy 20 (N08020)'],
    },
    'nickel-alloy': {
      astmSpec: 'ASTM B160 (Nickel), B164 (Monel), B166 (Inconel)',
      grades: ['Nickel 200', 'Monel 400', 'Inconel 600', 'Inconel 625', 'Incoloy 825'],
    },
    titanium: {
      astmSpec: 'ASTM B348 Titanium Instrumentation Bar Stock',
      grades: ['Grade 2 (R50400)', 'Grade 5 (Ti-6Al-4V)'],
    },
    'exotic-alloys': {
      astmSpec: 'ASTM B574 Severe-Media Instrumentation Stock',
      grades: ['Hastelloy C-276 (N10276)', 'Hastelloy C-22 (N06022)'],
    },
  },
};

export function getProductDescriptionEntry(productSlug, materialSlug) {
  const product = getProductBySlug(productSlug);
  const material =
    product.materials.find((m) => m.id === materialSlug) || product.materials[0];

  const formProfile =
    PRODUCT_FORM_PROFILES[product.slug] || PRODUCT_FORM_PROFILES.flanges;
  const specificKey = `${product.slug}:${material.id}`;
  const specific = SPECIFIC_ENTRIES[specificKey];
  const fallback = FAMILY_DEFAULTS[product.slug]?.[material.id];

  const heading =
    specific?.heading || `${material.name} ${formProfile.formNoun}`;
  const astmSpec =
    specific?.astmSpec ||
    fallback?.astmSpec ||
    'Applicable ASTM / ASME material standards per project inquiry';
  const grades =
    specific?.grades ||
    fallback?.grades ||
    ['Grade options confirmed per inquiry'];
  const gradesNote =
    specific?.gradesNote ||
    `Standard industry-recognized ${material.name} grade designations for ${formProfile.formNoun.toLowerCase()}. Exact inventory availability and certification are confirmed against your enquiry.`;
  const intro =
    specific?.intro ||
    fallback?.intro ||
    `${heading} engineered for dependable performance across industrial, process, and structural installations requiring verified ${material.name.toLowerCase()} metallurgy.`;
  const overview =
    specific?.overview ||
    `${material.description} Supplied with dimensional conformance to ${formProfile.standardsSummary}, allowing straightforward integration with matching pipelines, pressure vessels, and OEM skids.`;
  const applications =
    specific?.applications ||
    'Petrochemical & refinery utilities, power generation, process engineering, and heavy industrial fabrication';

  return {
    product,
    material,
    heading,
    astmSpec,
    grades,
    gradesNote,
    intro,
    overview,
    applications,
    specs: formProfile.specTemplate({ astmSpec }),
  };
}
