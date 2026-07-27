import React from 'react';
import { SYSTEM_PACKAGES } from '../data/initialData';
import { Zap, CheckCircle2, ShieldCheck, Sun, Battery, ArrowRight, Star } from 'lucide-react';

interface PackagesProps {
  onSelectPackage: (pkgName: string) => void;
}

export const Packages: React.FC<PackagesProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="py-20 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 text-slate-900 border border-amber-400/40 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
            <span>BUNDLED SYSTEMS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tighter uppercase font-display">
            SOLAR & INVERTER PACKAGES
          </h2>
          <p className="text-slate-600 text-base font-medium mt-3">
            Engineered turn-key solar systems complete with Tier-1 monocrystalline PV panels, pure sine wave hybrid inverters, and long-life Lithium LiFePO4 batteries.
          </p>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SYSTEM_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-3xl p-6 shadow-sm border transition-all duration-300 flex flex-col justify-between relative ${
                pkg.popularBadge
                  ? 'border-amber-500 ring-2 ring-amber-500/20 shadow-xl'
                  : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
              }`}
            >
              {pkg.popularBadge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 font-extrabold text-[11px] px-3 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
                  <Star className="w-3 h-3 fill-slate-950" />
                  <span>Most Popular in Nigeria</span>
                </div>
              )}

              <div className="space-y-4">
                
                {/* Package Name & Tagline */}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-amber-600 font-semibold mt-1">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Price Tag */}
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-xs text-slate-400 block font-medium">Turn-Key Price Estimate:</span>
                  <span className="text-lg font-black text-slate-900 font-mono text-amber-600">
                    {pkg.priceEstimateNGN}
                  </span>
                </div>

                {/* Equipment Highlights */}
                <div className="space-y-2 text-xs text-slate-700">
                  <div className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span><strong>Inverter:</strong> {pkg.inverterRating}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Battery className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>Battery:</strong> {pkg.batteryType}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Sun className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span><strong>Panels:</strong> {pkg.solarPanels}</span>
                  </div>
                </div>

                {/* Appliances List */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block">Typical Appliances Run:</span>
                  {pkg.typicalAppliances.map((app, idx) => (
                    <div key={idx} className="text-xs text-slate-600 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Action CTA */}
              <div className="pt-6 mt-6 border-t border-slate-100">
                <button
                  onClick={() => {
                    onSelectPackage(pkg.name);
                    const elem = document.querySelector("#booking");
                    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full py-3.5 rounded-full font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    pkg.popularBadge
                      ? 'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-md'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <span>Select Package</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
