import { getProductDescriptionEntry } from './productDescriptions';
import { getProductBySlug } from './productMaterials';
import { getGradeSeoUrl } from '../utils/seoRoutes';

export function toGradeSlug(gradeLabel) {
  return String(gradeLabel || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const REFERENCE_SOURCES = {
  astm: {
    org: 'ASTM International',
    title: 'ASTM Material Specifications & Standards Directory',
    url: 'https://www.astm.org/',
  },
  asme: {
    org: 'ASME (American Society of Mechanical Engineers)',
    title: 'ASME Boiler & Pressure Vessel / Piping Component Standards',
    url: 'https://www.asme.org/',
  },
  isoFasteners: {
    org: 'ISO (International Organization for Standardization)',
    title: 'ISO 3506 — Mechanical Properties of Corrosion-Resistant Stainless Steel Fasteners',
    url: 'https://www.iso.org/',
  },
};

/**
 * Verified alloy/grade technical profiles.
 * Quantitative values (chemical limits & room-temp mechanical minima) are populated strictly
 * where verified against standard ASTM/ISO limits for that grade family; size/condition-dependent
 * values explicitly note that requirement rather than fabricating numbers.
 */
const ALLOY_PROFILES = {
  '304': {
    uns: 'UNS S30400',
    family: 'Austenitic Stainless Steel (18Cr-8Ni)',
    chemistry: 'Cr 18.0–20.0%, Ni 8.0–11.0% (or 8.0–10.5% flat-rolled per spec), C 0.08% max, Mn 2.00% max, Si 1.00% max (per ASTM A182)',
    mechanical: 'Room-temp forged/bar annealed ref (ASTM A182 F304): Tensile 515 MPa [75 ksi] min, Yield 205 MPa [30 ksi] min, Elongation 30% min; verify exact form spec on MTC',
    heatTreatment: 'Solution annealed followed by rapid water or air quench to dissolve carbides',
    corrosion: 'Dependable resistance to atmospheric corrosion, oxidizing acids, food media, and clean utility waters; susceptible to chloride pitting compared to 316 grades',
    differences: 'Higher maximum carbon (0.08% vs 0.030% in 304L) gives marginally higher room-temperature tensile allowance; heavy welded sections typically favor low-carbon 304L to prevent sensitization',
    overview: 'Standard 18-8 austenitic chromium-nickel stainless steel combining general corrosion resistance, non-magnetic annealed response, formability, and cold-temperature toughness.',
    applications: 'Process chemical piping, food and beverage utilities, water treatment, pharmaceutical auxiliary lines, and general plant equipment',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  '304l': {
    uns: 'UNS S30403',
    family: 'Low-Carbon Austenitic Stainless Steel',
    chemistry: 'Cr 18.0–20.0%, Ni 8.0–13.0%, C 0.030% max, Mn 2.00% max, Si 1.00% max (per ASTM A182 F304L / A403 WP304L)',
    mechanical: 'ASTM A182 F304L / A403 WP304L: Tensile 485 MPa [70 ksi] min, Yield 170 MPa [25 ksi] min (elongation 30% min on F304L forgings; 28% long. / 20% trans. on WP304L fittings)',
    heatTreatment: 'Solution annealed and rapidly cooled; low carbon minimizes chromium carbide formation during weld passes',
    corrosion: 'Resists intergranular corrosion in as-welded heat-affected zones across moderate chemical, aqueous, and sanitary environments',
    differences: 'Capped at 0.030% maximum carbon vs 0.08% in 304, allowing direct welding of heavier wall schedules without mandatory post-weld solution annealing',
    overview: 'Extra-low-carbon derivative of Type 304 engineered specifically for welded piping assemblies and process vessels exposed to moderate corrosive service.',
    applications: 'Welded chemical pipelines, cryogenic vessels, dairy/brewery skids, heat-exchanger headers, and cleanroom distribution lines',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  '304h': {
    uns: 'UNS S30409',
    family: 'High-Carbon Austenitic Stainless Steel (High-Temp)',
    chemistry: 'Controlled carbon range (0.04–0.10%) with nominal 18% Cr / 8–11% Ni balance per applicable ASTM A182 / A403 edition',
    mechanical: 'High-temperature creep-rupture rating governed by ASME BPVC Section II Part D and ASTM product form tolerances',
    heatTreatment: 'Solution annealed at controlled temperature per ASTM specification to achieve coarse grain structure favorable for elevated temperature creep',
    corrosion: 'General atmospheric and oxidizing gas resistance at elevated operating temperatures; lower sensitization tolerance than 304L in wet corrosive service',
    differences: 'Deliberately maintains carbon >= 0.04% for sustained high-temperature strength above ~538 °C, unlike 304L which minimizes carbon for wet weldability',
    overview: 'High-carbon variant of 304 stainless steel controlled for elevated temperature strength and long-term thermal creep resistance.',
    applications: 'Refinery heater transfer lines, superheater components, flare piping, and elevated-temperature utility headers',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  '316': {
    uns: 'UNS S31600',
    family: 'Molybdenum-Bearing Austenitic Stainless Steel',
    chemistry: 'Cr 16.0–18.0%, Ni 10.0–14.0%, Mo 2.00–3.00%, C 0.08% max, Mn 2.00% max (per ASTM A182 F316)',
    mechanical: 'ASTM A182 F316 room-temp min: Tensile 515 MPa [75 ksi], Yield 205 MPa [30 ksi], Elongation 30% min; values depend on product form/class',
    heatTreatment: 'Solution annealed and quenched',
    corrosion: 'Molybdenum (2.0–3.0%) materially raises resistance to chloride pitting, crevice attack, and dilute sulfuric/organic acids compared to Type 304',
    differences: 'Outperforms 304 in chloride and brackish environments due to Mo addition; retains 0.08% max carbon (vs 0.030% in 316L), offering slightly higher elevated-temp allowable stress when un-welded',
    overview: 'Austenitic chromium-nickel-molybdenum stainless steel established as an industrial baseline for chloride-bearing, marine, and chemical piping systems.',
    applications: 'Chemical reactors, marine deck utilities, pulp and paper mills, pharmaceutical utilities, and brine handling',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  '316l': {
    uns: 'UNS S31603',
    family: 'Low-Carbon Molybdenum Austenitic Stainless Steel',
    chemistry: 'Cr 16.0–18.0%, Ni 10.0–14.0% (or up to 15.0% in F316L), Mo 2.00–3.00%, C 0.030% max (per ASTM A182 F316L / A403 WP316L)',
    mechanical: 'ASTM A182 F316L / A403 WP316L room-temp min: Tensile 485 MPa [70 ksi], Yield 170 MPa [25 ksi] (verify thickness/bar tolerances on MTC)',
    heatTreatment: 'Solution annealed; immune to carbide sensitization in standard multi-pass weldments',
    corrosion: 'Combines 2–3% molybdenum chloride pitting resistance with low-carbon weld-zone corrosion protection across acidic and marine process streams',
    differences: 'Low carbon (0.030% max) prevents weld-decay sensitization compared to standard 316; dual-certified 316/316L stock meets 316L carbon chemistry alongside 316 mechanical minima when nitrogen-strengthened',
    overview: 'Low-carbon molybdenum austenitic grade tailored for heavy welded piping, sanitary bioprocessing, and marine-exposure assemblies.',
    applications: 'Offshore utility headers, pharmaceutical & ASME BPE systems, chemical manifolds, desalination pre-treatment, and coastal plants',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  '316ti': {
    uns: 'UNS S31635',
    family: 'Titanium-Stabilized Molybdenum Stainless Steel',
    chemistry: 'Mo-bearing 316 base alloy stabilized with controlled Titanium (typically >= 5x (C+N) up to ASTM cap)',
    mechanical: 'Mechanical properties specified by the applicable ASTM edition (verify exact minimum tensile/yield values against EN 10204 3.1 MTC)',
    heatTreatment: 'Solution annealed; stabilization heat treatment applied when ordered per project spec',
    corrosion: 'Resists sensitization during prolonged service in the 425–815 °C precipitation window while maintaining Mo pitting defense',
    differences: 'Maintains elevated mechanical stability at intermediate high temperatures better than 316L while resisting weld sensitization differently via titanium carbides',
    overview: 'Titanium-stabilized chromium-nickel-molybdenum stainless steel engineered for sustained thermal exposure combined with corrosive media.',
    applications: 'Chemical heat-exchanger channels, sulfur recovery lines, thermal process headers, and marine exhaust assemblies',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  '310s': {
    uns: 'UNS S31008',
    family: 'High-Chromium/Nickel Heat-Resisting Austenitic Stainless Steel',
    chemistry: 'High Chromium (~24–26%) and High Nickel (~19–22%) alloy matrix; low-carbon S-variant controlled per applicable ASTM edition',
    mechanical: 'Governed by applicable ASTM A182 / A240 / A403 / A312 standard and product thickness',
    heatTreatment: 'Solution annealed at high temperature and rapidly cooled to prevent sigma-phase embrittlement',
    corrosion: 'Strong oxidation and scaling resistance in continuous dry-air service up to elevated furnace temperatures plus moderate wet corrosion protection',
    differences: 'Significantly higher Cr and Ni content than 304/316 provides superior high-temperature oxidation defense, though cyclic thermal shock requires attention to sigma phase',
    overview: 'Heat-resisting austenitic stainless steel formulated for high-temperature oxidation scaling resistance and furnace internals.',
    applications: 'Kiln burners, heat-treatment fixtures, flare tips, fluid-bed combustors, and thermal oxidizer ducting',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  '321': {
    uns: 'UNS S32100',
    family: 'Titanium-Stabilized Austenitic Stainless Steel',
    chemistry: '17–19% Cr, 9–12% Ni matrix stabilized with Titanium (nominal >= 5x carbon content per ASTM spec) to bind free carbon',
    mechanical: 'Verified against applicable ASTM specification (A182 F321, A403 WP321, A312 TP321, A240 321)',
    heatTreatment: 'Solution annealed; stabilizing anneal performed when specified for severe polythionic acid service',
    corrosion: 'Resists chromium carbide intergranular corrosion after heating through 425–850 °C (sensitization zone)',
    differences: 'Chosen over 304L when operating temperatures exceed ~425 °C where 304L loses ASME Section II allowable stress and creep resistance',
    overview: 'Titanium-stabilized austenitic stainless steel designed for elevated-temperature welded equipment operating in the carbide precipitation range.',
    applications: 'Refinery flare/exhaust lines, superheater headers, expansion bellows, thermal cracking components, and polythionic acid resistance',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  '347': {
    uns: 'UNS S34700',
    family: 'Columbium (Niobium)-Stabilized Austenitic Stainless Steel',
    chemistry: 'Nominal 17–19% Cr, 9–13% Ni stabilized with Niobium + Tantalum (Nb+Ta >= 10x C per standard) rather than Titanium',
    mechanical: 'Governed by exact ASTM product form spec (A182 F347, A403 WP347, A312 TP347); verify certificate values',
    heatTreatment: 'Solution annealed (optional stabilizing heat treatment per project specification)',
    corrosion: 'Provides intergranular attack protection after thermal cycling and performs better than 321 in strong oxidizing nitric environments',
    differences: 'Niobium stabilization suffers less alloy loss across weld arcs than Titanium in 321 and resists creep rupture cleanly at elevated steam temperatures',
    overview: 'Niobium-stabilized austenitic stainless steel tailored for high-temperature boiler, refinery, and chemical weldments.',
    applications: 'High-temp refinery hydrotreaters, superheater tube stubs, heavy welded manifolds, and nitric acid heat exchangers',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  '410': {
    uns: 'UNS S41000',
    family: 'Martensitic Stainless Steel (12Cr)',
    chemistry: 'Basic 11.5–13.5% Chromium martensitic alloy; lower nickel (typically <= 0.6–0.75% max depending on spec)',
    mechanical: 'Mechanical strength, hardness, and impact toughness depend strongly on quench-and-temper Class/condition per ASTM A182 / A276 / A193 B6',
    heatTreatment: 'Austenitized, quenched, and tempered to achieve target hardness and strength',
    corrosion: 'Resists mild atmospheric corrosion, fresh water, dry steam, and mildly oxidizing chemicals; much lower pitting defense than austenitic 304/316',
    differences: 'Ferromagnetic and heat-treatable for wear and hardness, whereas 304/316 are non-hardenable austenitic alloys',
    overview: 'Hardenable basic martensitic chromium stainless steel offering mechanical wear strength and moderate heat-steam corrosion defense.',
    applications: 'Valve trim components, pump shafts, turbine blades, pressure bolts (A193 B6), and petroleum fractionating trays',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  '420': {
    uns: 'UNS S42000',
    family: 'High-Carbon Martensitic Stainless Steel',
    chemistry: '12–14% Chromium martensitic steel with elevated Carbon (>= 0.15% min per ASTM A276/A240) to maximize quenched hardness',
    mechanical: 'Hardness and tensile properties depend directly on tempering temperature and cross-section thickness per ASTM/AISI spec',
    heatTreatment: 'Hardened and tempered; welding requires preheat and post-weld heat treatment due to hardenability',
    corrosion: 'Best corrosion performance achieved strictly in full hardened and stress-relieved surface condition; avoid heavy chloride exposure',
    differences: 'Achieves significantly higher hardness and wear abrasion resistance than Grade 410 due to elevated carbon level, with reduced weldability',
    overview: 'Hardening martensitic stainless steel selected for precision machined parts needing high surface hardness and mild corrosion defense.',
    applications: 'Needle valves, pump sleeves, precision shafts, wear bushings, and industrial cutting components',
    sources: [REFERENCE_SOURCES.astm],
  },
  '430': {
    uns: 'UNS S43000',
    family: 'Ferritic Stainless Steel',
    chemistry: '16–18% Chromium ferritic stainless steel with negligible nickel content',
    mechanical: 'Supplied annealed per ASTM A240; verify tensile/yield limits directly against sheet/circle test certificate',
    heatTreatment: 'Annealed condition; not hardenable by heat treatment',
    corrosion: 'Resists mild organic acids, nitric acid, and atmospheric oxidation without nickel stress-corrosion susceptibility',
    differences: 'Magnetic and lower-cost than 304 due to zero nickel content, though less formable and weldable in heavy sections',
    overview: 'Non-hardenable ferritic stainless steel suited for mild corrosive flat blanks, circles, and indoor architectural trim.',
    applications: 'Stamped circles, tank covers, mild chemical linings, appliance panels, and nitric acid trays',
    sources: [REFERENCE_SOURCES.astm],
  },
  '17_4ph': {
    uns: 'UNS S17400 (Type 630)',
    family: 'Precipitation-Hardening Martensitic Stainless Steel',
    chemistry: '15–17.5% Cr, 3–5% Ni, 3–5% Cu, Nb+Ta additions per ASTM A564 / A276 bar standards',
    mechanical: 'Strength varies across aging conditions (e.g. Condition A annealed vs H900, H1025, H1150); confirm required condition before order',
    heatTreatment: 'Solution treated (Condition A) and age-hardened at single-step low temperature to limit distortion',
    corrosion: 'Comparable corrosion resistance to Type 304 in many atmospheres while delivering vastly higher yield strength',
    differences: 'Achieves ultrahigh shaft/valve strength via low-temperature aging without severe quench warping compared to 410/420',
    overview: 'Age-hardenable martensitic stainless steel combining high strength, hardness, and solid corrosion resistance in precision bars.',
    applications: 'Pump shafts, valve stems, offshore couplings, turbine components, and aerospace tooling',
    sources: [REFERENCE_SOURCES.astm],
  },
  '904l': {
    uns: 'UNS N08904',
    family: 'Super-Austenitic Stainless Steel',
    chemistry: 'High Nickel (~23–28%), Chromium (~19–23%), Molybdenum (~4–5%), Copper (~1–2%), low Carbon <= 0.020% per ASTM A240/A403',
    mechanical: 'High ductility austenitic matrix; verify exact minimum tensile/yield values against ASTM specification for form',
    heatTreatment: 'Solution annealed and water quenched',
    corrosion: 'Designed for warm sulfuric acid, phosphoric acid, and non-oxidizing halide conditions where 316L pits or suffers SCC',
    differences: 'Higher Ni, Mo, and Cu content than 316L delivers markedly superior acid resistance and chloride stress-corrosion defense',
    overview: 'Non-stabilized, copper-bearing super-austenitic stainless steel engineered for severe wet-acid and brackish cooling environments.',
    applications: 'Sulfuric acid coolers, flue-gas desulfurization, phosphoric acid evaporators, and seawater plate exchangers',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  's31254': {
    uns: 'UNS S31254 (254 SMO / 6Mo)',
    family: '6% Molybdenum Super-Austenitic Stainless Steel',
    chemistry: 'High Molybdenum (~6.0–6.5%), Chromium (~19.5–20.5%), Nickel (~17.5–18.5%), Nitrogen (~0.18–0.22%), Copper additions per ASTM A182 F44 / A403',
    mechanical: 'High mechanical strength boosted by nitrogen alloying relative to 316L; confirm exact limits per ASTM product standard',
    heatTreatment: 'Solution annealed at high temperature and rapidly water quenched',
    corrosion: 'Very high PREN value designed to withstand stagnant seawater, brackish brine, and chlorine bleach washers',
    differences: 'Higher nitrogen and 6% Mo boost crevice corrosion thresholds beyond 316L and 904L while remaining fully austenitic',
    overview: 'Six-percent molybdenum super-austenitic alloy offering seawater resistance approaching titanium or nickel alloys.',
    applications: 'Offshore seawater firemains, desalination high-pressure brine headers, bleach plant washers, and FGD scrubbers',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  alloy_20: {
    uns: 'UNS N08020',
    family: 'Nickel-Chromium-Molybdenum-Copper Iron Alloy',
    chemistry: 'Nickel (~32–38%), Chromium (~19–21%), Copper (~3–4%), Molybdenum (~2–3%), Columbium-stabilized per ASTM B462 / B366 / B473',
    mechanical: 'Confirm exact yield and tensile values against product-form ASTM specification (bar vs fitting vs forging)',
    heatTreatment: 'Stabilization annealed for resistance to intergranular attack',
    corrosion: 'Developed specifically for broad resistance to sulfuric acid across wide concentrations and temperatures plus chloride SCC defense',
    differences: 'Higher nickel content than 904L gives near-immunity to chloride stress corrosion cracking alongside niobium weld stabilization',
    overview: 'Columbium-stabilized Ni-Fe-Cr-Mo-Cu alloy engineered primarily for sulfuric acid and mixed chemical streams.',
    applications: 'Sulfuric acid pickling, chemical mixers, synthetic rubber lines, and pharmaceutical synthesis skids',
    sources: [REFERENCE_SOURCES.astm],
  },
  'a105': {
    uns: 'UNS K03504',
    family: 'Forged Carbon Steel (Moderate & High Temp)',
    chemistry: 'C 0.35% max, Mn 0.60–1.05% (up to 1.65% with reduced C), P 0.035% max, S 0.040% max, Si 0.10–0.35%, Cr+Mo <= 0.32% (per ASTM A105)',
    mechanical: 'ASTM A105 room-temp requirements: Tensile 485 MPa [70 ksi] min, Yield 250 MPa [36 ksi] min, Elongation 22% min, Hardness 197 HBW max',
    heatTreatment: 'Supplied as-forged or Normalized (A105N), annealed, or normalized & tempered per class/thickness rule in ASTM A105',
    corrosion: 'Unprotected carbon steel; requires corrosion allowance, external industrial coatings, or inhibited process fluids',
    differences: 'Default ambient/elevated temperature forging steel (safe above approx. -29 °C without CVN testing); sub-zero service requires ASTM A350 LF2',
    overview: 'Workhorse carbon steel forging specification covering ambient and higher-temperature pressure flanges and forged fittings.',
    applications: 'Oil & gas manifolds, steam lines, waterworks, HVAC industrial plants, and utility pipelines',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'a350_lf2': {
    uns: 'UNS K03011',
    family: 'Low-Temperature Impact-Tested Carbon Steel',
    chemistry: 'C 0.30% max, Mn 0.60–1.35%, P 0.035% max, S 0.040% max, Si 0.15–0.30%, Cr 0.30% max, Mo 0.12% max, Ni 0.40% max (per ASTM A350 LF2)',
    mechanical: 'ASTM A350 LF2 Class 1/2: Tensile 485–655 MPa [70–95 ksi], Yield 250 MPa [36 ksi] min, Elongation 22% min, Hardness 197 HBW max; CVN impact tested at -46 °C [-50 °F]',
    heatTreatment: 'Mandatory normalizing, normalizing & tempering, or quenching & tempering for fine grain notch toughness',
    corrosion: 'Comparable corrosion allowance needed as standard carbon steel; suited for dry refrigerated hydrocarbons and gases',
    differences: 'Tighter Mn/C balance, grain refinement, and mandatory -46 °C Charpy V-Notch impact testing distinguish LF2 from standard A105',
    overview: 'Normalized carbon steel forging grade engineered specifically to resist brittle fracture at sub-zero temperatures down to -46 °C.',
    applications: 'LNG/LPG utilities, cold-climate refineries, ammonia/propane refrigeration, and offshore cold decks',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'a350_lf3': {
    uns: 'UNS K32025',
    family: '3.5% Nickel Low-Alloy Cryogenic Forging Steel',
    chemistry: '3.5% Nickel low-carbon forging alloy per ASTM A350 LF3',
    mechanical: 'Impact tested to maintain notch toughness down to approx. -101 °C [-150 °F] per ASTM A350 Edition requirements',
    heatTreatment: 'Normalized & tempered or quenched & tempered',
    corrosion: 'Requires external protection against atmospheric moisture; used primarily for dry sub-zero process gases',
    differences: '3.5% Nickel content pushes minimum impact qualification from -46 °C (LF2) down to -101 °C (LF3)',
    overview: 'Nickel-alloyed low-temperature steel forging grade built for extreme sub-zero ethylene and cryogenic service.',
    applications: 'Ethylene recovery plants, cryogenic separators, liquefied CO2 manifolds, and sub-zero process loops',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'a694': {
    uns: 'High-Yield Carbon / HSLA Pipeline Forging',
    family: 'High-Yield Carbon & HSLA Steel (Transmission Pipeline Grade)',
    chemistry: 'Low-carbon manganese micro-alloyed steel chemistry controlled for field weldability (CE limits per API/ASTM A694)',
    mechanical: 'Grade suffix indicates minimum yield strength in ksi (F42 = 42 ksi, F52 = 52 ksi, F60 = 60 ksi, F65 = 65 ksi); confirm tensile range per ASTM A694',
    heatTreatment: 'Normalized, normalized & tempered, or quenched & tempered',
    corrosion: 'Pipeline carbon steel requiring external coating and cathodic protection where buried',
    differences: 'Engineered specifically to match high-strength API 5L X42–X65 line pipe yield strengths where A105 (36 ksi yield) would be under-strength',
    overview: 'High-yield carbon steel forging grades developed for cross-country oil and gas transmission pipelines.',
    applications: 'High-pressure gas compressor stations, pipeline scraper launchers, and pigging manifolds',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'f1': {
    uns: 'UNS K12822',
    family: '0.5% Molybdenum Alloy Steel (A182 F1)',
    chemistry: 'C-0.5Mo low-alloy chrome-free steel per ASTM A182 F1 / A234 WP1',
    mechanical: 'Verify tensile/yield minima per ASTM A182 / A234 edition on EN 10204 3.1 MTC',
    heatTreatment: 'Annealed, normalized & tempered, or quenched & tempered',
    corrosion: 'Improved thermal graphitization and high-temp creep resistance compared to plain A105 carbon steel',
    differences: 'Introduces 0.5% Molybdenum over plain carbon steel for moderate high-temp steam without Chromium addition',
    overview: 'Molybdenum low-alloy steel bridging plain carbon steel and chromium-molybdenum elevated-temperature grades.',
    applications: 'Power plant boiler feedwater lines, refinery utility steam, and pressure vessel nozzles',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'f5': {
    uns: 'UNS K41545',
    family: '5Cr-0.5Mo Alloy Steel (A182 F5 / A234 WP5)',
    chemistry: '4.0–6.0% Chromium, 0.44–0.65% Molybdenum low-alloy steel per ASTM A182 F5',
    mechanical: 'Governed by ASTM A182 / A234 / A335 specifications depending on class and heat treatment',
    heatTreatment: 'Annealed or normalized & tempered; requires controlled preheat and PWHT during welding',
    corrosion: 'Strong resistance to high-temperature sulfur/sulfidic oil corrosion compared to F11 and F22',
    differences: 'Higher chromium (5% Cr) elevates sulfidation and oxidation defense in crude heater tubes beyond 1.25Cr/2.25Cr alloys',
    overview: 'Five-percent chromium alloy steel specified in refinery process furnaces handling sour or corrosive hot hydrocarbons.',
    applications: 'Crude unit heaters, delayed coker piping, hot oil transfer headers, and sulfur-bearing streams',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'f9': {
    uns: 'UNS K90941',
    family: '9Cr-1Mo Alloy Steel (A182 F9 / A234 WP9)',
    chemistry: '8.0–10.0% Chromium, 0.90–1.10% Molybdenum alloy steel per ASTM A182 F9',
    mechanical: 'Confirm exact normalized/tempered mechanical limits per ASTM A182 / A234 edition',
    heatTreatment: 'Annealed or normalized & tempered followed by mandatory preheat/PWHT on weldments',
    corrosion: 'Superior elevated-temperature oxidation and sulfur-corrosion resistance compared to 5Cr grades',
    differences: 'Step up from F5 in both chromium (9%) and molybdenum (1%) for higher refinery furnace temperatures before stepping to V-modified F91',
    overview: 'Nine-percent chrome-moly alloy steel built for severe refinery furnace corrosion and high-temperature hydrogen exposure.',
    applications: 'Fired process heaters, visbreakers, fluid catalytic cracking headers, and high-temperature steam',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'f11': {
    uns: 'UNS K11597 / K11572',
    family: '1.25Cr-0.5Mo Chrome-Moly Alloy Steel',
    chemistry: 'ASTM A182 F11 Cl. 2 / A234 WP11 Cl. 2: Cr 1.00–1.50%, Mo 0.44–0.65%, Mn 0.30–0.80%, Si 0.50–1.00%, C 0.10–0.20% (Cl. 1/2/3 differ slightly)',
    mechanical: 'A182 F11 Cl. 2 min: Tensile 485 MPa [70 ksi], Yield 275 MPa [40 ksi], Elongation 20% min, Hardness 197–207 HBW max',
    heatTreatment: 'Normalized & tempered or quenched & tempered; mandatory welding preheat & post-weld stress relief',
    corrosion: 'Strong resistance to high-temperature thermal creep, graphitization, and mild hydrogen attack',
    differences: 'Most widely specified chrome-moly alloy for intermediate power-boiler steam before moving to higher-Cr F22 / F91',
    overview: '1.25% Chromium – 0.5% Molybdenum alloy steel supporting sustained elevated-temperature steam and refinery piping.',
    applications: 'Power generation steam lines, heat-recovery boilers, refinery hydroprocessing utility headers',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'f22': {
    uns: 'UNS K21590',
    family: '2.25Cr-1Mo Chrome-Moly Alloy Steel',
    chemistry: 'Cr 1.90–2.60% (2.00–2.50% A182), Mo 0.87–1.13%, Mn 0.30–0.60%, P <= 0.025–0.040%, S <= 0.025–0.040% per ASTM A182 / A234',
    mechanical: 'A182 F22 Cl. 3 min: Tensile 515 MPa [75 ksi], Yield 310 MPa [45 ksi], Elongation 17–20% (Class 1 lower min yield 205 MPa)',
    heatTreatment: 'Annealed (Cl. 1) or Normalized & Tempered (Cl. 3); controlled PWHT required',
    corrosion: 'Elevated resistance to high-temperature hydrogen attack (HTHA per Nelson Curve) and steam oxidation',
    differences: 'Doubled chromium & molybdenum over F11 markedly improves high-temp creep strength and hydrogen blistering defense',
    overview: 'Heavy-duty 2.25% Chrome – 1% Moly alloy steel serving supercritical steam headers and high-pressure refinery reactors.',
    applications: 'Hydrocrackers, catalytic reformers, boiler superheaters, high-pressure power steam turbines',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'f91': {
    uns: 'UNS K90901',
    family: '9Cr-1Mo-V Modified Martensitic Alloy Steel',
    chemistry: 'Cr 8.00–9.50%, Mo 0.85–1.05%, V 0.18–0.25%, Nb 0.06–0.10%, N 0.03–0.07%, C 0.08–0.12% (per ASTM A182 F91)',
    mechanical: 'ASTM A182 F91 min: Tensile 585 MPa [85 ksi], Yield 415 MPa [60 ksi], Elongation 20% min, Hardness 248 HBW max',
    heatTreatment: 'Strict austenitizing + normalizing + controlled tempering window required to maintain creep rupture properties',
    corrosion: 'High thermal fatigue endurance, low thermal expansion, and high resistance to steam oxidation in supercritical boilers',
    differences: 'Vanadium & niobium micro-alloying increases high-temperature allowable stress significantly above F22, enabling thinner-wall USC piping',
    overview: 'Advanced Creep Strength Enhanced Ferritic (CSEF) 9Cr-1Mo-V steel engineered for ultra-supercritical thermal power plants.',
    applications: 'Ultra-supercritical boiler main steam headers, reheat lines, turbine valves, high-efficiency heat recovery',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'f51_s31803': {
    uns: 'UNS S31803 (Duplex 2205)',
    family: '22% Cr Ferritic-Austenitic Duplex Stainless Steel',
    chemistry: 'Cr 21.0–23.0%, Ni 4.5–6.5%, Mo 2.5–3.5%, N 0.08–0.20%, C 0.030% max (per ASTM A182 F51 / A790)',
    mechanical: 'ASTM A182 F51 room-temp min: Tensile 620 MPa [90 ksi], Yield 450 MPa [65 ksi], Elongation 25% min (higher than 316L yield)',
    heatTreatment: 'Solution annealed and water quenched to maintain balanced ~50/50 austenite-ferrite phase ratio',
    corrosion: 'Strong defense against chloride stress-corrosion cracking (SCC), localized pitting, and sulfide stress corrosion',
    differences: 'Over twice the minimum yield strength of 316L (450 vs 170 MPa) with tighter PREN upgrades in newer S32205 (F60)',
    overview: 'Standard 22% Cr duplex stainless steel offering high mechanical strength and superior chloride pitting defense.',
    applications: 'Offshore topside piping, seawater reverse osmosis skids, chemical tankers, oilfield manifolds',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'f60_s32205': {
    uns: 'UNS S32205 (Duplex 2205 Narrow Range)',
    family: 'Nitrogen-Enhanced 22% Cr Duplex Stainless Steel',
    chemistry: 'Tightened upper-end Cr (~22–23%), Mo (~3.0–3.5%), and N (~0.14–0.20%) subset within S31803 limits (dual-certified 2205)',
    mechanical: 'ASTM A182 F60 meets or exceeds S31803 minima; verify exact spec minimum on order MTC',
    heatTreatment: 'Solution annealed and rapidly water quenched; ferrite check / ASTM A923 impact & corrosion testing often applied',
    corrosion: 'More consistent intermetallic safety margin and minimum PREN >= 34–35 in weld heat-affected zones than loose S31803 chemistry',
    differences: 'Dual-certified S31803/S32205 ensures tighter chromium, molybdenum, and nitrogen minimums to protect HAZ corrosion resistance',
    overview: 'Modern narrow-composition 2205 Duplex stainless steel delivering reliable weld toughness and elevated PREN consistency.',
    applications: 'Subsea jumpers, LNG seawater coolers, pulp digesters, sour gas separation systems',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'f53_s32750': {
    uns: 'UNS S32750 (Super Duplex 2507)',
    family: '25% Cr Super Duplex Stainless Steel',
    chemistry: 'Cr 24.0–26.0%, Ni 6.0–8.0%, Mo 3.0–5.0%, N 0.24–0.32%, C 0.030% max (per ASTM A182 F53)',
    mechanical: 'ASTM A182 F53 min: Yield 550 MPa [80 ksi], Elongation 15% min, Tensile 750–795 MPa min depending on standard revision',
    heatTreatment: 'Solution annealed at 1025–1125 °C range and rapid water quench; avoid slow cooling through 300–1000 °C intermetallic zone',
    corrosion: 'High PREN (> 40 typical) providing high resistance to warm seawater, concentrated brines, and severe chloride SCC',
    differences: 'Higher Cr, Mo, and N elevate both mechanical yield (550 vs 450 MPa) and critical pitting temperatures above standard Duplex 2205',
    overview: '25% Chromium Super Duplex stainless steel developed for aggressive offshore seawater and high-pressure chloride processes.',
    applications: 'Subsea umbilical & riser hubs, SWRO brine headers, offshore deluge lines, chemical reactors',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  'f55_s32760': {
    uns: 'UNS S32760 (Zeron 100 Type Super Duplex)',
    family: 'Cu- & W-Alloyed 25% Cr Super Duplex Stainless Steel',
    chemistry: '25Cr-7Ni-3.5Mo base alloyed with Tungsten (0.5–1.0%), Copper (0.5–1.0%), and Nitrogen (0.20–0.30%), PREN >= 40 minimum',
    mechanical: 'Equivalent high-yield Super Duplex class per ASTM A182 F55 / A815; verify exact revision minima against MTC',
    heatTreatment: 'Solution annealed and water quenched with strict weld heat-input limits',
    corrosion: 'Copper and tungsten additions strengthen defense against dilute sulfuric/phosphoric acids and stagnant seawater',
    differences: 'Distinguished from S32750 primarily by intentional Cu & W additions and guaranteed minimum PREN >= 40 specification rules',
    overview: 'Tungsten- and copper-enhanced Super Duplex grade offering combined seawater immunity and improved mineral-acid tolerance.',
    applications: 'Flue-gas desulfurization, subsea manifolds, seawater injection pumps, offshore chemical injection',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  inconel_600: {
    uns: 'UNS N06600',
    family: 'Nickel-Chromium-Iron Superalloy',
    chemistry: 'Nickel ~72% min (Ni+Co), Chromium 14–17%, Iron 6–10% per ASTM B564 / B166 / B366',
    mechanical: 'Properties depend on product form and hot-finished/annealed condition per ASTM specification; confirm against MTC',
    heatTreatment: 'Solution annealed / stress-relieved depending on thermal or stress-corrosion target',
    corrosion: 'High resistance to oxidation up to ~1095 °C dry air, chloride stress-corrosion cracking, and dry chlorine/HCl gas',
    differences: 'Higher nickel baseline than Alloy 800 eliminates chloride-ion SCC completely while remaining non-age-hardenable (solid solution)',
    overview: 'Classic nickel-chromium-iron solid-solution alloy favored for extreme heat oxidation, caustic alkalis, and chloride-SCC immunity.',
    applications: 'Thermal heat-treating muffles, caustic evaporators, nuclear steam generators, chemical heaters',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  inconel_601: {
    uns: 'UNS N06601',
    family: 'Aluminium-Enhanced Nickel-Chromium High-Temp Alloy',
    chemistry: 'Nickel (~58–63%), Chromium (~21–25%), Aluminium (~1.0–1.7%) added for protective alumina oxide scale',
    mechanical: 'Verified against applicable ASTM B166 / B564 product standard and anneal condition',
    heatTreatment: 'Solution annealed for optimal high-temperature creep rupture performance',
    corrosion: 'Forms tightly adherent aluminium oxide scale resisting spalling during severe thermal cycling in oxidizing/carburizing gases',
    differences: 'Significantly better cyclic high-temperature oxidation/spalling resistance than Inconel 600 due to higher Cr and ~1.4% Al',
    overview: 'High-temperature nickel-chromium alloy fortified with aluminium to resist extreme cyclic thermal oxidation and spalling.',
    applications: 'Industrial furnace retorts, petrochemical flare assemblies, radiant heater tubes, catalyst grids',
    sources: [REFERENCE_SOURCES.astm],
  },
  inconel_625: {
    uns: 'UNS N06625',
    family: 'Nickel-Chromium-Molybdenum-Niobium Superalloy',
    chemistry: 'Nickel ~58% min, Chromium 20–23%, Molybdenum 8–10%, Niobium+Ta 3.15–4.15% per ASTM B564 / B446 / B366',
    mechanical: 'High yield and fatigue strength across cryogenic to ~980 °C ranges without requiring age hardening (Grade 1 vs Grade 2 anneal limits apply per ASTM B443/B564)',
    heatTreatment: 'Annealed (Grade 1 for corrosion service up to ~600 °C) or Solution Annealed (Grade 2 for creep above ~600 °C)',
    corrosion: 'Near-immune to seawater crevice pitting, phosphoric acid, organic acids, and sour H2S environments (NACE MR0175 recognized forms)',
    differences: 'Molybdenum and niobium stiffening produces much higher strength and wet pitting/crevice protection than Inconel 600',
    overview: 'Versatile Mo-Nb-strengthened nickel superalloy uniting severe wet-corrosion immunity with cryogenic-to-high-heat structural strength.',
    applications: 'Offshore flare booms, sour gas completions, seawater heat-exchanger bellows, chemical scrubbers',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  inconel_718: {
    uns: 'UNS N07718',
    family: 'Precipitation-Hardenable Nickel-Chromium Alloy',
    chemistry: 'Nickel ~50–55%, Chromium 17–21%, Molybdenum ~2.8–3.3%, Niobium ~4.75–5.5%, Titanium & Aluminium age hardeners per ASTM B637 / B564',
    mechanical: 'Very high tensile and yield strength achieved after precipitation aging; confirm exact solution + aged condition on MTC',
    heatTreatment: 'Solution treated + two-step age-hardened; slow aging kinetics prevent strain-age weld cracking',
    corrosion: 'High resistance to oxidation, chloride SCC, and sour oilfield media up to ~700 °C',
    differences: 'Age-hardenable for vastly higher yield/tensile strength than solid-solution Inconel 600/625; primary choice for high-load bolting & shafts',
    overview: 'Age-hardenable superalloy delivering ultrahigh mechanical strength, fatigue resistance, and thermal stability up to ~700 °C.',
    applications: 'Gas turbine fasteners, downhole oilfield tools, aerospace manifolds, high-pressure reactor bolting',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  incoloy_800: {
    uns: 'UNS N08800 / N08810 / N08811',
    family: 'Iron-Nickel-Chromium High-Temperature Alloy',
    chemistry: 'Nickel 30–35%, Chromium 19–23%, Iron ~39.5% min, Aluminium + Titanium controlled per 800 / 800H / 800HT',
    mechanical: 'High-temperature creep rupture values governed by 800 vs 800H/HT carbon & grain-size controls per ASTM B564 / B407 / B366',
    heatTreatment: 'Annealed (800) or high-temperature solution annealed (800H/HT) for coarse ASTM grain size',
    corrosion: 'Strong resistance to carburization, nitridation, internal oxidation, and high-temperature steam',
    differences: 'Lower nickel/higher iron makes Alloy 800/800H more economical than Inconel 600 in dry ethylene cracker & steam reformer headers',
    overview: 'Chromium-nickel-iron alloy tailored for thermal structural integrity, reformer pigtails, and carburizing heat service.',
    applications: 'Ethylene pyrolysis manifolds, ammonia steam reformers, heat-exchanger tubing, power boiler superheaters',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  incoloy_825: {
    uns: 'UNS N08825',
    family: 'Molybdenum-Copper Stabilized Nickel-Iron-Chromium Alloy',
    chemistry: 'Nickel 38–46%, Chromium 19.5–23.5%, Molybdenum 2.5–3.5%, Copper 1.5–3.0%, Titanium stabilized per ASTM B564 / B425 / B366',
    mechanical: 'Ductile annealed alloy properties verified against applicable ASTM forging/bar/fitting spec',
    heatTreatment: 'Stabilizing anneal at ~940 °C',
    corrosion: 'Resists both oxidizing and reducing acids (sulfuric, phosphoric), chloride SCC, and sour oilfield brine',
    differences: 'Added Mo & Cu distinguish 825 from 800 specifically for wet aqueous acid & sour gas corrosion rather than dry furnace scaling',
    overview: 'Titanium-stabilized Ni-Fe-Cr-Mo-Cu alloy bridging 904L/Alloy 20 and higher-cost Hastelloy grades in wet acid/sour media.',
    applications: 'Acid pickling lines, oil & gas flowlines, pollution-control scrubbers, nuclear fuel reprocessing',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  monel_400: {
    uns: 'UNS N04400',
    family: 'Nickel-Copper Solid-Solution Alloy',
    chemistry: 'Nickel ~63.0% min, Copper ~28.0–34.0%, Iron <= 2.5%, Manganese <= 2.0% per ASTM B564 / B164 / B165 / B366',
    mechanical: 'Mechanical values depend on annealed vs stress-relieved/cold-drawn product form per ASTM edition; confirm on MTC',
    heatTreatment: 'Annealed (or hot-finished / stress-relieved); cannot be age-hardened by heat treatment',
    corrosion: 'High immunity to fast-flowing seawater, hydrofluoric acid across all concentrations (deaerated), caustics, and brines',
    differences: 'Single-phase solid solution (very tough down to liquid-hydrogen temperatures); requires K-500 variant if high yield strength is needed',
    overview: 'Workhorse ~67Ni-30Cu marine & chemical alloy combining seawater velocity resistance, sub-zero toughness, and HF acid durability.',
    applications: 'HF alkylation units, offshore splash-zone sheathing, marine pumps/valves, seawater condensers',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  monel_r405: {
    uns: 'UNS N04405',
    family: 'Free-Machining Nickel-Copper Alloy Bar',
    chemistry: 'Nominal 67Ni-30Cu chemistry matching Monel 400 with controlled Sulfur (0.025–0.060%) for chip breaking per ASTM B164',
    mechanical: 'Cold-drawn & annealed mechanical specifications per ASTM B164 bar diameter limits',
    heatTreatment: 'Cold drawn / stress relieved for screw-machine stock',
    corrosion: 'Virtually identical marine and reducing-chemical resistance to Monel 400, though sulfur makes it unsuitable for welding',
    differences: 'Added sulfur produces clean screw-machine chips for high-speed turned fasteners/valve parts; avoid welding R-405',
    overview: 'Free-machining variant of Monel 400 formulated exclusively for automatic CNC bar turning and non-welded valve parts.',
    applications: 'Water-meter shafts, valve stem pins, automatic screw-machine hardware, marine connectors',
    sources: [REFERENCE_SOURCES.astm],
  },
  monel_k500: {
    uns: 'UNS N05500',
    family: 'Age-Hardenable Nickel-Copper-Aluminium Alloy',
    chemistry: 'Monel 400 Ni-Cu base with Aluminium (2.3–3.15%) and Titanium (0.35–0.85%) additions per ASTM B865 / B564 / F468',
    mechanical: 'Precipitation hardening roughly doubles tensile and triples yield strength vs annealed Monel 400; verify age state on MTC',
    heatTreatment: 'Solution annealed and precipitation age-hardened for controlled hours',
    corrosion: 'Retains Monel 400 marine/seawater/HF acid immunity alongside non-magnetic high yield strength',
    differences: 'Chosen over Monel 400 whenever marine corrosion defense must pair with high shaft torque, spring load, or bolting clamping strength',
    overview: 'Precipitation-hardenable nickel-copper alloy delivering ultra-high strength alongside non-magnetic seawater resistance.',
    applications: 'Marine propeller shafts, non-magnetic drill collars, pump impellers, high-strength subsea bolting',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  nickel_200: {
    uns: 'UNS N02200',
    family: 'Commercially Pure Wrought Nickel (99.6% Nominal)',
    chemistry: 'Nickel + Cobalt >= 99.0% min, Carbon <= 0.15% max per ASTM B160 / B161 / B162 / B564',
    mechanical: 'Ductile pure metal properties vary by annealed vs cold-worked temper per product standard',
    heatTreatment: 'Annealed; maintains good workability, thermal conductivity, and electrical conductivity',
    corrosion: 'Virtually immune to hot concentrated alkalis (sodium & potassium hydroxide), dry halogens, and neutral salts',
    differences: 'Permits up to 0.15% carbon; for continuous process service above 315 °C [600 °F], low-carbon Nickel 201 is mandatory to avoid graphitization',
    overview: 'Commercially pure ferromagnetic wrought nickel valued for caustic soda handling, product purity, and electrical/thermal conduction.',
    applications: 'Caustic soda evaporators below 315 °C, food-grade synthetic processing, alkali battery housings',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  nickel_201: {
    uns: 'UNS N02201',
    family: 'Low-Carbon Commercially Pure Wrought Nickel',
    chemistry: 'Nickel + Cobalt >= 99.0% min with Carbon tightly restricted to <= 0.02% max per ASTM B160 / B161 / B162 / B564',
    mechanical: 'Slightly lower annealed yield strength than Nickel 200 due to 0.02% carbon cap; dual-certified 200/201 stock commonly used',
    heatTreatment: 'Annealed for optimal high-temperature ductility and intergranular stability',
    corrosion: 'Matches Nickel 200 caustic immunity while eliminating intergranular carbon/graphite embrittlement above 315 °C',
    differences: 'Low 0.02% carbon ceiling unlocks continuous ASME pressure vessel service between 315 °C and 650 °C without embrittlement',
    overview: 'Low-carbon pure wrought nickel specifically required for elevated-temperature caustic concentration and thermal alkali vessels.',
    applications: 'High-temperature NaOH/KOH fusion pots, chlor-alkali converters, molten salt heating vessels',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  hastelloy_c276: {
    uns: 'UNS N10276',
    family: 'Nickel-Molybdenum-Chromium-Tungsten Superalloy',
    chemistry: 'Nickel base, Molybdenum 15–17%, Chromium 14.5–16.5%, Iron 4–7%, Tungsten 3–4.5%, low Carbon <= 0.01–0.02% per ASTM B564 / B574 / B366',
    mechanical: 'Confirm exact annealed mechanical limits against ASTM specification (flange forging B564 vs bar B574 vs fitting B366)',
    heatTreatment: 'Solution annealed at ~1120 °C and rapidly quenched',
    corrosion: 'Universal workhorse against wet chlorine gas, hypochlorite, ferric/cupric chlorides, mixed acids, and severe pitting/crevice attack',
    differences: 'Extra-low carbon & silicon curb grain-boundary weld precipitates so welded joints enter service directly; C-22 adds higher Cr for stronger oxidizing acids',
    overview: 'Premier nickel-molybdenum-chromium corrosion superalloy proven across both oxidizing and reducing chemical environments.',
    applications: 'FGD flue gas scrubbers, pharmaceutical chlorination reactors, acetic acid synthesis, sour gas recovery',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  hastelloy_c22: {
    uns: 'UNS N06022',
    family: 'High-Chromium Nickel-Molybdenum-Tungsten Alloy',
    chemistry: 'Chromium ~20–22.5%, Molybdenum ~12.5–14.5%, Tungsten ~2.5–3.5%, Iron ~2–6%, Nickel balance per ASTM B564 / B574 / B366',
    mechanical: 'Verify room-temperature annealed mechanical values directly on material test certificate',
    heatTreatment: 'Solution annealed and rapidly water quenched',
    corrosion: 'Elevated ~22% Chromium yields superior resistance to oxidizing acid chlorides, wet chlorine, nitric mixtures, and localized pitting vs C-276',
    differences: 'Contains roughly 6% more Cr than C-276, making C-22 stronger under oxidizing and complex mixed chemical process streams',
    overview: 'Versatile high-chromium Ni-Cr-Mo alloy offering upgraded oxidizing-acid resistance and exceptional weld thermal stability.',
    applications: 'Hazardous waste incineration scrubbers, pharma API reactors, pulp-bleaching mixers, ferric chloride heat exchangers',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  hastelloy_c2000: {
    uns: 'UNS N06200',
    family: 'Copper-Enhanced Nickel-Chromium-Molybdenum Alloy',
    chemistry: 'Chromium ~22–24%, Molybdenum ~15–17%, Copper ~1.3–1.9%, Nickel balance per ASTM B564 / B574 / B575',
    mechanical: 'Confirm exact ASTM specification edition minimums per product form',
    heatTreatment: 'Solution annealed and quenched',
    corrosion: 'Intentional ~1.6% Copper addition expands protection in warm sulfuric, hydrofluoric, and dilute hydrochloric acids while keeping high oxidizing resistance',
    differences: 'Combines high Cr of C-22 with higher Mo + Copper, bridging oxidizing and strong reducing acid capability in one alloy',
    overview: 'Cu-modified Ni-Cr-Mo superalloy broadening chemical process flexibility across multi-acid reactor equipment.',
    applications: 'Multi-purpose fine-chemical reactors, mixed acid recovery, aggressive plate heat exchangers',
    sources: [REFERENCE_SOURCES.astm],
  },
  hastelloy_b2: {
    uns: 'UNS N10665',
    family: 'Nickel-Molybdenum Reducing-Acid Alloy',
    chemistry: 'Molybdenum ~26–30%, Iron <= 2.0%, Chromium <= 1.0%, Nickel balance per ASTM B564 / B335 / B366',
    mechanical: 'Confirm exact ASTM forging/bar/fitting mechanical limits per specification edition',
    heatTreatment: 'Solution annealed at ~1065 °C followed by rapid water quench',
    corrosion: 'Specifically engineered for severe reducing acids (boiling hydrochloric, pure sulfuric, acetic, and hydrogen chloride gas)',
    differences: 'Low chromium makes B-2 outstanding in non-oxidizing HCl/H2SO4, yet rapidly corroded if oxidizing ferric/cupric salts are present (unlike C-276)',
    overview: 'High-molybdenum nickel alloy tailored explicitly for aggressive non-oxidizing hydrochloric and sulfuric acid processes.',
    applications: 'Hydrochloric acid concentration, ethylbenzene/cumene catalysts, glacial acetic acid stills',
    sources: [REFERENCE_SOURCES.astm],
  },
  hastelloy_b3: {
    uns: 'UNS N10675',
    family: 'Thermally Stabilized Nickel-Molybdenum Alloy',
    chemistry: 'Molybdenum ~27–32%, Chromium 1.0–3.0%, Iron 1.0–3.0%, Manganese/Silicon controlled, Nickel balance per ASTM B564 / B574 / B366',
    mechanical: 'Higher thermal stability during intermediate fabrication than B-2; verify exact spec minima on MTC',
    heatTreatment: 'Solution annealed and water quenched',
    corrosion: 'Maintains B-2 hydrochloric/sulfuric reducing-acid immunity while reducing risk of fabrication embrittlement in 550–850 °C weld zones',
    differences: 'Replaces B-2 in complex welded components because tailored Fe/Cr chemistry slows deleterious intermetallic Ni4Mo phase formation',
    overview: 'Second-generation Ni-Mo alloy combining severe HCl reducing-acid resistance with markedly improved weld-fabrication stability.',
    applications: 'Welded HCl distillation columns, pharmaceutical acid catalysis, alkylation reactors',
    sources: [REFERENCE_SOURCES.astm],
  },
  ti_gr1: {
    uns: 'UNS R50250',
    family: 'Commercially Pure Titanium (Highest Ductility)',
    chemistry: 'Unalloyed Titanium with lowest permitted Oxygen (~0.18% max) & Iron (~0.20% max) per ASTM B265 / B338 / B381',
    mechanical: 'Softest and most ductile CP Titanium grade for deep drawing and plate forming; verify exact minima per ASTM product form',
    heatTreatment: 'Annealed condition',
    corrosion: 'Passive TiO2 oxide barrier grants complete seawater immunity, wet chlorine gas resistance, and oxidizing acid durability',
    differences: 'Significantly more cold-formable (for plate exchangers/deep-drawn shapes) than Grade 2, with lower tensile yield strength',
    overview: 'Softest commercially pure titanium grade favored for intricate cold forming, explosive cladding, and gasketed plates.',
    applications: 'Plate-and-frame seawater heat exchangers, clad pressure vessels, chlor-alkali anodes',
    sources: [REFERENCE_SOURCES.astm],
  },
  ti_gr2: {
    uns: 'UNS R50400',
    family: 'Commercially Pure Industrial Titanium Workhorse',
    chemistry: 'Unalloyed Titanium (O <= 0.25% max, Fe <= 0.30% max per ASTM B381 / B338 / B265 / B348)',
    mechanical: 'Well-balanced strength and ductility for piping, flanges, and condenser tubes; verify exact minimums by product form',
    heatTreatment: 'Annealed; stress-relieved after heavy welding where indicated',
    corrosion: 'Immune to natural seawater, brine, wet chlorine, nitric acid, and biofouling without external coating',
    differences: 'Combines weldability and formability with higher strength than Grade 1; lower strength than Ti-6Al-4V (Grade 5)',
    overview: 'Standard industrial commercially pure titanium grade uniting zero-corrosion seawater reliability, weldability, and half-steel density.',
    applications: 'MSF desalination evaporators, offshore seawater heat exchangers, bleach washers, PTA chemical loops',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  ti_gr5: {
    uns: 'UNS R56400 (Ti-6Al-4V)',
    family: 'Alpha-Beta Titanium Alloy (High Strength)',
    chemistry: 'Aluminium ~5.5–6.75%, Vanadium ~3.5–4.5%, Titanium balance per ASTM B381 / B348 / B265',
    mechanical: 'Substantially higher tensile & yield strength than unalloyed Grades 1–2; verify annealed vs STA condition on MTC',
    heatTreatment: 'Supplied annealed or Solution Treated & Aged (STA); specialized weld consumables required',
    corrosion: 'Strong seawater & chemical resistance slightly less tolerant to crevice attack in hot brines than Grade 7/12, far stronger mechanically',
    differences: 'Workhorse aerospace & high-stress structural alloy with strength over double Grade 2, though much harder to cold-bend',
    overview: 'Premier high-strength alpha-beta Ti-6Al-4V alloy used across aerospace tooling, high-pressure marine hardware, and structural bolting.',
    applications: 'Subsea actuator manifolds, high-strength fasteners, turbine rotors, marine shafts, motorsport components',
    sources: [REFERENCE_SOURCES.astm],
  },
  ti_gr7: {
    uns: 'UNS R52400 (Ti-0.15Pd)',
    family: 'Palladium-Stabilized Corrosion Titanium',
    chemistry: 'Unalloyed Grade 2 Titanium matrix alloyed with 0.12–0.25% Palladium per ASTM B381 / B338 / B265',
    mechanical: 'Mechanically matches Grade 2 titanium strength and fabricability',
    heatTreatment: 'Annealed condition',
    corrosion: 'Palladium prevents crevice corrosion and widens reducing-acid immunity (hot dilute HCl / H2SO4) far beyond unalloyed Grade 2',
    differences: 'Identical workability and mechanical ratings to Grade 2, specifically upgraded against hot brine crevice attack via Palladium',
    overview: 'Palladium-modified titanium engineered for severe hot chloride brines and mildly reducing acid crevice service.',
    applications: 'Hot chemical brine concentrators, acid-chloride evaporators, geothermal brine heat recovery',
    sources: [REFERENCE_SOURCES.astm],
  },
  ti_gr12: {
    uns: 'UNS R53400 (Ti-0.3Mo-0.8Ni)',
    family: 'Mo-Ni Alloyed Crevice-Resistant Titanium',
    chemistry: 'Molybdenum ~0.2–0.4%, Nickel ~0.6–0.9%, Titanium balance per ASTM B381 / B338 / B265',
    mechanical: 'Higher strength at elevated temperatures (~260–315 °C) than pure Grade 2',
    heatTreatment: 'Annealed; readily weldable using standard titanium inert gas shielding',
    corrosion: 'Cost-effective crevice-corrosion upgrade over Grade 2 in hot brine (~200 °C) without expensive Palladium content',
    differences: 'Bridges economical Grade 2 and costly Grade 7 for intermediate reducing and crevice brine temperatures',
    overview: 'Molybdenum-nickel titanium grade delivering hot brine crevice protection and higher thermal strength without palladium cost.',
    applications: 'Shell-and-tube chemical heat exchangers, geothermal wells, hot brine heaters',
    sources: [REFERENCE_SOURCES.astm],
  },
  cu_c70600: {
    uns: 'UNS C70600 (90/10 Cupro-Nickel)',
    family: '90-10 Copper-Nickel Marine Alloy',
    chemistry: 'Copper ~88.6% nominal, Nickel 9.0–11.0%, Iron 1.0–1.8%, Manganese 1.0% max per ASTM B151 / B171 / B466',
    mechanical: 'Verified against applicable ASTM plate, pipe, or bar specification temper',
    heatTreatment: 'Annealed or light cold-worked temper',
    corrosion: 'Outstanding seawater resistance combined with natural marine biofouling resistance (copper ion surface effect)',
    differences: 'Higher iron-modified seawater velocity limit up to ~3.5 m/s before moving up to 70/30 Cu-Ni (C71500) for harsher erosion',
    overview: 'Marine-standard 90/10 Copper-Nickel alloy combining reliable seawater endurance and intrinsic marine biofouling deterrence.',
    applications: 'Offshore firewater ring mains, shipboard seawater ballast lines, marine condenser tube sheets',
    sources: [REFERENCE_SOURCES.astm],
  },
  cu_c71500: {
    uns: 'UNS C71500 (70/30 Cupro-Nickel)',
    family: '70-30 Copper-Nickel Alloy',
    chemistry: 'Copper balance, Nickel 29.0–33.0%, Iron 0.40–1.0%, Manganese 1.0% max per ASTM B151 / B171 / B466',
    mechanical: 'Higher strength and erosion tolerance than 90/10 C70600 per ASTM temper spec',
    heatTreatment: 'Annealed or drawn-stress-relieved condition',
    corrosion: 'Handles higher seawater velocities, polluted harbor water, and ammonia impingement better than 90/10 Cu-Ni',
    differences: 'Contains 30% Ni vs 10% in C70600 for stronger impingement erosion defense in high-velocity marine condensers',
    overview: 'Heavy-duty 70/30 Copper-Nickel alloy engineered for turbulent seawater condensers and severe marine impingement duty.',
    applications: 'Naval seawater condensers, offshore heat-exchanger channels, coastal power cooling systems',
    sources: [REFERENCE_SOURCES.astm],
  },
  cu_c11000: {
    uns: 'UNS C11000 (ETP Copper)',
    family: 'Electrolytic Tough Pitch Pure Copper (99.90% min)',
    chemistry: 'Copper >= 99.90% min (including small oxygen balance) per ASTM B187 / B152',
    mechanical: 'Varies widely across soft annealed (O60) to hard drawn (H04) electrical busbar tempers',
    heatTreatment: 'Annealed or cold drawn; avoid hydrogen reducing atmosphere above ~370 °C (hydrogen embrittlement risk)',
    corrosion: 'Clean atmospheric and fresh water durability; forms natural cuprous patina',
    differences: 'Highest electrical conductivity standard copper for busbars; for brazing/welding in reducing gas, deoxidized C12200 is selected',
    overview: 'High-conductivity Electrolytic Tough Pitch copper utilized primarily for earthing busbars, conductive rods, and utility terminals.',
    applications: 'Electrical grounding bars, switchgear busbars, non-sparking mechanical pins, thermal blocks',
    sources: [REFERENCE_SOURCES.astm],
  },
  cu_c12200: {
    uns: 'UNS C12200 (DHP Copper)',
    family: 'Phosphorus-Deoxidized High-Residual-Phosphorus Copper',
    chemistry: 'Copper >= 99.90% min, Phosphorus 0.015–0.040% per ASTM B75 / B88 / B152',
    mechanical: 'Specified per light annealed or drawn ASTM temper',
    heatTreatment: 'Deoxidized chemistry eliminates hydrogen embrittlement during welding and hard brazing',
    corrosion: 'Dependable fresh water, steam condensate, and refrigerant compatibility',
    differences: 'Deoxidized with phosphorus so pipes/flanges can be brazed or welded cleanly without oxygen blisters (unlike ETP C11000)',
    overview: 'Phosphorus-deoxidized pure copper suited cleanly for brazed HVAC refrigeration headers, heat pipes, and welded copper lines.',
    applications: 'HVAC chiller headers, vacuum brazing flanges, refrigeration manifolds, clean condensate loops',
    sources: [REFERENCE_SOURCES.astm],
  },
  cu_b61_b62: {
    uns: 'UNS C92200 (B61) / C83600 (B62)',
    family: 'Cast Steam & Valve Bronze Alloys',
    chemistry: 'Tin-Lead-Zinc-Copper cast bronze compositions per ASTM B61 (Steam Bronze) & ASTM B62 (85-5-5-5 Ounce Metal)',
    mechanical: 'Cast foundry tensile/yield limits per ASTM B61 / B62 sand-cast or centrifugal specifications',
    heatTreatment: 'Supplied as-cast; non-hardenable pressure castings',
    corrosion: 'Strong immunity to fresh water, seawater, saturated low-pressure steam, and neutral brines without dezincification',
    differences: 'ASTM B61 (Navy M) accepts higher steam pressures/temperatures than general-purpose ASTM B62 plumbing bronze',
    overview: 'Pressure-tight cast valve and steam bronze alloys serving utility shipboard piping, flanged valves, and non-corroding adapters.',
    applications: 'Marine ballast valves, steam control fittings, municipal water flanges, fire-pump manifolds',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  wpb: {
    uns: 'UNS K03006 (ASTM A234 WPB)',
    family: 'Wrought Carbon Steel Fitting Grade',
    chemistry: 'C 0.30% max, Mn 0.29–1.06%, P 0.050% max, S 0.058% max, Si 0.10% min, Cr 0.40% max, Mo 0.15% max (Cu+Ni+Cr+Mo <= 1.00% per ASTM A234)',
    mechanical: 'ASTM A234 WPB room-temp: Tensile 415–655 MPa [60–95 ksi], Yield 240 MPa [35 ksi] min (verified per fitting heat MTC)',
    heatTreatment: 'Hot-formed fittings finished within normalizing range or heat treated per ASTM A234 rules; stress-relieved as specified',
    corrosion: 'Plain carbon steel requiring pipeline corrosion allowance or protective coating against moisture',
    differences: 'Mates directly with ASTM A106 Gr. B / A53 Gr. B pipe; sub-zero service requires A420 WPL6 and higher-Cr steam requires A234 WP11/WP22',
    overview: 'Primary industry carbon steel specification covering wrought seamless and welded elbows, tees, reducers, and caps.',
    applications: 'Refinery utility runs, steam distribution, compressed air mains, structural oilfield piping',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  wpc: {
    uns: 'UNS K03501 (ASTM A234 WPC)',
    family: 'Higher-Strength Carbon Steel Fitting Grade',
    chemistry: 'Higher tensile carbon-manganese steel balance within ASTM A234 limits',
    mechanical: 'Higher minimum tensile/yield requirement than WPB (paired with A106 Grade C pipe); confirm exact values on MTC',
    heatTreatment: 'Normalized or normalized & tempered as required by thickness/forming route',
    corrosion: 'Standard industrial carbon steel requiring corrosion protection or process allowance',
    differences: 'Step up in minimum tensile strength compared to standard WPB for matching A106 Gr. C header lines',
    overview: 'Higher-strength wrought carbon steel fitting grade matched directly to Grade C seamless boiler and steam lines.',
    applications: 'High-pressure power boiler feed lines, elevated-pressure refinery manifolds',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  wpl6: {
    uns: 'UNS K03006 (ASTM A420 WPL6)',
    family: 'Low-Temperature Wrought Carbon Steel Fitting Grade',
    chemistry: 'Killed fine-grain low-carbon manganese steel strictly controlled per ASTM A420 WPL6',
    mechanical: 'Charpy V-Notch impact tested at -46 °C [-50 °F] to verify fracture resistance; tensile/yield per A420',
    heatTreatment: 'Mandatory normalizing, normalizing & tempering, or quenching & tempering for impact toughness',
    corrosion: 'Standard carbon steel corrosion handling in cold non-corrosive hydrocarbon/refrigeration gases',
    differences: 'Low-temperature wrought fitting equivalent of A350 LF2 flanges & A333 Gr. 6 pipes (unlike A234 WPB which lacks mandatory CVN testing)',
    overview: 'Normalized low-temperature carbon steel fitting grade engineered for sub-zero piping down to -46 °C.',
    applications: 'Chilled gas pipelines, ammonia refrigeration, LNG/LPG auxiliary lines, sub-zero industrial plants',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  wpl3: {
    uns: 'UNS K31918 (ASTM A420 WPL3)',
    family: '3.5% Nickel Low-Temperature Fitting Grade',
    chemistry: '3.5% Nickel alloyed wrought steel per ASTM A420 WPL3',
    mechanical: 'Impact tested down to -101 °C [-150 °F] per ASTM A420 specification requirements',
    heatTreatment: 'Normalized & tempered or quenched & tempered',
    corrosion: 'Suited for dry ultra-cold hydrocarbon and industrial liquefied gases',
    differences: 'Extends low-temperature ductility to -101 °C vs -46 °C in WPL6 via 3.5% Nickel content',
    overview: '3.5% Nickel low-temperature wrought pipe fitting grade built for cryogenic ethylene and deep sub-zero processes.',
    applications: 'Cryogenic ethylene units, cold boxes, sub-zero separation trains',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  wphy: {
    uns: 'High-Yield HSLA Pipeline Fitting (MSS SP-75 / ASTM A860)',
    family: 'High-Strength Low-Alloy Pipeline Fitting',
    chemistry: 'Controlled carbon-equivalent micro-alloyed steel (Nb/V/Ti) engineered for field pipeline welding',
    mechanical: 'Designation number denotes minimum yield strength in ksi (WPHY 42 / 52 / 60 / 65 / 70); verify CVN & tensile per MSS SP-75',
    heatTreatment: 'Quenched & tempered or normalized',
    corrosion: 'Requires external pipeline anti-corrosion coating / cathodic protection',
    differences: 'Higher yield strength and tighter dimensional/field-weldability rules than A234 WPB for long-distance transmission pipelines',
    overview: 'High-yield micro-alloyed wrought fittings designed to pair with high-pressure API 5L X-grade transmission pipes.',
    applications: 'Long-distance natural gas transmission, oil gathering headers, compressor stations',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  b7: {
    uns: 'AISI 4140 / 4142 (ASTM A193 Grade B7)',
    family: 'Quenched & Tempered Cr-Mo Alloy Pressure Bolting',
    chemistry: 'Chromium-Molybdenum alloy steel (Cr ~0.80–1.10%, Mo ~0.15–0.25%, C ~0.38–0.48% nominal per A193 B7)',
    mechanical: 'For diameters <= 2-1/2 in.: Tensile 862 MPa [125 ksi] min, Yield 724 MPa [105 ksi] min (values step down for larger diameters per ASTM A193)',
    heatTreatment: 'Quenched and tempered at minimum 593 °C [1100 °F]; note size-dependent strength reductions',
    corrosion: 'Alloy steel requiring PTFE/Xylan coating, zinc/cadmium plating, or hot-dip galvanizing in marine/outdoor plants',
    differences: 'Standard workhorse pressure-flange bolting paired with ASTM A194 Gr. 2H heavy hex nuts; B7M reduces hardness (235 HBW max) for H2S NACE service',
    overview: 'High-tensile chromium-molybdenum stud and bolt grade specified globally for industrial pressure-vessel and pipe flange joints.',
    applications: 'ASME B16.5 pressure flanges, valve bonnets, heat exchangers, boilers, oilfield wellheads',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  b7m: {
    uns: 'AISI 4140 Modified Hardness (ASTM A193 Grade B7M)',
    family: 'Sulfur-Service Hard-Controlled Cr-Mo Alloy Bolting',
    chemistry: 'Cr-Mo alloy steel matching B7 base chemistry with strict hardness ceiling (235 HBW / 99 HRB max)',
    mechanical: 'Lower minimum tensile/yield than standard B7 (typically 100 ksi tensile / 80 ksi yield min) to resist sulfide stress cracking',
    heatTreatment: 'Quenched and higher-temperature tempered + 100% hardness verification per ASTM A193 B7M',
    corrosion: 'Engineered to resist hydrogen-induced sulfide stress cracking (SSC) in wet H2S sour oil/gas environments per NACE MR0175',
    differences: 'Softened temper lowers strength vs B7 specifically to protect fasteners from sudden sour-gas brittle fracture',
    overview: 'Hardness-limited Cr-Mo bolting grade tailored for sour gas fields and exposed H2S refinery flange joints.',
    applications: 'Sour gas pipelines, refinery amine units, acid gas removal skids, NACE pressure vessels',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  b16: {
    uns: 'Cr-Mo-V High-Temp Bolting (ASTM A193 Grade B16)',
    family: 'Vanadium-Bearing Chrome-Moly Alloy Bolting',
    chemistry: 'Chromium-Molybdenum-Vanadium steel (~1% Cr, ~0.55% Mo, ~0.30% V per ASTM A193 B16)',
    mechanical: 'Maintains high tensile/yield properties up to diameters specified in ASTM A193 (size-dependent limits apply)',
    heatTreatment: 'Quenched and tempered at minimum 650 °C [1200 °F]',
    corrosion: 'Resists creep and thermal bolt-load relaxation up to ~540 °C better than standard Grade B7',
    differences: 'Vanadium addition prevents bolt tension loss on steam turbine casings and superheaters operating hotter than B7 limits (~425 °C)',
    overview: 'High-temperature Cr-Mo-V alloy bolting grade resistant to stress relaxation in steam turbines and high-heat headers.',
    applications: 'Steam turbine casings, superheated boiler flanges, high-pressure power valves',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  l7: {
    uns: 'AISI 4140 Low-Temp (ASTM A320 Grade L7 / L7M)',
    family: 'Sub-Zero Impact-Tested Alloy Steel Bolting',
    chemistry: 'Chromium-Molybdenum steel conforming to ASTM A320 L7 (L7M caps hardness <= 235 HBW for sour cold service)',
    mechanical: 'Tensile/yield aligned with B7 dimensions plus mandatory Charpy V-Notch impact test at -101 °C [-150 °F]',
    heatTreatment: 'Quenched and tempered with mandatory lot impact testing per ASTM A320',
    corrosion: 'Commonly coated (PTFE / zinc) to protect threads in sub-zero condensation conditions',
    differences: 'Tested identically in mechanical strength to B7 while guaranteeing sub-zero Charpy impact toughness down to -101 °C',
    overview: 'Low-temperature alloy steel stud and bolt grade qualified for cryogenic piping and arctic process plants.',
    applications: 'Cryogenic LNG headers, LPG spheres, cold-weather refineries, refrigerated gas skids',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  gr2h: {
    uns: 'ASTM A194 Grade 2H Heavy Hex Nut',
    family: 'Quenched & Tempered Heavy Hex Carbon Steel Nut',
    chemistry: 'Medium carbon steel (~0.40% C min) with controlled P/S limits per ASTM A194 Gr. 2H',
    mechanical: 'ASTM A194 Gr. 2H Hardness 248–352 HBW (or 22–35 HRC); proof load stress (~175 ksi equivalent per thread series) designed to match A193 B7 bolts without thread stripping',
    heatTreatment: 'Quenched and tempered',
    corrosion: 'Available bare, black oxide, PTFE coated, or hot-dip galvanized',
    differences: 'Heavy hex geometry + heat treatment allow full tensioning of B7 studs without nut dilation; matches A193 B7/L7 cleanly (use Gr. 4/7 with A320 L7 where sub-zero nut impact is mandated)',
    overview: 'Heavy-duty quenched and tempered carbon steel heavy hex nut engineered as the standard mate for A193 Grade B7 bolting.',
    applications: 'Refinery piping flanges, high-pressure boiler joints, heat exchangers, heavy structural clamps',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  b8: {
    uns: 'AISI 304 Bolting (ASTM A193 Grade B8 Class 1 & 2)',
    family: 'Austenitic Stainless Pressure Bolting',
    chemistry: 'Type 304 (18Cr-8Ni) stainless steel bar/forged bolting per ASTM A193 B8',
    mechanical: 'Class 1 (Annealed): Tensile 517 MPa [75 ksi] min, Yield 207 MPa [30 ksi] min. Class 2 (Strain-Hardened, <= 3/4"): Tensile 869 MPa [125 ksi] min, Yield 690 MPa [100 ksi] min (steps down > 3/4")',
    heatTreatment: 'Class 1 is carbide solution treated; Class 2 is solution treated + cold strain-hardened (verify required Class)',
    corrosion: 'General stainless resistance to atmospheric rust, mild chemicals, and clean water; use B8M in marine/chloride air',
    differences: 'Class 2 B8 reaches nearly double the yield strength of Class 1 at diameters up to 1.5", though strain-hardened Class 2 should be verified before high-temp use',
    overview: 'Pressure-vessel stainless bolting specification available in soft Class 1 and high-strength strain-hardened Class 2.',
    applications: 'Stainless flanged piping joints, waterworks pumps, chemical storage nozzles, utility equipment',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  b8m: {
    uns: 'AISI 316 Bolting (ASTM A193 Grade B8M Class 1 & 2)',
    family: 'Molybdenum Stainless Pressure Bolting',
    chemistry: 'Type 316 (16Cr-12Ni-2Mo) molybdenum stainless steel per ASTM A193 B8M',
    mechanical: 'Class 1: Tensile 517 MPa [75 ksi] min, Yield 207 MPa [30 ksi] min. Class 2 (<= 3/4"): Tensile 758 MPa [110 ksi] min, Yield 655 MPa [95 ksi] min (steps down with diameter)',
    heatTreatment: 'Carbide solution treated (Class 1) or strain-hardened (Class 2)',
    corrosion: 'Molybdenum protects bolted joints against coastal chloride pitting and chemical fumes where 304/B8 develops rust staining',
    differences: 'Significantly better coastal/chemical corrosion resistance than B8 (304); paired with ASTM A194 Grade 8M nuts',
    overview: 'Molybdenum-alloyed stainless steel bolting grade engineered for marine, coastal, and chemical process flange assemblies.',
    applications: 'Offshore utility skids, chemical plant flanges, desalination modules, coastal HVAC plants',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  iso_a2_70: {
    uns: 'ISO 3506-1 / 2 Property Class A2-70 (Type 304 Group)',
    family: 'Metric Cold-Worked Stainless Fastener Property Class',
    chemistry: 'Austenitic A2 steel group (304 / 304L family) per ISO 3506 chemical brackets',
    mechanical: 'ISO 3506-1 A2-70: Tensile Strength (Rm) 700 MPa min, 0.2% Proof Stress (Rp0.2) 450 MPa min (verified by diameter/head size)',
    heatTreatment: 'Cold-worked (strain-hardened via heading/thread rolling); not heat-treated; note metric property class differs fundamentally from ASTM A193 grade',
    corrosion: 'Clean indoor/outdoor atmospheric durability; marine salt mist requires A4-70',
    differences: 'ISO A2-70 defines a metric fastener property class (~700 MPa tensile) via cold work, distinct from ASTM A193 B8 Class 1/2 inch-series pressure bolting',
    overview: 'Standard metric 304-group stainless property class providing clean corrosion defense and solid cold-worked clamping strength.',
    applications: 'Machinery assembly, solar mounting frames, sanitary machine guards, general plant equipment',
    sources: [REFERENCE_SOURCES.isoFasteners, REFERENCE_SOURCES.asme],
  },
  iso_a4_70_80: {
    uns: 'ISO 3506-1 / 2 Property Class A4-70 & A4-80 (Type 316 Group)',
    family: 'Marine Metric Cold-Worked Stainless Property Class',
    chemistry: 'Molybdenum-bearing austenitic A4 steel group (316 / 316L family) per ISO 3506',
    mechanical: 'ISO 3506-1 A4-70: Tensile (Rm) 700 MPa min, Proof Stress (Rp0.2) 450 MPa min (A4-80 steps tensile min to 800 MPa; verify diameter limits)',
    heatTreatment: 'Cold-worked to 70 or 80 tensile class; lubricate threads with anti-seize during high-torque installation to avoid stainless galling',
    corrosion: 'Molybdenum resists marine coastal salt spray, swimming-pool chloride vapors, and mild industrial chemicals',
    differences: 'A4-80 achieves 800 MPa tensile vs 700 MPa in A4-70 via greater cold work; verify metric ISO 3506 vs ASTM A193 B8M project codes',
    overview: 'Marine-grade metric 316 stainless steel property class widely specified for coastal equipment and chemical assemblies.',
    applications: 'Marine deck fittings, coastal railings, desalination assemblies, pharmaceutical equipment',
    sources: [REFERENCE_SOURCES.isoFasteners, REFERENCE_SOURCES.asme],
  },
  a106_b: {
    uns: 'UNS K03006 (ASTM A106 Grade B)',
    family: 'Seamless Carbon Steel High-Temp Pipe',
    chemistry: 'C <= 0.30%, Mn 0.29–1.06%, Si >= 0.10% (killed steel) per ASTM A106 Gr. B',
    mechanical: 'Room-temp mechanical minima specified under ASTM A106 Grade B; verify exact pipe heat certificate',
    heatTreatment: 'Hot-finished (normally no heat treat required) or cold-drawn (stress relieved / annealed >= 650 °C)',
    corrosion: 'Carbon steel requiring corrosion allowance or external coating against atmospheric/moisture attack',
    differences: 'Higher silicon killed-steel refining handles elevated temperatures cleanly compared to utility Grade A/A53; pairs with A234 WPB fittings and A105 flanges',
    overview: 'Global standard seamless carbon steel pipe for high-temperature steam, refinery hydrocarbons, and plant process lines.',
    applications: 'Refinery process piping, power boiler lines, oil & gas headers, compressed steam distribution',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  a516_70: {
    uns: 'UNS K02700 (ASTM A516 Grade 70)',
    family: 'Pressure-Vessel Carbon Steel Plate',
    chemistry: 'Carbon-manganese killed plate chemistry with thickness-dependent carbon caps per ASTM A516 Gr. 70',
    mechanical: '70–90 ksi nominal plate tensile class per ASTM A516; Charpy impact options specified for low-temp pressure service',
    heatTreatment: 'Plates <= 40 mm as-rolled or normalized; plates > 40 mm require normalizing under ASTM A516',
    corrosion: 'Boiler & vessel carbon steel requiring standard internal corrosion allowance or clad lining',
    differences: 'Higher tensile strength (70 ksi min vs 60 ksi in Gr. 60) reduces required pressure-vessel wall thickness while preserving good notch toughness',
    overview: 'Fine-grain killed carbon steel pressure-vessel plate favored for boilers, separators, and welded industrial storage drums.',
    applications: 'ASME pressure vessels, oil/gas separators, steam boilers, spherical storage tanks',
    sources: [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  },
  al_6061: {
    uns: 'UNS A96061 (6061-T6)',
    family: 'Precipitation-Hardened Al-Mg-Si Alloy',
    chemistry: 'Aluminium balance with Magnesium (~0.8–1.2%) and Silicon (~0.4–0.8%) plus Cu/Cr modifiers per ASTM B210 / B241',
    mechanical: 'T6 solution heat-treated & artificially aged temper provides strong structural yield; welding lowers local HAZ strength unless post-weld aged',
    heatTreatment: 'T6 Temper (solution heat treated + artificially aged)',
    corrosion: 'Good natural atmospheric & freshwater resistance; light anodizing improves surface wear',
    differences: 'Significantly stronger for structural machining/frames than architectural 6063, while 5083 holds higher marine brine weld strength',
    overview: 'All-purpose structural 6061-T6 aluminium alloy pipe and tube combining high strength, lightweight handling, and clean weldability.',
    applications: 'Pneumatic cylinders, structural trusses, aerospace jigs, lightweight cooling manifolds',
    sources: [REFERENCE_SOURCES.astm],
  },
  al_5083: {
    uns: 'UNS A95083',
    family: 'Non-Heat-Treatable Marine Al-Mg-Mn Alloy',
    chemistry: 'Magnesium (~4.0–4.9%) + Manganese (~0.40–1.0%) aluminium alloy per ASTM B210 / B241',
    mechanical: 'Maintains high as-welded joint strength without artificial aging; avoid continuous service above ~65 °C due to stress-corrosion sensitization',
    heatTreatment: 'Strain-hardened (H-tempers) or annealed (O-temper); non-heat-treatable',
    corrosion: 'Highest seawater and marine atmospheric corrosion immunity among standard commercial aluminium alloys',
    differences: 'Outperforms 6061 in sustained seawater exposure and welded marine hull structures, though less extrudable',
    overview: 'Marine-grade 5083 aluminium alloy built for saltwater structures, cryogenic storage, and welded boatbuilding tubing.',
    applications: 'Shipbuilding frames, offshore helidecks, cryogenic LNG process panels, chemical tankers',
    sources: [REFERENCE_SOURCES.astm],
  },
};

function resolveAlloyKey(gradeLabel, productSlug) {
  const raw = String(gradeLabel || '').trim();
  const s = raw.toLowerCase();

  // Exact specialized tokens first (order matters: check longer/specific before shorter!)
  if (s.includes('304h') || s.includes('wp304h')) return '304h';
  if (s.includes('304l') || s.includes('wp304l')) return '304l';
  if (s.includes('b8m')) return 'b8m';
  if (s.includes('b8c')) return '347';
  if (s.includes('b8t')) return '321';
  if (s.includes('b8') && !s.includes('b8m')) return 'b8';
  if (s.includes('b7m')) return 'b7m';
  if (s.includes('b7')) return 'b7';
  if (s.includes('b16')) return 'b16';
  if (s.includes('b6')) return '410';
  if (s.includes('l7')) return 'l7';
  if (s.includes('2h')) return 'gr2h';
  if (s.includes('a2-70')) return 'iso_a2_70';
  if (s.includes('a4-70') || s.includes('a4-80')) return 'iso_a4_70_80';

  if (s.includes('316ti')) return '316ti';
  if (s.includes('316l') || s.includes('wp316l')) return '316l';
  if (s.includes('316') || s.includes('wp316')) return '316';
  if (s.includes('304') || s.includes('wp304')) return '304';
  if (s.includes('310')) return '310s';
  if (s.includes('321')) return '321';
  if (s.includes('347')) return '347';
  if (s.includes('410')) return '410';
  if (s.includes('420')) return '420';
  if (s.includes('430')) return '430';
  if (s.includes('17-4')) return '17_4ph';
  if (s.includes('904l')) return '904l';
  if (s.includes('31254') || s.includes('254 smo') || s.includes('6mo') || s.includes('f44')) return 's31254';
  if (s.includes('alloy 20') || s.includes('n08020') || s.includes('wpni20')) return 'alloy_20';

  if (s.includes('f51') || s.includes('s31803') || s.includes('2205')) return 'f51_s31803';
  if (s.includes('f60') || s.includes('s32205')) return 'f60_s32205';
  if (s.includes('f53') || s.includes('s32750') || s.includes('2507')) return 'f53_s32750';
  if (s.includes('f55') || s.includes('s32760')) return 'f55_s32760';

  if (s.includes('600') || s.includes('wpnci')) return 'inconel_600';
  if (s.includes('601')) return 'inconel_601';
  if (s.includes('625') || s.includes('wpncmc')) return 'inconel_625';
  if (s.includes('718')) return 'inconel_718';
  if (s.includes('800') || s.includes('wpnic') && !s.includes('wpnicmc')) return 'incoloy_800';
  if (s.includes('825') || s.includes('wpnicmc')) return 'incoloy_825';

  if (s.includes('k-500') || s.includes('k500') || s.includes('n05500')) return 'monel_k500';
  if (s.includes('r-405') || s.includes('r405')) return 'monel_r405';
  if (s.includes('monel') || s.includes('wpnc') || s.includes('n04400')) return 'monel_400';

  if (s.includes('201') || s.includes('wpnl') || s.includes('n02201')) return 'nickel_201';
  if (s.includes('200') && !s.includes('c-2000') || s.includes('wpn') || s.includes('n02200')) return 'nickel_200';

  if (s.includes('c-276') || s.includes('c276') || s.includes('n10276') || s.includes('wphc276')) return 'hastelloy_c276';
  if (s.includes('c-22') || s.includes('c22') || s.includes('n06022') || s.includes('wphc22')) return 'hastelloy_c22';
  if (s.includes('c-2000') || s.includes('n06200')) return 'hastelloy_c2000';
  if (s.includes('b-2') || s.includes('b2') || s.includes('n10665') || s.includes('wphb2')) return 'hastelloy_b2';
  if (s.includes('b-3') || s.includes('b3') || s.includes('n10675') || s.includes('wphb3')) return 'hastelloy_b3';

  if (s.includes('gr. 12') || s.includes('grade 12') || s.includes('r53400')) return 'ti_gr12';
  if (s.includes('gr. 7') || s.includes('grade 7') || s.includes('r52400') || s.includes('wpt7')) return 'ti_gr7';
  if (s.includes('gr. 5') || s.includes('grade 5') || s.includes('ti-6al-4v') || s.includes('r56400')) return 'ti_gr5';
  if (s.includes('gr. 2') || s.includes('grade 2') || s.includes('r50400') || s.includes('wpt2')) return 'ti_gr2';
  if (s.includes('gr. 1') || s.includes('grade 1') || s.includes('r50250')) return 'ti_gr1';

  if (s.includes('c70600') || s.includes('90/10')) return 'cu_c70600';
  if (s.includes('c71500') || s.includes('70/30')) return 'cu_c71500';
  if (s.includes('c11000')) return 'cu_c11000';
  if (s.includes('c12200')) return 'cu_c12200';
  if (s.includes('b61') || s.includes('b62') || s.includes('bronze')) return 'cu_b61_b62';

  if (s.includes('wpl3') || s.includes('lf3')) return 'a350_lf3';
  if (s.includes('wpl6') || s.includes('lf2') || s.includes('a333')) return 'a350_lf2';
  if (s.includes('wphy')) return 'wphy';
  if (s.includes('wpc')) return 'wpc';
  if (s.includes('wpb')) return 'wpb';
  if (s.includes('a694')) return 'a694';
  if (s.includes('a106')) return 'a106_b';
  if (s.includes('a516')) return 'a516_70';
  if (s.includes('a105')) return 'a105';

  if (s.includes('f91') || s.includes('wp91') || s.includes('p91') || s.includes('gr. 91')) return 'f91';
  if (s.includes('f22') || s.includes('wp22') || s.includes('p22') || s.includes('t22') || s.includes('gr. 22')) return 'f22';
  if (s.includes('f11') || s.includes('wp11') || s.includes('p11') || s.includes('t11') || s.includes('gr. 11')) return 'f11';
  if (s.includes('f9') || s.includes('wp9')) return 'f9';
  if (s.includes('f5') || s.includes('wp5') || s.includes('p5')) return 'f5';
  if (s.includes('f1') || s.includes('wp1')) return 'f1';

  if (s.includes('6061')) return 'al_6061';
  if (s.includes('5083')) return 'al_5083';

  if (productSlug === 'buttweld-fittings') return 'wpb';
  if (productSlug === 'fasteners') return 'b7';
  return 'a105';
}

const PRODUCT_FORM_CONTEXT = {
  flanges: {
    formName: 'Forged / Machined Pipe Flange',
    dimensionalStd: 'ASME B16.5 (NPS 1/2–24), ASME B16.47 (NPS 26+), ASME B16.36 / B16.48 / EN 1092-1',
    testing: 'PMI verification, ultrasonic flaw test where specified, dimensional facing checks, and EN 10204 3.1 MTC',
  },
  'buttweld-fittings': {
    formName: 'Wrought Butt Weld Pipe Fitting (Seamless / Welded)',
    dimensionalStd: 'ASME B16.9, ASME B16.28, MSS SP-43, and ASME B16.25 weld-bevel geometry',
    testing: '100% radiography on welded seam fittings (where applicable), hydrostatic design basis, PMI & dimensional inspection',
  },
  fasteners: {
    formName: 'Industrial Bolt, Stud, Heavy Hex Nut or Threaded Component',
    dimensionalStd: 'ASME B18.2.1 (Bolts/Studs), ASME B18.2.2 (Heavy Hex Nuts), ASME B1.1 / ISO Metric Thread',
    testing: 'Tensile/wedge load, nut proof-load verification, hardness check (HBW/HRC), and batch lot traceability',
  },
  'pipes-and-tubes': {
    formName: 'Seamless & Welded Pipe / Heat-Exchanger Tube',
    dimensionalStd: 'ASME B36.19M (Stainless Schedules), ASME B36.10M, and BWG / SWG tube tolerances',
    testing: 'Hydrostatic pressure test or non-destructive eddy-current / UT inspection and EN 10204 3.1 MTC',
  },
  'forged-fittings': {
    formName: 'High-Pressure Forged Socket-Weld & Threaded Fitting',
    dimensionalStd: 'ASME B16.11 (Class 2000–9000), MSS SP-79, MSS SP-83, ASME B1.20.1 NPT Threads',
    testing: 'Thread go/no-go gauge check, forging soundness check, PMI & chemical/mechanical lot certification',
  },
  'sheets-and-plates': {
    formName: 'Flat-Rolled Industrial Sheet, Heavy Plate & Coil',
    dimensionalStd: 'ASTM A480/A480M (Stainless Flatness & Finish), ASTM A20/A20M (Pressure Vessel Plates)',
    testing: 'Chemical & tensile testing per heat lot; ultrasonic plate inspection (ASTM A435/A578) where ordered',
  },
  'rods-and-bars': {
    formName: 'Hot-Rolled, Cold-Drawn Bright, or Forged Round/Hex Bar',
    dimensionalStd: 'ASTM A484/A484M, EN 10278 (h9/h11 tolerances), ASTM A29/A29M',
    testing: 'Ultrasonic bar soundness inspection, PMI verification, hardness and tensile testing per batch',
  },
  'dairy-and-pharma-fittings': {
    formName: 'Sanitary Tri-Clamp / SMS / Orbital-Weld Fitting',
    dimensionalStd: 'ASTM A270, ASME BPE (Bioprocessing Equipment), DIN 11850, SMS 1145',
    testing: 'Internal surface roughness (Ra) check, bore weldability & passivation validation, PMI check',
  },
  'flat-bars': {
    formName: 'True-Mill & Slit/Sheared Rectangular Flat Bar',
    dimensionalStd: 'ASTM A484/A484M, ASTM A6/A6M, DIN 1017 / EN 10058',
    testing: 'Flatness & edge tolerance check, PMI verification, heat-number traceability',
  },
  rings: {
    formName: 'Mandrel-Rolled Seamless Forged Ring & Machined Blank',
    dimensionalStd: 'Custom drawing tolerances paired with ASME / ASTM A182 / A105 / B564 ring forging rules',
    testing: '100% Ultrasonic testing (UT), hardness & tensile verification, PMI verification',
  },
  circles: {
    formName: 'Precision Blanked, Laser-Cut or Waterjet Metal Circle',
    dimensionalStd: 'Flat-rolled plate sourcing per ASTM A480 / A20 with cut-edge dimensional checks',
    testing: 'OD/thickness verification, base-coil heat traceability, flatness & finish inspection',
  },
  'ferrule-fittings': {
    formName: 'Double-Ferrule Instrumentation Compression Tube Fitting',
    dimensionalStd: 'Fractional (1/8"–2") & Metric (3–25 mm) instrumentation tubing, ASME B1.20.1 NPT / BSP ends',
    testing: 'Thread gauging, make-up torque repeatability, pneumatic/hydrostatic leak testing where ordered',
  },
};

/**
 * Resolves a complete, technically grounded Grade Detail record for
 * `/products/:productSlug/:materialSlug/grades/:gradeSlug`.
 * Matches exact product form, material, specification, and grade designation.
 */
export function getGradeDetail(productSlug, materialSlug, gradeSlug) {
  const entry = getProductDescriptionEntry(productSlug, materialSlug);
  const { product, material } = entry;

  const matchedGrade =
    entry.grades.find((g) => toGradeSlug(g) === gradeSlug) || null;

  if (!matchedGrade) {
    return null;
  }

  const alloyKey = resolveAlloyKey(matchedGrade, product.slug);
  const alloy = ALLOY_PROFILES[alloyKey] || ALLOY_PROFILES['304'];
  const formCtx =
    PRODUCT_FORM_CONTEXT[product.slug] || PRODUCT_FORM_CONTEXT.flanges;

  const relatedGrades = entry.grades
    .filter((g) => g !== matchedGrade)
    .map((g) => ({
      label: g,
      slug: toGradeSlug(g),
      href: getGradeSeoUrl(product.slug, material.id, toGradeSlug(g)),
    }));

  const fallbackCheckNote =
    'Exact chemical limits, mechanical strength minimums, and allowable pressure-temperature values must be confirmed against the governing ASTM/ASME specification edition and EN 10204 3.1 MTC for your ordered size, wall schedule, and heat-treatment class.';

  return {
    found: true,
    product,
    material,
    materialHeading: entry.heading,
    gradeName: matchedGrade,
    gradeSlug,
    astmSpec: entry.astmSpec,
    productForm: formCtx.formName,
    dimensionalStd: formCtx.dimensionalStd,
    testingRequirements: formCtx.testing,
    uns: alloy.uns,
    materialFamily: `${material.name} · ${alloy.family}`,
    overview: `${matchedGrade} (${alloy.uns}) supplied in ${formCtx.formName.toLowerCase()} form under ${entry.astmSpec}. ${alloy.overview}`,
    chemistrySummary: alloy.chemistry,
    mechanicalSummary: alloy.mechanical,
    heatTreatment: alloy.heatTreatment,
    corrosionProfile: alloy.corrosion,
    differencesAndSelection: alloy.differences,
    applications: alloy.applications,
    selectionNote: fallbackCheckNote,
    relatedGrades,
    sources: alloy.sources || [REFERENCE_SOURCES.astm, REFERENCE_SOURCES.asme],
  };
}

export function getFirstProductBySlugSafe(slug) {
  return getProductBySlug(slug);
}
