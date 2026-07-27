import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

interface ConsultationRecord {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  state: string;
  city: string;
  siteAddress: string;
  propertyType: string;
  energyGoal: string;
  currentFuelCostMonthly: string;
  majorAppliances: string[];
  preferredDate: string;
  preferredTimeSlot: string;
  consultationType: string;
  estimatedSystemRecommendation?: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
  additionalNotes?: string;
}

// In-memory consultations store
const consultationsStore: ConsultationRecord[] = [
  {
    id: "SOL-2026-8901",
    createdAt: new Date().toISOString(),
    fullName: "Chief Emeka Okafor",
    phone: "+234 803 111 2233",
    email: "emeka.okafor@gmail.com",
    state: "Lagos",
    city: "Lekki Phase 1",
    siteAddress: "Block 12, Admiralty Way, Lekki Phase 1, Lagos",
    propertyType: "Residential Duplex",
    energyGoal: "Replace Generator Completely",
    currentFuelCostMonthly: "₦350,000 / month on Petrol & Diesel",
    majorAppliances: ["1.5HP Inverter AC", "Deep Freezer", "Inverter Fridge", "1.0HP Water Pump", "Smart TVs & Lights"],
    preferredDate: "2026-08-02",
    preferredTimeSlot: "10:00 AM - 12:00 PM",
    consultationType: "On-Site Physical Audit",
    estimatedSystemRecommendation: "5kVA / 48V System with 10kWh Lithium Battery & 4.6kWp Solar Array",
    status: "Confirmed",
    additionalNotes: "Wants installation completed before rainy season peak."
  }
];

// Initialize Gemini client server-side lazily or inside function
function getGeminiClient() {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Consultations API
  app.get("/api/consultations", (req, res) => {
    res.json({ success: true, count: consultationsStore.length, data: consultationsStore });
  });

  app.post("/api/consultations", (req, res) => {
    const body = req.body;
    if (!body.fullName || !body.phone || !body.siteAddress) {
      return res.status(400).json({ error: "Missing required fields: Name, Phone, or Address" });
    }

    const newBooking: ConsultationRecord = {
      id: `SOL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      fullName: body.fullName,
      phone: body.phone,
      email: body.email || "",
      state: body.state || "Lagos",
      city: body.city || "Lagos",
      siteAddress: body.siteAddress,
      propertyType: body.propertyType || "Residential Duplex",
      energyGoal: body.energyGoal || "Cut PHCN Electricity Bill",
      currentFuelCostMonthly: body.currentFuelCostMonthly || "₦150,000 - ₦300,000",
      majorAppliances: Array.isArray(body.majorAppliances) ? body.majorAppliances : [],
      preferredDate: body.preferredDate || new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
      preferredTimeSlot: body.preferredTimeSlot || " morning (10am - 12pm)",
      consultationType: body.consultationType || "On-Site Physical Audit",
      estimatedSystemRecommendation: body.estimatedSystemRecommendation || "5kVA Hybrid Solar Package",
      status: "Pending",
      additionalNotes: body.additionalNotes || ""
    };

    consultationsStore.unshift(newBooking);

    // Format WhatsApp message text
    const messageText = `Hello Solatronix Solar! I just booked a consultation on your website.\n\n*Booking ID:* ${newBooking.id}\n*Name:* ${newBooking.fullName}\n*Phone:* ${newBooking.phone}\n*Address:* ${newBooking.siteAddress}, ${newBooking.city}, ${newBooking.state}\n*Property:* ${newBooking.propertyType}\n*Goal:* ${newBooking.energyGoal}\n*Preferred Date:* ${newBooking.preferredDate} (${newBooking.preferredTimeSlot})\n\nPlease confirm my energy audit appointment. Thank you!`;

    const encodedWA = encodeURIComponent(messageText);

    return res.status(201).json({
      success: true,
      booking: newBooking,
      whatsappMessage: messageText,
      whatsappUrl: `https://wa.me/2348039876543?text=${encodedWA}`
    });
  });

  app.patch("/api/consultations/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const target = consultationsStore.find(c => c.id === id);
    if (!target) {
      return res.status(404).json({ error: "Consultation record not found" });
    }
    if (status) {
      target.status = status;
    }
    res.json({ success: true, booking: target });
  });

  // AI Solar Load & Energy Advisor Route
  app.post("/api/ai-load-advisor", async (req, res) => {
    try {
      const { appliances, monthlyGeneratorCostNGN, propertyType, locationState } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.status(503).json({
          error: "Gemini API key is not configured.",
          recommendation: {
            inverterSize: "5kVA 48V Pure Sine Wave Hybrid",
            batteryCapacity: "10.24kWh Lithium LiFePO4",
            solarPanels: "8x 580W Monocrystalline Panels (4.6kWp)",
            estimatedROI: "Payback in 14-18 months based on fuel savings",
            advice: "Standard 5kVA system provides complete power autonomy for duplexes and offices with AC, freezers, and pumps."
          }
        });
      }

      const prompt = `You are a senior Nigerian Solar Energy Solutions Architect at Solatronix Nigeria.
A customer in ${locationState || "Nigeria"} with property type "${propertyType || "Residential Duplex"}" requested an AI solar power assessment.
Their major appliances list: ${JSON.stringify(appliances || [])}.
Their estimated monthly petrol/diesel generator expense: ${monthlyGeneratorCostNGN || "₦200,000"}/month.

Provide a concise, highly professional Nigerian solar engineering recommendation formatted as JSON:
{
  "recommendedInverterKVA": "5kVA 48V Hybrid",
  "recommendedBatteryKWh": "10.24kWh LiFePO4 Lithium",
  "recommendedSolarPanelKWp": "4.64kWp (8x 580W Mono PERC)",
  "dailyPowerGenerationEst": "18 - 22 kWh per day",
  "appliancesScheduleAdvice": "Run 1.5HP Inverter AC during sunny hours (10am-4pm) directly on solar energy...",
  "monthlyFuelSavingsEstimateNGN": "₦220,000 / month saved on fuel & oil servicing",
  "estimatedPaybackPeriod": "14 - 18 months",
  "summaryParagraph": "A 5kVA system will completely replace your noisy generator..."
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);

      return res.json({ success: true, recommendation: parsed });
    } catch (err: any) {
      console.error("AI Advisor Error:", err);
      return res.status(500).json({
        error: "Failed to generate AI load assessment.",
        fallback: "We recommend a 5kVA 48V Pure Sine Wave Hybrid System with 10.24kWh Lithium LiFePO4 Battery Storage for optimal home and office backup."
      });
    }
  });

  // Vite middleware in dev mode / Static serving in production mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
