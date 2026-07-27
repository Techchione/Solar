import { ContactInfo, SolarProject, SystemPackage, ApplianceItem, FAQItem } from '../types';
import solarHeroImg from '../assets/images/solar_hero_roof_1785191469541.jpg';
import inverterRackImg from '../assets/images/inverter_lithium_rack_1785191481913.jpg';
import commercialArrayImg from '../assets/images/commercial_solar_array_1785191493883.jpg';

export const DEFAULT_CONTACT_INFO: ContactInfo = {
  companyName: "MeckTech Solar & Inverter Systems",
  tagline: "Nigeria's Trusted Leader in Reliable Clean Energy & 24/7 Power Solutions",
  phonePrimary: "09085659636",
  phoneSecondary: "+234 812 345 6789",
  whatsappNumber: "2349085659636",
  email: "info@mecktech.ng",
  addressMain: "Plot 14, Commercial Avenue, Victoria Island, Lagos, Nigeria",
  addressBranches: [
    "Branch 2: Suit 302, Capital Plaza, Central Business District, Abuja, FCT",
    "Branch 3: 42 Port Harcourt - Aba Expressway, Rumuola, Port Harcourt, Rivers State"
  ],
  workingHours: "Monday – Saturday: 8:00 AM – 6:00 PM (Emergency Support 24/7)",
  rcNumber: "RC-1892041"
};

export const SYSTEM_PACKAGES: SystemPackage[] = [
  {
    id: "pkg-3.5kva",
    name: "3.5kVA / 24V Smart Executive Package",
    tagline: "Ideal for 2–3 Bedroom Flats & Small Offices",
    inverterRating: "3.5kVA Smart Pure Sine Wave Hybrid Inverter (MPPT)",
    batteryType: "5.12kWh LiFePO4 Lithium Wall-Mounted Battery",
    solarPanels: "4x 550W Tier-1 Monocrystalline Solar PV Panels (2.2kWp)",
    targetProperty: "2–3 Bedroom Flat / Apartment",
    typicalAppliances: [
      "1x Inverter Refrigerator / Freezer",
      "Smart TVs & Sound System",
      "Standing & Ceiling Fans",
      "Laptops, Wi-Fi Routers, Phones",
      "All LED Indoor & Outdoor Lighting"
    ],
    estimatedDailyOutput: "8.5 kWh - 11 kWh / Day",
    priceEstimateNGN: "₦2,850,000 – ₦3,200,000",
    popularBadge: false
  },
  {
    id: "pkg-5kva",
    name: "5kVA / 48V Premium Hybrid System",
    tagline: "Our Most Popular Solution for Duplexes & Busy Offices",
    inverterRating: "5kVA Heavy-Duty Hybrid Inverter with Dual MPPT",
    batteryType: "10.24kWh High-Grade Lithium Iron Phosphate (LiFePO4)",
    solarPanels: "8x 580W Tier-1 Mono PERC Solar Panels (4.64kWp)",
    targetProperty: "4–5 Bedroom Duplex / SME Corporate Office",
    typicalAppliances: [
      "1x 1.5HP Inverter Air Conditioner (Day & Night)",
      "Deep Freezer + Double Door Refrigerator",
      "0.75HP Water Pumping Machine (Batch Use)",
      "Multiple Laptops, Monitors, Security Cameras & Lights",
      "Smart TVs, Decoders & Soundbars"
    ],
    estimatedDailyOutput: "18 kWh - 23 kWh / Day",
    priceEstimateNGN: "₦4,850,000 – ₦5,400,000",
    popularBadge: true
  },
  {
    id: "pkg-10kva",
    name: "10kVA / 48V High-Capacity Powerhouse",
    tagline: "Complete Generator Independence for Luxury Homes & Plazas",
    inverterRating: "10kVA Dual-Phase Hybrid Pure Sine Wave Inverter",
    batteryType: "20.48kWh Server-Rack Lithium LiFePO4 Battery Bank",
    solarPanels: "16x 580W Monocrystalline PV Panels (9.28kWp)",
    targetProperty: "Luxury Villa / Medical Clinic / Corporate Office Plaza",
    typicalAppliances: [
      "3x 1.5HP Inverter Air Conditioners Simultaneously",
      "1.5HP Automated Water Pressure Pump",
      "Deep Freezers, Washing Machine & Kitchen Appliances",
      "Complete Security Systems, CCTV, Gates & Office Workstations",
      "24/7 Zero Noise Continuous Power Supply"
    ],
    estimatedDailyOutput: "38 kWh - 46 kWh / Day",
    priceEstimateNGN: "₦8,900,000 – ₦9,800,000",
    popularBadge: false
  },
  {
    id: "pkg-15kva",
    name: "15kVA – 30kVA Commercial & Industrial Microgrid",
    tagline: "Engineered for Factories, Hotels, Hospitals & Schools",
    inverterRating: "Three-Phase Parallel Hybrid Industrial Inverters",
    batteryType: "30kWh – 60kWh High-Voltage Modular Lithium Storage",
    solarPanels: "24x to 48x High Efficiency Solar Modules (14kWp – 28kWp)",
    targetProperty: "Factories, Petrol Stations, Hospitals & Private Estates",
    typicalAppliances: [
      "Multiple Central & Split Air Conditioners",
      "Heavy Machinery, Cold Storage Rooms & Industrial Elevators",
      "Server Rooms, Processing Equipment & Facility Lighting",
      "Submersible Borehole Pumping Systems"
    ],
    estimatedDailyOutput: "70 kWh - 140+ kWh / Day",
    priceEstimateNGN: "Custom Engineering Quote",
    popularBadge: false
  }
];

