/**
 * Jaipur-Specific Solar Panel Content, Pricing Benchmarks & Local Coverage Data
 * Supports organic ranking for "solar panel jaipur" and conversational long-tail queries
 */

export const JAIPUR_CLIMATE_FACTS = [
  {
    value: '300+ Days',
    label: 'Annual Sunshine Across Rajasthan',
    detail: 'High solar irradiance (~5.5–6.0 kWh/m²/day) delivers consistent rooftop output year-round.',
  },
  {
    value: '125–135 Units',
    label: 'Monthly Yield per 1 kW Panel',
    detail: 'Every 1 kW solar setup in Rajasthan generates ~1,500+ units of clean electricity annually.',
  },
  {
    value: '7–15 Days',
    label: 'DISCOM Fast-Track Approval',
    detail: 'Rooftop solar systems up to 10 kW qualify for streamlined JVVNL, AVVNL & JdVVNL feasibility clearance.',
  },
  {
    value: 'Up to ₹78,000',
    label: 'PM Surya Ghar DBT Subsidy',
    detail: 'Direct central subsidy credited to your bank account for eligible residential rooftop solar systems.',
  },
];

export const JAIPUR_SOLAR_PRICE_TABLE = [
  {
    capacity: '1 kW Solar Panel',
    roofArea: '80 – 100 sq. ft.',
    monthlyUnits: '120 – 140 Units',
    grossCost: '₹62,000 – ₹75,000',
    subsidy: '₹30,000',
    netCost: '₹32,000 – ₹45,000',
    idealFor: '1–2 BHK homes with monthly bills around ₹1,200 – ₹1,800',
    popular: false,
  },
  {
    capacity: '2 kW Solar Panel',
    roofArea: '160 – 200 sq. ft.',
    monthlyUnits: '240 – 280 Units',
    grossCost: '₹1,22,000 – ₹1,40,000',
    subsidy: '₹60,000',
    netCost: '₹62,000 – ₹80,000',
    idealFor: '2–3 BHK flats or small homes with 1 AC & fridge (bills ₹2,200 – ₹3,200)',
    popular: false,
  },
  {
    capacity: '3 kW Solar Panel',
    roofArea: '240 – 300 sq. ft.',
    monthlyUnits: '360 – 420 Units',
    grossCost: '₹1,78,000 – ₹1,95,000',
    subsidy: '₹78,000 (Central Cap)',
    netCost: '₹1,00,000 – ₹1,17,000',
    idealFor: '3–4 BHK homes with 2 Inverter ACs (bills ₹3,500 – ₹5,000)',
    popular: true,
  },
  {
    capacity: '5 kW Solar Panel',
    roofArea: '400 – 500 sq. ft.',
    monthlyUnits: '600 – 700 Units',
    grossCost: '₹2,80,000 – ₹3,15,000',
    subsidy: '₹78,000 (Central Cap)',
    netCost: '₹2,02,000 – ₹2,37,000',
    idealFor: 'Independent villas with 3–4 ACs & cooler load (bills ₹6,000 – ₹8,500)',
    popular: false,
  },
  {
    capacity: '8 kW Solar Panel',
    roofArea: '650 – 800 sq. ft.',
    monthlyUnits: '960 – 1,120 Units',
    grossCost: '₹4,40,000',
    subsidy: '₹78,000 (Central Cap)',
    netCost: '₹3,62,000',
    idealFor: 'Joint family bungalows, home offices, and EV charging setups',
    popular: false,
  },
  {
    capacity: '10 kW Solar Panel',
    roofArea: '800 – 1,000 sq. ft.',
    monthlyUnits: '1,200 – 1,400 Units',
    grossCost: '₹5,20,000 – ₹5,40,000',
    subsidy: '₹78,000 (Central Cap)',
    netCost: '₹4,42,000 – ₹4,62,000',
    idealFor: 'Large kothis, guest houses, clinics, and commercial roofs',
    popular: false,
  },
];

