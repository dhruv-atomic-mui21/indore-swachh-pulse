export type BinCategory =
  | 'wet'
  | 'dry'
  | 'plastic'
  | 'ewaste'
  | 'sanitary'
  | 'hazardous';

export interface BinSpec {
  id: BinCategory;
  name: string;
  hindiName: string;
  color: string;
  bgTint: string;
  borderTint: string;
  destination: string;
  examples: string[];
}

export interface WasteItem {
  id: string;
  name: string;
  localContext: string;
  category: BinCategory;
  coins: number;
  tip: string;
}

export interface SmartBin {
  id: string;
  ward: string;
  location: string;
  x: number;
  y: number;
  fillLevel: number;
  contaminationRisk: 'Low' | 'Medium' | 'High';
  dominantStream: string;
  lastCollected: string;
}

export interface TipperVan {
  id: string;
  plate: string;
  type: 'EV Tipper' | 'Bio-CNG Tipper';
  driver: string;
  zone: string;
  capacityUsed: number;
  status: 'En Route' | 'Collecting' | 'At Devguradia Plant';
  staticStops: string[];
  optimizedStops: string[];
}

export interface WardRank {
  rank: number;
  wardNo: string;
  name: string;
  segregationScore: number;
  activeHouseholds: number;
  trend: string;
}

export interface RewardItem {
  id: string;
  title: string;
  partner: string;
  cost: number;
  tag: string;
}

export const SIX_BINS: BinSpec[] = [
  {
    id: 'wet',
    name: 'Wet / Organic',
    hindiName: 'Geela Kachra',
    color: '#15803d',
    bgTint: '#ecfdf5',
    borderTint: '#86efac',
    destination: 'Devguradia Bio-CNG Plant',
    examples: ['Food scraps', 'Tea leaves', 'Leaf plates'],
  },
  {
    id: 'dry',
    name: 'Dry Recyclable',
    hindiName: 'Sookha Kachra',
    color: '#1d4ed8',
    bgTint: '#eff6ff',
    borderTint: '#93c5fd',
    destination: 'Nepania MRF Sorting Hub',
    examples: ['Paper', 'Cardboard', 'Glass & metal'],
  },
  {
    id: 'plastic',
    name: 'Plastic Waste',
    hindiName: 'Plastic',
    color: '#b45309',
    bgTint: '#fffbeb',
    borderTint: '#fcd34d',
    destination: 'Road-Tar Blending & Recycling',
    examples: ['Milk pouches', 'PET bottles', 'Wrappers'],
  },
  {
    id: 'ewaste',
    name: 'E-Waste',
    hindiName: 'E-Kachra',
    color: '#c2410c',
    bgTint: '#fff7ed',
    borderTint: '#fdba74',
    destination: 'Authorized E-Recycler (Pithampur)',
    examples: ['Chargers', 'LED bulbs', 'Old phones'],
  },
  {
    id: 'sanitary',
    name: 'Sanitary / Bio',
    hindiName: 'Sanitary',
    color: '#be123c',
    bgTint: '#fff1f2',
    borderTint: '#fda4af',
    destination: 'IMC Common Bio-Medical Incinerator',
    examples: ['Diapers', 'Bandages', 'Masks'],
  },
  {
    id: 'hazardous',
    name: 'Domestic Hazardous',
    hindiName: 'Hanikarak',
    color: '#334155',
    bgTint: '#f1f5f9',
    borderTint: '#cbd5e1',
    destination: 'TSDF Hazardous Facility',
    examples: ['Batteries', 'Paint cans', 'Expired meds'],
  },
];

export const SAMPLE_WASTE_ITEMS: WasteItem[] = [
  {
    id: 'w1',
    name: 'Poha-Jalebi Leaf Dona',
    localContext: '56 Dukan / Street food compostable',
    category: 'wet',
    coins: 15,
    tip: 'Clean organic leaf plates convert directly into Bio-CNG for Indore city buses.',
  },
  {
    id: 'w2',
    name: 'Sanchi Milk Pouch (Rinsed)',
    localContext: 'Daily household LDPE plastic',
    category: 'plastic',
    coins: 20,
    tip: 'Rinse and dry milk pouches before dropping in Yellow bin for 100% recycling.',
  },
  {
    id: 'w3',
    name: 'Broken Type-C Charger',
    localContext: 'Electronic cable & adapter',
    category: 'ewaste',
    coins: 30,
    tip: 'Never mix e-waste with dry waste; copper and rare metals are recovered safely.',
  },
  {
    id: 'w4',
    name: 'Used AA Alkaline Battery',
    localContext: 'Toxic heavy-metal cell',
    category: 'hazardous',
    coins: 25,
    tip: 'Batteries leak acid in composters—always isolate in the Domestic Hazardous bin.',
  },
  {
    id: 'w5',
    name: 'Cardboard Delivery Box',
    localContext: 'E-commerce packaging',
    category: 'dry',
    coins: 15,
    tip: 'Flatten cartons to save tipper van volume and route trips.',
  },
  {
    id: 'w6',
    name: 'Used Medical Bandage',
    localContext: 'Household sanitary waste',
    category: 'sanitary',
    coins: 20,
    tip: 'Wrap in newspaper and place in the Red bin to protect Safai Mitras.',
  },
];

