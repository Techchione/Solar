export interface ContactInfo {
  companyName: string;
  tagline: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  email: string;
  addressMain: string;
  addressBranches: string[];
  workingHours: string;
  rcNumber?: string;
}

export interface ConsultationBooking {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  state: string;
  city: string;
  siteAddress: string;
  propertyType: 'Residential Flat' | 'Residential Duplex' | 'Commercial Office' | 'Industrial Factory' | 'Hospital / Clinic' | 'School / Church' | 'Other';
  energyGoal: 'Replace Generator Completely' | 'Cut PHCN Electricity Bill' | '24/7 Uninterrupted Power Backup' | 'Inverter & Lithium Battery Upgrade';
  currentFuelCostMonthly: string;
  majorAppliances: string[];
  preferredDate: string;
  preferredTimeSlot: string;
  consultationType: 'On-Site Physical Audit' | 'Virtual Video/Phone Call' | 'WhatsApp Direct Assessment';
  estimatedSystemRecommendation?: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
  additionalNotes?: string;
}

export interface SolarProject {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Industrial' | 'Battery Upgrade';
  location: string;
  state: string;
  capacityKVA: number;
  batteryCapacityKWh: number;
  solarPanelWatts: number;
  image: string;
  description: string;
  equipmentSummary: string[];
  appliancesPowered: string[];
  completionYear: string;
  clientTestimonial?: {
    quote: string;
    clientName: string;
    roleLocation: string;
  };
}

export interface SystemPackage {
  id: string;
  name: string;
  tagline: string;
  inverterRating: string;
  batteryType: string;
  solarPanels: string;
  targetProperty: string;
  typicalAppliances: string[];
  estimatedDailyOutput: string;
  priceEstimateNGN: string;
  popularBadge?: boolean;
}

export interface ApplianceItem {
  id: string;
  name: string;
  category: 'Cooling & Refrigeration' | 'Lighting & Entertainment' | 'Water & Heavy Pumps' | 'Office & Computing';
  typicalWatts: number;
  surgeMultiplier: number;
  quantity: number;
  hoursPerDay: number;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Solar Basics' | 'Batteries & Inverters' | 'Costs & Savings' | 'Warranty & Service';
}
