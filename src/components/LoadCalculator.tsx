import React, { useState, useMemo } from 'react';
import { ApplianceItem, SolarProject } from '../types';
import { INITIAL_APPLIANCES } from '../data/initialData';
import { Calculator, Zap, Battery, Sun, Fuel, Sparkles, Plus, Minus, CheckCircle, ArrowRight, Bot } from 'lucide-react';

interface LoadCalculatorProps {
  onSelectSystemForBooking: (kVARating: string) => void;
}

export const LoadCalculator: React.FC<LoadCalculatorProps> = ({ onSelectSystemForBooking }) => {
  const [appliances, setAppliances] = useState<ApplianceItem[]>(INITIAL_APPLIANCES);
  const [fuelCostMonthly, setFuelCostMonthly] = useState<number>(250000); // ₦250k default
  const [aiReport, setAiReport] = useState<any | null>(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Calculate totals
  const totals = useMemo(() => {
    let continuousWatts = 0;
    let surgeWatts = 0;
    let dailyKWh = 0;

    appliances.forEach(app => {
      if (app.quantity > 0) {
        const itemContinuous = app.typicalWatts * app.quantity;
        const itemSurge = itemContinuous * app.surgeMultiplier;
        const itemEnergyDaily = (itemContinuous * app.hoursPerDay) / 1000;

        continuousWatts += itemContinuous;
        surgeWatts += itemSurge;
        dailyKWh += itemEnergyDaily;
      }
    });

    // Recommend Inverter kVA
    let recommendedKVA = 2.5;
    if (surgeWatts > 8000 || continuousWatts > 6000) {
      recommendedKVA = 10;
    } else if (surgeWatts > 4500 || continuousWatts > 3200) {
      recommendedKVA = 5;
    } else if (surgeWatts > 2800 || continuousWatts > 2000) {
      recommendedKVA = 3.5;
    }

    // Recommend Battery kWh (assume 12-hour backup at 80% DOD)
    const requiredBatteryKWh = Math.round((dailyKWh * 0.7) * 10) / 10;

    // Recommend Solar Panel Count (assume 550W panels & 5.5 peak sun hours in Nigeria)
    const requiredSolarKW = (dailyKWh * 1.2) / 5.2;
    const recommendedPanelCount = Math.max(2, Math.ceil((requiredSolarKW * 1000) / 550));

    // Generator Savings Calculation (Assuming ₦1,200/L petrol/diesel, ~0.6L/kWh generator consumption)
    const monthlyGenFuelCost = fuelCostMonthly;
    const yearlySavings = monthlyGenFuelCost * 12;

    return {
      continuousWatts,
      surgeWatts,
      dailyKWh: Math.round(dailyKWh * 10) / 10,
      recommendedKVA,
      requiredBatteryKWh: Math.max(5.12, requiredBatteryKWh),
      recommendedPanelCount: recommendedPanelCount % 2 === 0 ? recommendedPanelCount : recommendedPanelCount + 1,
      yearlySavings
    };
  }, [appliances, fuelCostMonthly]);

  const updateQuantity = (id: string, delta: number) => {
    setAppliances(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const handleAskAiAdvisor = async () => {
    setIsGeneratingAi(true);
    setAiReport(null);
    try {
      const activeAppsList = appliances
        .filter(a => a.quantity > 0)
        .map(a => `${a.quantity}x ${a.name} (${a.hoursPerDay} hrs/day)`);

      const res = await fetch('/api/ai-load-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appliances: activeAppsList,
          monthlyGeneratorCostNGN: `₦${fuelCostMonthly.toLocaleString()}`,
          propertyType: "Residential / Commercial Property in Nigeria",
          locationState: "Lagos / Nigeria"
        })
      });

      const data = await res.json();
      if (data.recommendation) {
        setAiReport(data.recommendation);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <section id="calculator" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/40 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-3">
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            <span>INTERACTIVE SIZING ENGINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase font-display">
            CALCULATE YOUR ENERGY LOAD
          </h2>
          <p className="text-slate-300 text-base font-medium mt-3">
            Select daily appliances to estimate required Inverter kVA capacity, Lithium battery storage kWh, and solar panel arrays in Nigeria.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Appliance Picker */}
          <div className="lg:col-span-7 bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-6">
            
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                Select Appliances & Hours of Use
              </h3>
              <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                {appliances.filter(a => a.quantity > 0).length} Active Items
              </span>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {appliances.map((app) => (
                <div
                  key={app.id}
                  className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    app.quantity > 0
                      ? 'bg-slate-900 border-amber-500/40 text-white'
                      : 'bg-slate-900/40 border-slate-800/80 text-slate-400 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex-1">
                    <div className="text-sm font-bold text-white">{app.name}</div>
                    <div className="text-xs text-slate-400 flex items-center gap-3 mt-0.5">
                      <span>{app.typicalWatts}W each</span>
                      <span className="text-amber-400 font-medium">{app.category}</span>
                    </div>
                  </div>

                  {/* Quantity & Hours controls */}
                  <div className="flex items-center gap-4 justify-between sm:justify-end">
                    
                    {/* Hours slider */}
                    <div className="text-right">
                      <div className="text-[11px] text-slate-400">Run: <strong className="text-amber-300">{app.hoursPerDay}h/day</strong></div>
                      <input
                        type="range"
                        min="1"
                        max="24"
                        value={app.hoursPerDay}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setAppliances(prev => prev.map(a => a.id === app.id ? { ...a, hoursPerDay: val } : a));
                        }}
                        className="w-20 accent-amber-500 cursor-pointer h-1 bg-slate-800 rounded-lg"
                      />
                    </div>

                    {/* Quantity counter */}
                    <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
                      <button
                        onClick={() => updateQuantity(app.id, -1)}
                        className="p-1 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-amber-400">{app.quantity}</span>
                      <button
                        onClick={() => updateQuantity(app.id, 1)}
                        className="p-1 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>

            {/* Fuel Cost Input */}
            <div className="pt-4 border-t border-slate-800 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Fuel className="w-4 h-4 text-amber-400" />
                Current Monthly Generator Fuel Expense (Petrol/Diesel)
              </label>
              <div className="flex items-center gap-3">
                <span className="text-base font-extrabold text-white">₦</span>
                <input
                  type="number"
                  step="25000"
                  min="50000"
                  max="2000000"
                  value={fuelCostMonthly}
                  onChange={(e) => setFuelCostMonthly(parseInt(e.target.value, 10) || 0)}
                  className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl font-mono text-base text-amber-300 font-bold focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Calculated Results Summary */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-950 to-slate-900 p-6 sm:p-8 rounded-3xl border border-amber-500/30 shadow-2xl space-y-6 sticky top-28">
            
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">Recommended System</span>
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                24/7 Power Warranty
              </span>
            </div>

            {/* Primary Result Box */}
            <div className="bg-slate-900/90 p-5 rounded-2xl border border-amber-500/40 text-center space-y-1 relative overflow-hidden">
              <div className="text-xs text-slate-400 font-medium">Recommended System Capacity</div>
              <div className="text-3xl sm:text-4xl font-black text-amber-400 tracking-tight font-display">
                {totals.recommendedKVA}kVA Hybrid Solar
              </div>
              <div className="text-xs text-slate-300 font-semibold pt-1">
                Total Peak Load: <span className="text-amber-300 font-mono">{totals.continuousWatts}W</span> • Daily Energy: <span className="text-amber-300 font-mono">{totals.dailyKWh} kWh/day</span>
              </div>
            </div>

            {/* Component Specs */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 space-y-1">
                <div className="text-[11px] text-slate-400 flex items-center gap-1 font-semibold">
                  <Battery className="w-3.5 h-3.5 text-emerald-400" />
                  Lithium Battery Storage
                </div>
                <div className="text-lg font-bold text-white font-mono">
                  ~{totals.requiredBatteryKWh} kWh
                </div>
                <div className="text-[10px] text-slate-400">LiFePO4 Long Life</div>
              </div>

              <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 space-y-1">
                <div className="text-[11px] text-slate-400 flex items-center gap-1 font-semibold">
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  Solar Panels Needed
                </div>
                <div className="text-lg font-bold text-white font-mono">
                  {totals.recommendedPanelCount}x 550W Panels
                </div>
                <div className="text-[10px] text-slate-400">Tier-1 Monocrystalline</div>
              </div>
            </div>

            {/* Estimated Fuel Savings */}
            <div className="bg-gradient-to-r from-emerald-950/60 to-emerald-900/30 p-4 rounded-2xl border border-emerald-500/30 space-y-1">
              <div className="text-xs text-emerald-300 font-semibold flex items-center gap-1.5">
                <Fuel className="w-4 h-4 text-emerald-400" />
                <span>Estimated Annual Generator Fuel Savings</span>
              </div>
              <div className="text-2xl font-black text-emerald-400 font-mono">
                ₦{totals.yearlySavings.toLocaleString()} / year
              </div>
              <p className="text-[11px] text-slate-300">
                Your solar system pays for itself in ~12 to 18 months through complete fuel elimination!
              </p>
            </div>

            {/* AI Advisor Trigger */}
            <div className="pt-2">
              <button
                onClick={handleAskAiAdvisor}
                disabled={isGeneratingAi}
                className="w-full bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold py-3 px-4 rounded-xl border border-amber-500/30 transition-all flex items-center justify-center gap-2"
              >
                <Bot className="w-4 h-4 text-amber-400" />
                <span>{isGeneratingAi ? "Analyzing Load with Gemini AI..." : "Get AI Solar Engineering Advice"}</span>
              </button>

              {aiReport && (
                <div className="mt-3 p-4 bg-slate-950 rounded-2xl border border-amber-500/30 text-xs space-y-2 text-slate-200">
                  <div className="font-bold text-amber-400 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Gemini AI Engineering Report:</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {aiReport.summaryParagraph || aiReport.appliancesScheduleAdvice}
                  </p>
                  {aiReport.monthlyFuelSavingsEstimateNGN && (
                    <div className="text-emerald-400 font-bold">
                      Savings: {aiReport.monthlyFuelSavingsEstimateNGN}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Direct Booking CTA */}
            <button
              onClick={() => {
                onSelectSystemForBooking(`${totals.recommendedKVA}kVA Package`);
                const elem = document.querySelector("#booking");
                if (elem) elem.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 text-base"
            >
              <span>Book Consultation for {totals.recommendedKVA}kVA System</span>
              <ArrowRight className="w-5 h-5 text-slate-950" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