export const GALLERY_PROJECTS: SolarProject[] = [
  {
    id: "proj-01",
    title: "5kVA Hybrid Solar Rooftop - Luxury Duplex, Lekki Phase 1",
    category: "Residential",
    location: "Lekki Phase 1, Lagos State",
    state: "Lagos",
    capacityKVA: 5,
    batteryCapacityKWh: 10.24,
    solarPanelWatts: 4640,
    image: solarHeroImg,
    description: "Full residential solar turn-key installation replacing an expensive 15kVA soundproof diesel generator. Provides 24/7 uninterrupted power for a 5-bedroom duplex.",
    equipmentSummary: [
      "5kVA 48V Felicity Solar Hybrid Inverter",
      "10.24kWh Felicity LiFePO4 Wall Battery",
      "8x 580W Canadian Solar Monocrystalline Panels",
      "Surge Protectors & Automated Changeover Switch"
    ],
    appliancesPowered: [
      "1.5HP Inverter Air Conditioner",
      "Deep Freezer & Inverter Refrigerator",
      "Water Pressure Pump",
      "Home Office, TVs & Smart Lighting"
    ],
    completionYear: "2026",
    clientTestimonial: {
      quote: "Our monthly diesel expense dropped from ₦380,000 to zero! Solatronix installed everything in just 18 hours with extreme neatness.",
      clientName: "Engr. Babatunde Adeyemi",
      roleLocation: "Homeowner, Lekki Phase 1"
    }
  },
  {
    id: "proj-02",
    title: "10kVA Rack Lithium & Solar Utility Room - Corporate Office, Ikeja",
    category: "Commercial",
    location: "Ikeja GRA, Lagos State",
    state: "Lagos",
    capacityKVA: 10,
    batteryCapacityKWh: 20.48,
    solarPanelWatts: 9280,
    image: inverterRackImg,
    description: "Precision-engineered server room power backup for an IT consulting firm. Includes smart remote Wi-Fi telemetry and automated load shedding.",
    equipmentSummary: [
      "10kVA Must Solar Dual MPPT Hybrid Inverter",
      "4x 5.12kWh Rack-Mounted Lithium Iron Phosphate Batteries",
      "16x 580W Jinko Solar Panels on Custom Aluminum Roof Rails",
      "Smart Energy Meter & Cloud Telemetry Gateway"
    ],
    appliancesPowered: [
      "2x 2.0HP Office Inverter Air Conditioners",
      "18 Desktop Workstations & Server Rack",
      "Security CCTV Monitors & Biometric Access",
      "Entire Office Lighting & Kitchen Area"
    ],
    completionYear: "2025",
    clientTestimonial: {
      quote: "No more interrupted video calls or damaged server hard drives due to grid fluctuations. Solatronix exceeded our expectations.",
      clientName: "Mrs. Amaka Nwosu",
      roleLocation: "Operations Director, Ikeja GRA"
    }
  },
  {
    id: "proj-03",
    title: "20kVA Commercial Solar PV Farm - Shopping Plaza, Abuja CBD",
    category: "Commercial",
    location: "Central Business District, Abuja FCT",
    state: "Abuja",
    capacityKVA: 20,
    batteryCapacityKWh: 30.72,
    solarPanelWatts: 18560,
    image: commercialArrayImg,
    description: "Rooftop commercial solar installation providing clean daytime solar power and night lithium battery storage for 14 retail shops and a pharmacy.",
    equipmentSummary: [
      "2x 10kVA Parallel Victron Energy Quattro Inverters",
      "30.72kWh High-Voltage Battery Storage Unit",
      "32x 580W Tier-1 Solar PV Modules",
      "Industrial Heavy-Duty Lightning Arrestor & Grounding System"
    ],
    appliancesPowered: [
      "Commercial Refrigerators & Medical Vaccine Coolers",
      "Point of Sale Terminals, Computers & Printers",
      "Commercial Air Conditioning Units",
      "Plaza Perimeter Security & Common Lighting"
    ],
    completionYear: "2025",
    clientTestimonial: {
      quote: "Tenants are extremely happy. We no longer bill high service charges for generator fuel. Solatronix's team is top notch.",
      clientName: "Alhaji Farouk Ibrahim",
      roleLocation: "Property Manager, CBD Abuja"
    }
  },
  {
    id: "proj-04",
    title: "3.5kVA Eco Solar System - 3-BR Flat, Bodija, Ibadan",
    category: "Residential",
    location: "Bodija, Ibadan, Oyo State",
    state: "Oyo",
    capacityKVA: 3.5,
    batteryCapacityKWh: 5.12,
    solarPanelWatts: 2200,
    image: solarHeroImg,
    description: "Budget-friendly 24/7 solar backup for a growing family in Ibadan. Seamless transition during frequent PHCN power cuts.",
    equipmentSummary: [
      "3.5kVA 24V Pure Sine Wave Inverter",
      "5.12kWh Wall-Mounted Lithium Battery",
      "4x 550W Monocrystalline Solar Panels",
      "DC Breaker Disconnect Box"
    ],
    appliancesPowered: [
      "Inverter Double-Door Refrigerator",
      "65-inch 4K TV & Soundbar",
      "Standing Fans, Laptops, Phones",
      "All LED Bulbs & Outdoor Lights"
    ],
    completionYear: "2026",
    clientTestimonial: {
      quote: "My children now study peacefully at night without noisy generator smoke. Solatronix gave us true value for money.",
      clientName: "Dr. Funke Olawale",
      roleLocation: "Lecturer, Ibadan"
    }
  },
  {
    id: "proj-05",
    title: "Lithium Battery Upgrade & 7.5kVA Inverter - GRA, Port Harcourt",
    category: "Battery Upgrade",
    location: "GRA Phase 2, Port Harcourt, Rivers State",
    state: "Rivers",
    capacityKVA: 7.5,
    batteryCapacityKWh: 15.36,
    solarPanelWatts: 6960,
    image: inverterRackImg,
    description: "System retrofit replacing dead tubular lead-acid batteries with long-lasting LiFePO4 lithium batteries and upgrading inverter capacity.",
    equipmentSummary: [
      "7.5kVA 48V Heavy-Duty Pure Sine Wave Hybrid Inverter",
      "15.36kWh LiFePO4 Lithium Battery Storage",
      "12x 580W High Efficiency Solar Modules",
      "Smart Battery Management System (BMS)"
    ],
    appliancesPowered: [
      "2x 1.5HP Inverter Air Conditioners",
      "Deep Freezers & Kitchen Appliances",
      "Borehole Pumping Machine",
      "Full House Lighting & Home Entertainment"
    ],
    completionYear: "2025",
    clientTestimonial: {
      quote: "I used to replace lead acid batteries every 18 months. Upgrading to Solatronix Lithium has been the best investment I made this year.",
      clientName: "Chief Tonye Briggs",
      roleLocation: "Resident, PH GRA"
    }
  }
];

