import { getProductDescriptionEntry } from './productDescriptions';
import { getProductTypesForMaterial } from './productTypes';
import {
  getGradeSeoUrl,
  getMaterialSeoUrl,
  getTypeSeoUrl,
} from '../utils/seoRoutes';

const TYPE_CATALOG = {
  // ======================= 14 FLANGE TYPES =======================
  'weld-neck-flange': {
    geometryPurpose:
      'Features a long, smoothly tapered hub transitioning directly into the matching pipe wall thickness and butt-welded inline with the pipeline.',
    designAdvantage:
      'Transfers mechanical stress evenly through the tapered hub into the pipe, minimizing stress concentration at the flange base under cyclic pressure, thermal expansion, and bending.',
    configurations: 'Standard bore matched to SCH 5S through XXS pipe; Raised Face (RF), Flat Face (FF), and Ring-Type Joint (RTJ) facings.',
    dimensionalStandards: 'ASME B16.5 (NPS 1/2 to NPS 24), ASME B16.47 Series A & B (NPS 26+), EN 1092-1 Type 11.',
    pressureScope: 'ASME Class 150, 300, 400, 600, 900, 1500 & 2500 / DIN PN ratings (dependent on material temperature curve).',
    applications: 'High-pressure steam headers, refinery hydroprocessing lines, sub-zero cryogenic runs, offshore risers, and high-vibration compressor piping.',
    inspection: 'Full-penetration butt weld allows 100% radiographic or ultrasonic weld inspection in the field alongside dimensional bore/bevel checks.',
    sources: ['ASME B16.5 / B16.47', 'ASTM A182 / A105 / A350 / B564'],
  },
  'slip-on-flange': {
    geometryPurpose:
      'Machined with a slightly larger inside bore than the pipe outer diameter so the pipe slides inside the hub prior to double fillet welding.',
    designAdvantage:
      'Permits faster fit-up and alignment compared to butt-welded neck flanges since pipe length tolerance is slightly more forgiving during field erection.',
    configurations: 'Double fillet welded (internal and external sealing welds); available in Raised Face (RF) and Flat Face (FF) facings.',
    dimensionalStandards: 'ASME B16.5 (NPS 1/2 to NPS 24), EN 1092-1 Type 01 / Type 12, DIN 2576 / 2527.',
    pressureScope: 'Typically Class 150 to Class 1500 under ASME B16.5; lower fatigue endurance (~1/3 of Weld Neck under cyclic loads) limits extreme high-pressure duty.',
    applications: 'Utility cooling water lines, low/medium pressure plant air, firewater ring mains, HVAC chillers, and general non-cyclic piping.',
    inspection: 'Fillet weld visual & liquid penetrant examination (PT/MT) alongside facing finish and PCD bolt-hole checks.',
    sources: ['ASME B16.5', 'Wermac / Piping Reference Guidelines'],
  },
  'blind-flange': {
    geometryPurpose:
      'Solid circular forged or plate-machined disc engineered without a central bore, featuring standard perimeter bolt holes for bolted closure.',
    designAdvantage:
      'Provides positive, bolted sealing of open pipe ends, valve outlets, and vessel manways while accommodating high internal pressure bending stresses.',
    configurations: 'Solid circular disc with Raised Face (RF), Flat Face (FF), or RTJ groove; optional drilled/tapped drain or vent port.',
    dimensionalStandards: 'ASME B16.5 (NPS 1/2 to NPS 24), ASME B16.47 (NPS 26+), EN 1092-1 Type 05.',
    pressureScope: 'Class 150 through Class 2500; rated to full pressure-temperature schedule of its parent flange standard.',
    applications: 'Future pipeline expansion tie-ins, hydrostatic test boundaries, pressure vessel inspection ports, and branch closures.',
    inspection: 'Flatness across gasket sealing surface, ultrasonic plate/forging examination, and bolt-circle concentricity checks.',
    sources: ['ASME B16.5 / B16.47'],
  },
  'socket-weld-flange': {
    geometryPurpose:
      'Machined with a recessed counter-bore (socket) on the hub face into which plain-end small-bore pipe inserts cleanly before an external fillet weld.',
    designAdvantage:
      'Maintains smooth internal flow continuity when fitted carefully with the required ~1.6 mm thermal expansion gap and internal bevel alignment.',
    configurations: 'Internal socket counter-bore matched to pipe OD schedules; single external fillet weld around the hub shoulder.',
    dimensionalStandards: 'ASME B16.5 (primarily small-bore piping from NPS 1/2 through NPS 3 depending on class).',
    pressureScope: 'High-pressure small-bore Class 150 through Class 1500 (avoid stagnant crevice exposure in corrosive chloride fluids).',
    applications: 'Instrument drain manifolds, hydraulic control headers, small-bore high-pressure steam drains, and skid utilities.',
    inspection: 'Socket depth/bore gauging, liquid penetrant inspection of the external fillet weld, and bolt-circle verification.',
    sources: ['ASME B16.5'],
  },
  'threaded-flange': {
    geometryPurpose:
      'Internal bore machined with precision tapered pipe threads permitting direct mechanical screw-on attachment without arc welding.',
    designAdvantage:
      'Enables mechanical assembly in hazardous explosive zones, hot-work-prohibited refinery units, and lined piping where welding is impractical.',
    configurations: 'ASME B1.20.1 Tapered Pipe Threads (NPT) or BSP/BSPT threads; Raised Face or Flat Face styles.',
    dimensionalStandards: 'ASME B16.5 (NPS 1/2 to NPS 24, commonly small-to-medium utility bores), ASME B1.20.1 threading.',
    pressureScope: 'Best suited for ambient/moderate temperatures and non-cyclic low-to-medium pressure lines where seal welding is unnecessary.',
    applications: 'Compressed air headers, water/fire protection mains, explosive chemical areas prohibited from welding, and temporary utility tie-ins.',
    inspection: 'Thread plug/ring go & no-go gauging per ASME B1.20.1 alongside flange facing finish checks.',
    sources: ['ASME B16.5', 'ASME B1.20.1'],
  },
  'lap-joint-flange': {
    geometryPurpose:
      'Two-piece flange assembly consisting of a loose, rotatable backing flange sliding over a butt-welded stub end with a smooth flared radius inside its bore.',
    designAdvantage:
      'Allows 360° free bolt-hole rotation after stub-end welding for effortless field bolt alignment and permits frequent inspection teardown without weld cutting.',
    configurations: 'Loose backing flange paired with MSS SP-43 or ASME B16.9 Long/Short pattern Lap Joint Stub End.',
    dimensionalStandards: 'ASME B16.5 (NPS 1/2 to NPS 24), ASME B16.9 / MSS SP-43 (Stub Ends).',
    pressureScope: 'Class 150 to Class 1500 (note fatigue life is lower than Weld Neck; avoid severe bending stress loads).',
    applications: 'Alloy pipelines where frequent cleaning disassembly is needed, misaligned heavy manifold tie-ins, and stub-end isolated corrosion loops.',
    inspection: 'Internal corner radius check ensuring proper seating against stub-end lap back radius plus bolt-circle accuracy.',
    sources: ['ASME B16.5', 'ASME B16.9 / MSS SP-43'],
  },
  'long-weld-neck-flange': {
    geometryPurpose:
      'Heavy-barrel integral forged flange with an extended straight cylindrical neck designed to replace separate pipe-spool + flange vessel nozzles.',
    designAdvantage:
      'Eliminates intermediate flange-to-pipe circumferential welds on thick pressure-vessel shells while handling reinforced nozzle loads.',
    configurations: 'Heavy integral barrel (standard 9" or 12"+ lengths depending on class), square-cut or custom-contoured reinforcement shell ends.',
    dimensionalStandards: 'ASME B16.5 Class ratings paired with ASME BPVC Section VIII Div. 1 vessel nozzle tolerances.',
    pressureScope: 'Class 150 through Class 2500 heavy-wall vessel nozzle ratings.',
    applications: 'Heat-exchanger channel connections, pressure vessel manways, column feed nozzles, and thick-wall boiler drums.',
    inspection: '100% ultrasonic forging soundness check, bore concentricity, and extended barrel wall-thickness verification.',
    sources: ['ASME B16.5', 'ASME BPVC Section VIII'],
  },
  'reducing-flange': {
    geometryPurpose:
      'Flange machined with one standard outer flange bolt circle/face diameter paired with a smaller nominal bore pipe connection.',
    designAdvantage:
      'Allows direct bolted reduction between adjacent pipe sizes within tight axial spaces without installing a separate buttweld reducer spool.',
    configurations: 'Available predominantly in Weld Neck, Slip-On, and Threaded bore configurations across standard pressure classes.',
    dimensionalStandards: 'ASME B16.5 Reducing Flange schedules (specified as Larger Flange Size x Smaller Pipe Bore Size).',
    pressureScope: 'Matched to the outer flange ASME pressure class rating (Class 150 through Class 1500 / 2500 as specified).',
    applications: 'Compact pump suction/discharge connections, valve spool transitions, skid manifolds, and space-restricted plant retrofits.',
    inspection: 'Verification of both outer PCD bolt dimensions and reduced center-bore schedule alignment.',
    sources: ['ASME B16.5'],
  },
  'orifice-flange': {
    geometryPurpose:
      'Matched flange pair fitted with radial pressure-tap holes through the ring face and jack-screw separation bolts to house flow-metering orifice plates.',
    designAdvantage:
      'Enables differential-pressure flow measurement across liquids, steam, and gases while jack bolts allow fast gasket/orifice plate inspection.',
    configurations: 'Weld Neck, Slip-On, or Threaded styles equipped with dual 1/2" NPT pressure tapings and jackscrew slots.',
    dimensionalStandards: 'ASME B16.36 (dedicated standard governing Orifice Flanges across Class 300, 600, 900, 1500 & 2500).',
    pressureScope: 'Standardized under ASME B16.36 starting at Class 300 upwards (minimum flange thickness accommodates 1/2" radial tappings).',
    applications: 'Fiscal oil/gas metering runs, refinery process flow loops, steam flow monitoring, and custody transfer skids.',
    inspection: 'Tap-hole concentricity & thread gauging, orifice plate groove finish, and jackscrew alignment checks.',
    sources: ['ASME B16.36'],
  },
  'spectacle-blind-flange': {
    geometryPurpose:
      'Figure-8 shaped isolation plate connecting one solid blank disc and one bored open spacer ring via a central bridge web.',
    designAdvantage:
      'Delivers 100% mechanical line isolation during vessel entry or maintenance by pivoting the blind end into the bolted joint—eliminating guesswork on flow status.',
    configurations: 'Figure-8 Spectacle Blind, Standalone Paddle Blind (Spade), and Spacer Ring; supplied in RF, FF, or RTJ sealing faces.',
    dimensionalStandards: 'ASME B16.48 (Line Blanks for NPS 1/2 to NPS 24 across Class 150 through Class 2500).',
    pressureScope: 'Class 150 through Class 2500 rated to match adjacent ASME B16.5 mating flanges.',
    applications: 'Positive shutdown isolation for flare headers, heat-exchanger maintenance, tank farm manifolds, and confined-space turnarounds.',
    inspection: 'Plate thickness calculation per design class, gasket seating surface smoothness, and tie-bar hole alignment.',
    sources: ['ASME B16.48'],
  },
  'expander-flange': {
    geometryPurpose:
      'Single-piece tapered-hub weld-neck flange increasing bore diameter smoothly from a smaller pipe/valve size to one-to-two sizes larger flange face.',
    designAdvantage:
      'Connects smaller valves, pumps, or flow meters directly to larger downstream piping with only one butt weld in minimal linear footprint.',
    configurations: 'Flared hub geometry typically increasing 1 or 2 NPS increments; Raised Face (RF) or RTJ facings.',
    dimensionalStandards: 'Conforms to outer flange PCD/thickness tolerances of ASME B16.5 paired with tapered hub profiles.',
    pressureScope: 'Class 150 through Class 1500 industrial piping manifolds.',
    applications: 'Pump discharge nozzle upsizing, compressor inlet transitions, control valve station piping, and compact skid modules.',
    inspection: 'Hub taper wall-thickness ultrasonic check, bore concentricity, and ASME B16.5 facing tolerances.',
    sources: ['ASME B16.5'],
  },
  'square-flange': {
    geometryPurpose:
      'Four-bolt square or rectangular perimeter flange block engineered for hydraulic blocks, compact manifolds, and tight-clearance machinery ports.',
    designAdvantage:
      'Maximizes sealing stability and bolt spacing efficiency inside confined structural frames, hydraulic cylinders, and OEM equipment housings.',
    configurations: 'Socket-weld, butt-weld, or blind square patterns with O-ring groove or flat gasket sealing face.',
    dimensionalStandards: 'SAE J518 / ISO 6162 hydraulic four-bolt code dimensions, JIS B2291, or customer equipment CAD drawings.',
    pressureScope: 'Engineered for medium-to-high hydraulic and process pressures dependent on flange block thickness and O-ring spec.',
    applications: 'Hydraulic press manifolds, marine steering gear piping, heavy machinery fluid lines, and compact OEM skid blocks.',
    inspection: 'O-ring groove machining precision, 4-bolt square pitch symmetry, and face flatness checks.',
    sources: ['ASME / SAE J518 / Industrial Hydraulic Standards'],
  },
  'elbow-flange': {
    geometryPurpose:
      'Forged or integrated 45° / 90° flanged fitting combining a compact directional elbow bend directly with an integral bolted flange face.',
    designAdvantage:
      'Eliminates a welded spool joint where a 90° change of direction must terminate immediately at a tank nozzle, pump port, or valve.',
    configurations: '90° or 45° flanged elbow turns, standard Raised Face (RF), Flat Face (FF), or RTJ.',
    dimensionalStandards: 'ASME B16.5 flanged-fitting center-to-face geometry and flange bolting tables.',
    pressureScope: 'Class 150 through Class 600 / 1500 standard flanged fitting ratings.',
    applications: 'Pump suction elbows, compact vessel nozzle offsets, marine engine room manifolds, and skid corners.',
    inspection: 'Center-to-face squareness verification, wall-thickness soundness, and flange face smoothness.',
    sources: ['ASME B16.5 (Flanged Fittings)'],
  },
  'cast-flange': {
    geometryPurpose:
      'Foundry sand- or investment-cast pressure flange produced for intricate flanged housings, large non-standard diameters, and bronze/stainless utility assemblies.',
    designAdvantage:
      'Supports complex cast valve/pump body geometries and economical heavy bronze/alloy profiles where solid closed-die forging is impractical.',
    configurations: 'Raised Face or Flat Face perimeter bolt patterns; back-spot-faced lug surfaces.',
    dimensionalStandards: 'Dimensional flange tables per ASME B16.5 / B16.1 paired with applicable ASTM cast alloy specifications.',
    pressureScope: 'Subject strictly to foundry radiography/pressure test qualification and governing cast-alloy pressure-temperature curve.',
    applications: 'Marine seawater pump casings, bronze utility valve assemblies, large low-pressure headers, and industrial process housings.',
    inspection: 'Hydrostatic shell pressure proof testing, liquid penetrant / radiographic casting integrity checks per order.',
    sources: ['ASME B16.5', 'ASTM Cast Alloy Standards'],
  },

  // =================== 6 BUTTWELD FITTING TYPES ===================
  '90-degree-long-radius-elbow': {
    geometryPurpose:
      'Curved tubular butt-weld fitting altering pipeline flow direction by 90° using a smooth centerline bend radius equal to 1.5 times the Nominal Pipe Size (1.5D).',
    designAdvantage:
      'Minimizes frictional pressure drop, flow turbulence, and internal erosion-corrosion compared to sharper 1.0D short-radius or mitered elbows.',
    configurations: 'Long Radius (1.5D Center-to-End); Seamless up to ~NPS 24 and 100% X-ray welded construction for larger diameters.',
    dimensionalStandards: 'ASME B16.9 (NPS 1/2 to NPS 48), MSS SP-43 (thin-wall stainless/nickel corrosion classes), ASME B16.25 weld bevels.',
    pressureScope: 'Wall schedules SCH 5S, 10S, 10, 20, STD, 40S, 40, XS, 80S, 80, 160 & XXS matched to adjacent line pipe.',
    applications: 'Refinery process runs, offshore manifolds, clean pharmaceutical loops, steam distribution, and industrial pump piping.',
    inspection: 'Wall-thickness uniformity across intrados/extrados, end bevel angle (~37.5°), squareness tolerances, and PMI.',
    sources: ['ASME B16.9', 'ASME B16.25', 'MSS SP-43'],
  },
  '45-degree-long-radius-elbow': {
    geometryPurpose:
      'Shallow-angle curved pipe fitting shifting pipeline direction cleanly by 45° along a 1.5D long-radius arc.',
    designAdvantage:
      'Creates gentle directional offsets around structural obstacles with lower head loss and erosion wear than stacked 90° turns.',
    configurations: 'Seamless mandrel-formed or welded; standard beveled ends (ASME B16.25) ready for full-penetration butt welding.',
    dimensionalStandards: 'ASME B16.9 (Center-to-End Dimension B specified by NPS), MSS SP-43.',
    pressureScope: 'Available across SCH 5S through XXS schedules matched to parent system design pressures.',
    applications: 'Slurry & cooling water piping, pipe-rack level transitions, vessel bypass loops, and chemical plant manifolds.',
    inspection: 'End OD/ID bore roundness, bevel preparation, center-to-end angle check, and heat traceability.',
    sources: ['ASME B16.9', 'MSS SP-43'],
  },
  '180-degree-return-bend': {
    geometryPurpose:
      'U-shaped 180° curved pipe fitting reversing fluid direction back along a parallel line using a uniform circular sweep.',
    designAdvantage:
      'Provides smooth continuous U-turn geometry essential in compact heat-transfer coils without welding two 90° elbows together.',
    configurations: 'Long Radius (1.5D) for low pressure drop and Short Radius (1.0D per ASME B16.28/B16.9) for tight bundle pitch.',
    dimensionalStandards: 'ASME B16.9 (Center-to-Center and Back-to-Face tolerances) & ASME B16.28.',
    pressureScope: 'Schedules matching heat-exchanger coil and heater pipe specifications (SCH 10S through SCH 80/160).',
    applications: 'Fired process heaters, boiler coil banks, tank heating serpentines, and compact double-pipe heat exchangers.',
    inspection: 'Center-to-center pitch accuracy, wall thinning allowance on outer bend arc, and hydrostatic/NDT verification.',
    sources: ['ASME B16.9', 'ASME B16.28'],
  },
  'equal-tee': {
    geometryPurpose:
      'Three-way T-shaped fitting whose perpendicular branch outlet maintains the exact same nominal bore size as the main straight run pipe.',
    designAdvantage:
      'Provides reinforced forged/hydro-formed crotch walls engineered to handle multi-directional internal pressure stresses at 90° flow splits.',
    configurations: 'Seamless cold-extruded / hot-formed Equal Tee (preferred in high-pressure critical lines) or welded branch construction.',
    dimensionalStandards: 'ASME B16.9 (Run Center-to-End C and Outlet Center-to-End M equal per NPS), MSS SP-43.',
    pressureScope: 'Matched across SCH 5S through XXS pipe schedules without localized weld saddle concentration.',
    applications: 'Header distribution branches, manifold equalizers, chemical injection splits, and firewater header feeds.',
    inspection: 'Crotch wall-thickness ultrasonic measurement, 90° branch perpendicularity, and weld bevel alignment.',
    sources: ['ASME B16.9', 'MSS SP-43'],
  },
  'reducing-tee': {
    geometryPurpose:
      'Three-way T-fitting featuring a smaller-diameter perpendicular branch outlet integrally formed from the larger main header pipe run.',
    designAdvantage:
      'Steps down branch flow size cleanly in one reinforced fitting without installing a separate Equal Tee plus Concentric Reducer.',
    configurations: 'Wide combination matrix from single-size reductions up to multi-step main-to-branch schedule combinations.',
    dimensionalStandards: 'ASME B16.9 Run & Reduced Branch schedule tables, MSS SP-43.',
    pressureScope: 'Run and branch wall thicknesses machined/matched to their respective pipe schedules.',
    applications: 'Utility steam takeoff branches, instrument/drain headers, chemical dosing taps, and process manifold risers.',
    inspection: 'Bore concentricity at both run & reduced branch ends, crotch thickness verification, and bevel tolerances.',
    sources: ['ASME B16.9', 'MSS SP-43'],
  },
  'pipe-bend': {
    geometryPurpose:
      'Custom induction-bent or cold-bent long-radius piping sweep manufactured at extended centerline radii (typically 3D, 5D, or custom tangent lengths).',
    designAdvantage:
      'Large sweep radius dramatically lowers hydraulic friction, reduces erosive slurry wear, and accommodates pigging tools across long pipelines.',
    configurations: '3D, 5D, 6D, and custom angles (e.g. 15°, 30°, 60°, 90°) with extended straight tangents preventing weld distortion.',
    dimensionalStandards: 'ASME B16.49 (Factory-Made Wrought Steel Buttwelding Induction Bends for Transportation & Distribution Systems) / ASME B31.3.',
    pressureScope: 'Matches pipeline design wall thickness (extra initial pipe wall often selected to preserve post-bend outer arc minimum thickness).',
    applications: 'Pipeline pig-launcher bends, abrasive slurry handling, refinery thermal expansion loops, and long-radius risers.',
    inspection: 'Post-bend ultrasonic wall-thickness mapping, ovality (< 2.5–5% limit per spec), and full heat-treatment review.',
    sources: ['ASME B16.49', 'ASME B31.3'],
  },

  // ====================== 5 FASTENER TYPES ======================
  bolts: {
    geometryPurpose:
      'Externally threaded mechanical fasteners featuring a formed wrenchable head (Hex, Heavy Hex, Socket Cap, or Flange Head) or double-ended continuous stud threading.',
    designAdvantage:
      'Converts controlled installation wrench torque into reproducible axial clamping preload across pressure-vessel flanges and structural connections.',
    configurations: 'Heavy Hex Structural/Pressure Bolts, Full-Thread & Double-End Stud Bolts, Socket Head Cap Screws (SHCS), Carriage & Square Bolts.',
    dimensionalStandards: 'ASME B18.2.1 (Hex & Heavy Hex Bolts/Studs), ASME B18.3 (Socket Cap), DIN 931 / 933 / 975, ISO 4014 / 4017.',
    pressureScope: 'Thread forms UNC, 8UN (above 1" for ASME A193), UNF & ISO Metric; strength dictated by ASTM / ISO specification class.',
    applications: 'ASME B16.5 pressure-flange bolting, machinery housing clamping, valve bonnets, and structural steel joints.',
    inspection: 'Tensile wedge load, hardness checks, thread pitch go/no-go gauging, and batch heat lot stamping on bolt heads.',
    sources: ['ASME B18.2.1', 'ASTM A193 / A320 / F593 / F468', 'ISO 3506'],
  },
  nuts: {
    geometryPurpose:
      'Internally threaded hex or heavy hex mating blocks engineered to pair with matching bolts and stud bolts under high axial clamping forces.',
    designAdvantage:
      'Heavy hex nut width-across-flats and height distribute bearing load across flange faces while resisting thread stripping up to full bolt proof loads.',
    configurations: 'Heavy Hex Nuts (ASME B18.2.2 / A194), Finished Hex Nuts, Lock Nuts (Nyloc / All-Metal), Flange Nuts, and Coupler Nuts.',
    dimensionalStandards: 'ASME B18.2.2 (Inch Square & Heavy Hex Nuts), DIN 934 / ISO 4032 (Metric Hex Nuts).',
    pressureScope: 'Proof-load stress paired specifically to partner bolt spec (e.g. A194 2H matched to A193 B7; A194 8M matched to B8M).',
    applications: 'Flange joint tightening, foundation anchor securing, heat-exchanger channel covers, and pressurized manifold closures.',
    inspection: 'Mandatory axial proof-load testing, cone stripping/hardness verification, and grade stamping (e.g. 2H, 8M, A4).',
    sources: ['ASME B18.2.2', 'ASTM A194 / F594 / F467', 'ISO 3506'],
  },
  washers: {
    geometryPurpose:
      'Precision flat, beveled, or spring-split annular discs placed underneath bolt heads and nut bearing faces during bolted joint assembly.',
    designAdvantage:
      'Distributes clamping load evenly over larger surface areas, prevents surface galling/scoring on soft flanges during torqueing, and helps maintain preload under vibration.',
    configurations: 'Flat Plain Washers (Type A/B), Hardened Heavy Structural Washers (ASTM F436 style), Helical Split Lock Washers, and Fender Washers.',
    dimensionalStandards: 'ASME B18.21.1 (Lock Washers), ASME B18.22.1 (Plain Washers), DIN 125, DIN 127, ISO 7089.',
    pressureScope: 'Hardness and flatness matched cleanly to parent bolt tensile grade to avoid washer crushing or galling.',
    applications: 'Rotating pump mounts, structural bolted gussets, flanged joints on softer alloys, and vibration-exposed machinery frames.',
    inspection: 'OD/ID concentricity, flatness & burr inspection, hardness check (for hardened structural washers), and alloy PMI.',
    sources: ['ASME B18.21.1 / B18.22.1', 'DIN 125 / 127'],
  },
  anchors: {
    geometryPurpose:
      'Heavy-duty concrete and structural foundation fasteners expanding or locking mechanically/chemically inside drilled masonry or structural embeds.',
    designAdvantage:
      'Transfers high shear, tensile pullout, and seismic foundation loads from heavy industrial equipment skids and pipe racks directly into concrete footings.',
    configurations: 'Wedge Expansion Anchors, Heavy Sleeve Anchors, Drop-In Female Anchors, J/L Foundation Hook Bolts, and Chemical Stud Rods.',
    dimensionalStandards: 'ACI / ASTM concrete anchorage test standards paired with ASTM material specifications (A193, F593, F468, or Carbon Steel).',
    pressureScope: 'Design pullout and shear values depend strictly on concrete strength, embedment depth, and edge distance.',
    applications: 'Steel building column base plates, pipe-rack concrete piers, pump & compressor skid foundations, and safety barrier rails.',
    inspection: 'Expansion sleeve clip retention check, thread gauge verification, and material grade documentation.',
    sources: ['ASTM Fastener Material Specs', 'ASME / Structural Anchor Guidelines'],
  },
  'retaining-rings': {
    geometryPurpose:
      'Precision stamped or wire-formed spring-tensioned C-rings and snap rings locking axially into machined shaft or housing bore grooves.',
    designAdvantage:
      'Creates compact mechanical shoulders to retain bearings, gears, and valve sleeves against axial displacement without bulky threaded collars.',
    configurations: 'External Shaft Circlips (DIN 471), Internal Bore Circlips (DIN 472), E-Clips (DIN 6799), and Heavy Spiral Retaining Rings.',
    dimensionalStandards: 'DIN 471 (External), DIN 472 (Internal), ASME B18.27, and ANSI metric/inch snap-ring groove tolerances.',
    pressureScope: 'Thrust retention strength relies on proper groove width/depth machining and elastic spring hardness of the selected alloy.',
    applications: 'Pump shaft bearing retention, gearbox internals, hydraulic valve actuators, and compact rotary assemblies.',
    inspection: 'Ring thickness/radial wall gauge, lug-hole spacing, flatness, and elastic deflection/snap recovery check.',
    sources: ['DIN 471 / 472', 'ASME B18.27'],
  },
};

