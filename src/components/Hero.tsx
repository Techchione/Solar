import React from 'react';
import { ContactInfo } from '../types';
import solarHeroImg from '../assets/images/solar_hero_roof_1785191469541.jpg';
import { Calendar, ArrowRight, ShieldCheck, Zap, Fuel, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  contactInfo: ContactInfo;
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ contactInfo, onBookClick }) => {
  return (
    <section className="relative bg-[#F9FAF8] text-slate-900 overflow-hidden py-12 lg:py-20 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-400/20 text-slate-900 border border-amber-400/40 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>NIGERIA'S PREMIER SOLAR ENGINEERS</span>
            </div>

            {/* Massive Bold Headline */}
            <h1 className="text-5xl sm:text-7xl lg:text-8xl xl:text-[96px] leading-[0.88] font-black tracking-tighter text-slate-900 font-display">
              SOLAR <br className="hidden sm:inline" />
              <span className="text-amber-500">POWER</span> <br className="hidden sm:inline" />
              NIGERIA.
            </h1>

            {/* Subtitle */}
            <p className="max-w-xl text-base sm:text-lg text-slate-600 font-medium leading-snug mx-auto lg:mx-0">
              Say goodbye to noise and high fuel costs. Premium Tier-1 hybrid inverters and high-efficiency monocrystalline solar panels engineered for the Nigerian climate.
            </p>

            {/* Key Value Points */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-left">
              <div className="bg-white p-3.5 rounded-2xl border-2 border-slate-100 shadow-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-black uppercase tracking-wider text-slate-900">0% Smoke</div>
                  <div className="text-[11px] text-slate-500 font-semibold">Zero generator fumes</div>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border-2 border-slate-100 shadow-xs flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-black uppercase tracking-wider text-slate-900">5-Yr Warranty</div>
                  <div className="text-[11px] text-slate-500 font-semibold">Lithium LiFePO4</div>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border-2 border-slate-100 shadow-xs col-span-2 sm:col-span-1 flex items-start gap-2.5">
                <Fuel className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-black uppercase tracking-wider text-slate-900">100% Savings</div>
                  <div className="text-[11px] text-slate-500 font-semibold">Save ₦200k+ monthly</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => {
                  const elem = document.querySelector("#booking");
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                  else onBookClick();
                }}
                className="w-full sm:w-auto bg-amber-400 hover:bg-amber-500 text-slate-950 font-black px-8 py-4 rounded-full shadow-lg transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest cursor-pointer group"
              >
                <Calendar className="w-4 h-4 text-slate-950" />
                <span>Schedule Free Audit</span>
                <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#gallery"
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-black px-7 py-4 rounded-full transition-all text-center text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <span>View Projects</span>
              </a>
            </div>

            {/* Quick Contact Footer Bar */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-semibold">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-slate-800 font-bold uppercase text-[11px] tracking-wider">Fast 24-48 Hr Deployment</span>
              </div>
              <div>
                Call Direct: <a href={`tel:${contactInfo.phonePrimary.replace(/\s+/g, '')}`} className="text-slate-900 font-black hover:text-amber-500">{contactInfo.phonePrimary}</a>
              </div>
            </div>

          </div>

          {/* Right Column - Hero Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-200 group">
              <img
                src={solarHeroImg}
                alt="Solar PV Installation rooftop in Nigeria"
                className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

              {/* Floating Badge */}
              <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-amber-400/40 text-white flex items-center gap-3 shadow-xl">
                <div className="w-9 h-9 rounded-full bg-amber-400 flex items-center justify-center text-slate-950 font-black">
                  <Zap className="w-5 h-5 text-slate-950" />
                </div>
                <div>
                  <div className="text-sm font-black text-white uppercase tracking-wider">500+ Solar Arrays</div>
                  <div className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">Installed Across Nigeria</div>
                </div>
              </div>

              {/* Bottom Card Summary */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-700/80 text-white">
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="font-black text-amber-400 uppercase tracking-widest text-[10px]">Featured Rooftop Array</span>
                  <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">Lekki Phase 1</span>
                </div>
                <div className="text-sm sm:text-base font-black text-white font-display">5kVA Hybrid Solar + 10.2kWh LiFePO4</div>
                <div className="text-xs text-slate-300 font-medium mt-1">
                  Powers 1.5HP AC, Freezer, Water Pump, TV & Lights 24/7
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