export const INITIAL_SMART_BINS: SmartBin[] = [
  {
    id: 'BIN-101',
    ward: 'Ward 68',
    location: 'Rajwada & Sarafa Bazaar',
    x: 190,
    y: 235,
    fillLevel: 91,
    contaminationRisk: 'High',
    dominantStream: 'Wet + Food Packaging',
    lastCollected: '5h ago',
  },
  {
    id: 'BIN-104',
    ward: 'Ward 46',
    location: 'Chhappan Dukan (56 Shops)',
    x: 335,
    y: 195,
    fillLevel: 86,
    contaminationRisk: 'Medium',
    dominantStream: 'Wet / Compostable',
    lastCollected: '4h ago',
  },
  {
    id: 'BIN-108',
    ward: 'Ward 14',
    location: 'Vijay Nagar Square',
    x: 470,
    y: 105,
    fillLevel: 78,
    contaminationRisk: 'Low',
    dominantStream: 'Dry & Plastic',
    lastCollected: '6h ago',
  },
  {
    id: 'BIN-112',
    ward: 'Ward 32',
    location: 'Bhawarkuan Crossing',
    x: 270,
    y: 335,
    fillLevel: 24,
    contaminationRisk: 'Low',
    dominantStream: 'Dry Recyclable',
    lastCollected: '1h ago',
  },
  {
    id: 'BIN-115',
    ward: 'Ward 54',
    location: 'Sudama Nagar Sector D',
    x: 115,
    y: 315,
    fillLevel: 29,
    contaminationRisk: 'Low',
    dominantStream: 'Wet / Organic',
    lastCollected: '2h ago',
  },
  {
    id: 'BIN-119',
    ward: 'Ward 71',
    location: 'Scheme 78 / Aranya',
    x: 495,
    y: 225,
    fillLevel: 84,
    contaminationRisk: 'Medium',
    dominantStream: 'Mixed Plastic',
    lastCollected: '7h ago',
  },
];

export const TIPPER_VANS: TipperVan[] = [
  {
    id: 'VAN-01',
    plate: 'MP-09-SW-104',
    type: 'Bio-CNG Tipper',
    driver: 'Ramesh Verma',
    zone: 'Central & West Zone',
    capacityUsed: 62,
    status: 'Collecting',
    staticStops: ['BIN-115', 'BIN-101', 'BIN-112', 'BIN-104'],
    optimizedStops: ['BIN-101', 'BIN-104'],
  },
  {
    id: 'VAN-02',
    plate: 'MP-09-EV-208',
    type: 'EV Tipper',
    driver: 'Sunita Solanki',
    zone: 'East & AB Road Corridor',
    capacityUsed: 48,
    status: 'En Route',
    staticStops: ['BIN-112', 'BIN-104', 'BIN-108', 'BIN-119'],
    optimizedStops: ['BIN-119', 'BIN-108'],
  },
];

export const WARD_LEADERBOARD: WardRank[] = [
  { rank: 1, wardNo: 'Ward 46', name: 'Palasia / 56 Dukan', segregationScore: 98.4, activeHouseholds: 4820, trend: '+1.2%' },
  { rank: 2, wardNo: 'Ward 14', name: 'Vijay Nagar', segregationScore: 96.9, activeHouseholds: 6140, trend: '+0.8%' },
  { rank: 3, wardNo: 'Ward 71', name: 'Scheme 78 / Aranya', segregationScore: 95.2, activeHouseholds: 3910, trend: '+1.5%' },
  { rank: 4, wardNo: 'Ward 68', name: 'Rajwada / Sarafa', segregationScore: 92.8, activeHouseholds: 5300, trend: '+2.1%' },
  { rank: 5, wardNo: 'Ward 32', name: 'Bhawarkuan', segregationScore: 91.5, activeHouseholds: 4480, trend: '+0.6%' },
];

export const REWARDS: RewardItem[] = [
  { id: 'r1', title: '5% IMC Property Tax Rebate', partner: 'Indore Municipal Corp', cost: 500, tag: 'Civic Benefit' },
  { id: 'r2', title: '10 Free iBus / Indore Metro Rides', partner: 'AICTSL Indore', cost: 250, tag: 'Green Transit' },
  { id: 'r3', title: '5 kg Devguradia Organic Compost', partner: 'IMC Bio-CNG Hub', cost: 120, tag: 'Home Garden' },
  { id: 'r4', title: '₹100 Zero-Waste Voucher', partner: '56 Dukan Association', cost: 200, tag: 'Local MSME' },
];
