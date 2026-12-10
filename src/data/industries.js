import aerospaceImg from '../assets/industries we serve/aerospace and defence.webp';
import heavyEngineeringImg from '../assets/industries we serve/heavt engineering.webp';
import marineImg from '../assets/industries we serve/marine.webp';
import nuclearPowerImg from '../assets/industries we serve/nuclear and thermal power.webp';
import petrochemicalImg from '../assets/industries we serve/petrochemical.webp';
import precisionPipingImg from '../assets/industries we serve/precision industrial piping.webp';

export const INDUSTRIES = [
  {
    id: 'petrochemical',
    code: 'IND-01',
    name: 'Petrochemical',
    shortDescription:
      'Corrosion-resistant piping, flanges, and high-pressure fittings built for continuous refinery and chemical processing units.',
    fullDescription:
      'Petrochemical plants demand alloys that withstand aggressive media, thermal cycling, and elevated operating pressures without structural fatigue.',
    applications: [
      'Process columns, heat exchangers & transfer lines',
      'High-pressure weld neck flanges & buttweld fittings',
      'SS 316L, Duplex, Hastelloy & Inconel piping grades',
    ],
    image: petrochemicalImg,
    imageAlt: 'Industrial petrochemical refinery processing towers and interconnected steel piping',
  },
  {
    id: 'precision-industrial-piping',
    code: 'IND-02',
    name: 'Precision Industrial Piping',
    shortDescription:
      'Dimensionally accurate pipes, elbows, tees, and flanged assemblies for critical process plants and utility networks.',
    fullDescription:
      'Engineered to ASME and DIN tolerances for leak-free alignment across skids, manifold headers, pharmaceutical utilities, and fluid transport.',
    applications: [
      'Seamless & welded stainless steel piping headers',
      'ASME B16.5 flanges & B16.9 seamless fittings',
      'Clean utility & industrial fluid distribution lines',
    ],
    image: precisionPipingImg,
    imageAlt: 'Stainless steel precision industrial piping network with bolted flanges and elbows',
  },
  {
    id: 'nuclear-and-thermal-power',
    code: 'IND-03',
    name: 'Nuclear & Thermal Power',
    shortDescription:
      'High-temperature alloy steel and stainless steel components engineered for boilers, turbines, and power generation plants.',
    fullDescription:
      'Power generation facilities require creep-resistant, traceable materials that maintain mechanical integrity under superheated steam and thermal loads.',
    applications: [
      'Boiler, superheater & condenser tubing systems',
      'High-pressure forged fittings & alloy steel flanges',
      'Traceable material grades tested to ASTM & ASME norms',
    ],
    image: nuclearPowerImg,
    imageAlt: 'Nuclear and thermal power generation station with cooling towers at dusk',
  },
  {
    id: 'marine',
    code: 'IND-04',
    name: 'Marine & Offshore',
    shortDescription:
      'Marine-grade stainless steel, Duplex, and Copper-Nickel piping products engineered against seawater corrosion.',
    fullDescription:
      'Offshore platforms, desalination plants, and marine vessels rely on pitting-resistant alloys and heavy bolting built for saline environments.',
    applications: [
      'Seawater cooling, ballast & desalination piping',
      'Duplex, Super Duplex & Copper-Nickel components',
      'Corrosion-resistant offshore fasteners & flanges',
    ],
    image: marineImg,
    imageAlt: 'Offshore marine oil and gas platforms connected by steel walkways over ocean waters',
  },
  {
    id: 'heavy-engineering',
    code: 'IND-05',
    name: 'Heavy Engineering',
    shortDescription:
      'High-strength structural bars, plates, fasteners, and forged components supporting large-scale infrastructure and machinery.',
    fullDescription:
      'Heavy engineering and EPC infrastructure contractors depend on consistent mechanical properties, cut-to-size plates, and heavy structural bolting.',
    applications: [
      'Structural steel bars, heavy plates & chequered plates',
      'High-tensile industrial bolts, studs & anchor fasteners',
      'EPC infrastructure & heavy fabrication assemblies',
    ],
    image: heavyEngineeringImg,
    imageAlt: 'Heavy engineering construction site in India with crane lifting steel reinforcement bars',
  },
  {
    id: 'aerospace-and-defence',
    code: 'IND-06',
    name: 'Aerospace & Defence',
    shortDescription:
      'Specialty stainless, titanium, and nickel alloy bars, tubes, and precision fasteners for high-reliability engineering.',
    fullDescription:
      'Aerospace and defence manufacturing demands tight metallurgical consistency, high strength-to-weight ratios, and clean surface integrity.',
    applications: [
      'Precision bright bars, seamless tubes & sheet stock',
      'Titanium, Inconel & specialty stainless alloy grades',
      'Close-tolerance machined fasteners & hardware',
    ],
    image: aerospaceImg,
    imageAlt: 'Aerospace assembly hangar with commercial aircraft airframes and industrial tooling',
  },
];