export const INITIAL_APPLIANCES: ApplianceItem[] = [
  { id: "app-ac-15inverter", name: "1.5HP Inverter AC", category: "Cooling & Refrigeration", typicalWatts: 1100, surgeMultiplier: 1.2, quantity: 1, hoursPerDay: 8 },
  { id: "app-ac-10inverter", name: "1.0HP Inverter AC", category: "Cooling & Refrigeration", typicalWatts: 800, surgeMultiplier: 1.2, quantity: 0, hoursPerDay: 6 },
  { id: "app-fridge-inverter", name: "Inverter Refrigerator", category: "Cooling & Refrigeration", typicalWatts: 120, surgeMultiplier: 2.0, quantity: 1, hoursPerDay: 24 },
  { id: "app-freezer", name: "Chest Deep Freezer", category: "Cooling & Refrigeration", typicalWatts: 250, surgeMultiplier: 2.5, quantity: 1, hoursPerDay: 12 },
  { id: "app-pump", name: "1.0HP Water Pumping Machine", category: "Water & Heavy Pumps", typicalWatts: 1200, surgeMultiplier: 3.0, quantity: 1, hoursPerDay: 1 },
  { id: "app-tv", name: "Smart TV (55-65 inch)", category: "Lighting & Entertainment", typicalWatts: 140, surgeMultiplier: 1.0, quantity: 2, hoursPerDay: 8 },
  { id: "app-fans", name: "Standing / Ceiling Fans", category: "Cooling & Refrigeration", typicalWatts: 55, surgeMultiplier: 1.1, quantity: 4, hoursPerDay: 12 },
  { id: "app-lights", name: "LED Bulbs (Indoor/Outdoor)", category: "Lighting & Entertainment", typicalWatts: 10, surgeMultiplier: 1.0, quantity: 12, hoursPerDay: 10 },
  { id: "app-laptop", name: "Laptops & Wi-Fi Router", category: "Office & Computing", typicalWatts: 85, surgeMultiplier: 1.0, quantity: 3, hoursPerDay: 10 },
  { id: "app-cctv", name: "CCTV Security & Decoder", category: "Office & Computing", typicalWatts: 60, surgeMultiplier: 1.0, quantity: 1, hoursPerDay: 24 }
];

