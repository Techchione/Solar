import React from 'react';
import { ContactInfo } from '../types';
import { Sun, Zap, MapPin, Phone, Mail, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  contactInfo: ContactInfo;
  onOpenEditModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ contactInfo, onOpenEditModal }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center text-slate-950 shadow-md">
                <Sun className="w-6 h-6 text-slate-950" />
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-tight block uppercase font-display">
                  {contactInfo.companyName}
                </span>
                <span className="text-[10px] text-amber-400 font-black uppercase tracking-widest">
                  {contactInfo.rcNumber ? `CAC Reg: ${contactInfo.rcNumber}` : 'Licensed Solar PV Engineers'}
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs font-medium leading-relaxed max-w-sm">
              {contactInfo.tagline}. Tier-1 Solar PV, Pure Sine Wave Inverters, and LiFePO4 Lithium Storage across Nigeria.
            </p>

            <div className="flex items-center gap-2 text-emerald-400 font-black text-[11px] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>5-Yr Battery • 25-Yr Panel Guarantee</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">Quick Navigation</h4>
            <ul className="space-y-2 text-slate-300 font-bold uppercase text-[11px] tracking-wider">
              <li><a href="#gallery" className="hover:text-amber-400 transition-colors">Installations Gallery</a></li>
              <li><a href="#packages" className="hover:text-amber-400 transition-colors">Solar Bundles</a></li>
              <li><a href="#calculator" className="hover:text-amber-400 transition-colors">Load Calculator</a></li>
              <li><a href="#booking" className="hover:text-amber-400 transition-colors">Book Consultation</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact Information</a></li>
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">Headquarters & Support</h4>
              <button
                onClick={onOpenEditModal}
                className="text-[10px] text-amber-400 hover:underline font-black uppercase tracking-widest cursor-pointer"
              >
                Edit Info
              </button>
            </div>

            <div className="space-y-2 text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{contactInfo.addressMain}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${contactInfo.phonePrimary.replace(/\s+/g, '')}`} className="hover:text-amber-400 font-bold font-mono">
                  {contactInfo.phonePrimary}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{contactInfo.email}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} {contactInfo.companyName}. All rights reserved. Built for reliable clean power in Nigeria.
          </div>
          <div className="flex items-center gap-1">
            <span>Powered by Clean Solar PV & Smart Lithium Inverters</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