export function getProductTypeDetail(productSlug, materialSlug, typeSlug) {
  const descEntry = getProductDescriptionEntry(productSlug, materialSlug);
  const { product, material } = descEntry;

  const { heading: sectionHeading, types } = getProductTypesForMaterial(
    product.slug,
    material.id,
    material.name
  );

  const matchedType = types.find((t) => t.slug === typeSlug) || null;
  if (!matchedType) {
    return null;
  }

  const profile =
    TYPE_CATALOG[matchedType.slug] || Object.values(TYPE_CATALOG)[0];

  // Collect all materials under this product where this EXACT type also has its own verified folder image
  const crossMaterialLinks = product.materials.map((m) => {
    const mTypes = getProductTypesForMaterial(product.slug, m.id, m.name).types;
    const hasExactType = mTypes.some((t) => t.slug === matchedType.slug);
    return {
      id: m.id,
      name: m.name,
      isCurrent: m.id === material.id,
      hasExactType,
      href: hasExactType
        ? getTypeSeoUrl(product.slug, m.id, matchedType.slug)
        : getMaterialSeoUrl(product.slug, m.id),
    };
  });

  const relatedTypes = types
    .filter((t) => t.slug !== matchedType.slug)
    .map((t) => ({
      ...t,
      href: getTypeSeoUrl(product.slug, material.id, t.slug),
    }));

  return {
    found: true,
    product,
    material,
    materialHeading: descEntry.heading,
    sectionHeading,
    typeItem: matchedType,
    profile,
    astmSpec: descEntry.astmSpec,
    compatibleGrades: descEntry.grades.map((g) => ({
      label: g,
      href: getGradeSeoUrl(
        product.slug,
        material.id,
        g
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '')
      ),
    })),
    crossMaterialLinks,
    relatedTypes,
  };
}