export const FAQS: FAQItem[] = [
  {
    category: "Solar Basics",
    question: "How does solar power work during rain or cloudy weather in Nigeria?",
    answer: "Monocrystalline solar PV panels generate electricity from ambient daylight radiation, not just direct hot sunlight. Even during heavy rainfall or cloudy Harmattan days in Nigeria, Tier-1 solar panels continue to produce 30%–60% of their rated capacity. Additionally, your stored Lithium battery energy ensures zero power disruption."
  },
  {
    category: "Batteries & Inverters",
    question: "Why do you recommend Lithium (LiFePO4) batteries over tubular gel or lead-acid batteries?",
    answer: "Lithium Iron Phosphate (LiFePO4) batteries last 10 to 15 years (over 6,000 charge cycles at 80% DOD), whereas traditional gel/tubular batteries fail in 1.5 to 3 years. Lithium batteries charge 3x faster, take up 70% less space, produce no toxic acid fumes, and can be discharged deeply without damaging the battery cells."
  },
  {
    category: "Costs & Savings",
    question: "Can a 5kVA Solar Inverter power my 1.5HP Air Conditioner in Nigeria?",
    answer: "Yes! A 5kVA system with a 48V Lithium battery bank easily powers one 1.5HP Inverter Air Conditioner alongside refrigerators, freezers, water pumps, TVs, fans, and lights. For non-inverter air conditioners, we recommend upgrading to an energy-efficient Inverter AC or configuring a 7.5kVA / 10kVA system to handle higher starting surge currents."
  },
  {
    category: "Warranty & Service",
    question: "What warranty and post-installation support do you provide?",
    answer: "Solatronix provides a comprehensive warranty package: 25-Year Linear Performance Warranty on Monocrystalline Solar Panels, 5-Year Full Warranty on Lithium Batteries, and 2-Year Warranty on Inverters. We also provide 1-year free scheduled maintenance audits and 24/7 dedicated engineering support across Nigeria."
  }
];