export const JAIPUR_PANEL_TYPES = [
  {
    id: 'topcon',
    badge: 'Best for 45°C+ Summers',
    badgeClass: 'bg-[#0b7542]/10 text-[#0b7542] border-[#0b7542]/25',
    title: 'N-Type TOPCon Bifacial Solar Panels',
    efficiency: '22.5% – 23.2% Efficiency',
    description:
      'Engineered to perform in Rajasthan’s peak 45°C+ summer temperatures with a low temperature coefficient (-0.29%/°C). Bifacial glass captures reflected sunlight from light-colored RCC terraces for up to 10–15% bonus generation.',
    points: [
      'Lower heat degradation during peak May–June summers',
      'Dual-sided power harvesting on elevated white terraces',
      '30-year linear power output warranty with PID resistance',
    ],
  },
  {
    id: 'monoperc-dcr',
    badge: 'Subsidy Eligible (DCR)',
    badgeClass: 'bg-amber-50 text-[#B45309] border-amber-200',
    title: 'Mono PERC Half-Cut DCR Solar Panels',
    efficiency: '21.0% – 22.0% Efficiency',
    description:
      'Made in India with Domestic Content Requirement (DCR) cells and ALMM listing—mandatory to claim up to ₹78,000 PM Surya Ghar subsidy on residential rooftop solar. Half-cut cell architecture limits partial shade losses.',
    points: [
      '100% compliant with MNRE ALMM & PM Surya Ghar National Portal',
      'RFID-tagged Indian solar cells and modules for DBT approval',
      'High mechanical wind-load tolerance against dust storms',
    ],
  },
  {
    id: 'ongrid-hybrid',
    badge: 'DISCOM Net Metering',
    badgeClass: 'bg-teal-50 text-[#0d8070] border-teal-200',
    title: 'On-Grid vs. Hybrid Solar Systems',
    efficiency: 'Up to 90% Bill Reduction',
    description:
      'On-grid solar systems export surplus daytime electricity to your state DISCOM (JVVNL, AVVNL, or JdVVNL) through a bi-directional net meter—offering the fastest 2.5–3 year payback. Hybrid systems add LiFePO4 battery backup for farmhouses and outage-prone areas.',
    points: [
      'On-Grid: Lowest upfront cost with annual March RERC credit settlement',
      'Hybrid: Uninterrupted power backup during grid failures & night hours',
      'Smart Wi-Fi app monitoring for real-time solar kWh tracking',
    ],
  },
];

export const JAIPUR_INSTALLATION_STEPS = [
  {
    step: '01',
    title: 'Free Roof Survey & 3D Shadow Check',
    desc: 'Our engineering team visits your home, shop, or factory anywhere in Rajasthan to measure roof strength, sanction load, and shade-free area.',
  },
  {
    step: '02',
    title: 'PM Surya Ghar Portal & DISCOM Feasibility',
    desc: 'We register your consumer number on the PM Surya Ghar portal and manage JVVNL, AVVNL, or JdVVNL technical feasibility—fast-tracked within 7–15 days up to 10 kW.',
  },
  {
    step: '03',
    title: 'Wind-Safe Structure & Tier-1 Panel Mounting',
    desc: 'Elevated or flush hot-dip galvanized structures rated for 150 km/h wind speeds are anchored with chemical waterproofing (zero roof leakage) and paired with ALMM solar panels.',
  },
  {
    step: '04',
    title: 'Bi-Directional Net Metering & Sync',
    desc: 'Our team coordinates DISCOM meter testing, earthing, lightning arresters, and bi-directional net meter installation so surplus daytime units roll forward on your electricity bill.',
  },
  {
    step: '05',
    title: '₹78,000 DBT Subsidy Credit & 25-Yr Support',
    desc: 'After commissioning upload and DISCOM inspection, the central subsidy is transferred directly to your bank account within ~30 days, backed by our Jaipur-based AMC service team.',
  },
];

export const JAIPUR_SERVICE_AREAS = [
  {
    zone: 'West & Central Jaipur',
    badge: 'HQ & Rapid Survey',
    localities: [
      'Mansarovar (Neonix HQ)',
      'Vaishali Nagar',
      'Nirman Nagar',
      'Shyam Nagar',
      'Sodala',
      'Civil Lines',
      'C-Scheme',
      'Bani Park',
      'Vidyadhar Nagar',
      'Jhotwara',
      'Ajmer Road',
      'Kalwar Road',
    ],
  },
  {
    zone: 'South & East Jaipur',
    badge: 'Residential & Villas',
    localities: [
      'Jagatpura',
      'Malviya Nagar',
      'Pratap Nagar',
      'Sanganer',
      'Tonk Road',
      'Gopalpura Bypass',
      'Durgapura',
      'Raja Park',
      'Jawahar Nagar',
      'Adarsh Nagar',
      'Tilak Nagar',
      'Bapu Nagar',
    ],
  },
  {
    zone: 'Rajasthan Cities & Industrial Belts',
    badge: 'Statewide EPC',
    localities: [
      'Sitapura Industrial Area (RIICO)',
      'Vishwakarma Industrial Area (VKI)',
      'Bagru & Mahindra World City',
      'Kota & Bundi',
      'Ajmer & Sikar',
      'Alwar, Bhiwadi & Neemrana',
      'Jodhpur & Udaipur',
      'Chomu & Shahpura',
    ],
  },
];
