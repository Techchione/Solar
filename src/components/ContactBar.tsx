import React from 'react';
import { ContactInfo } from '../types';
import { Phone, MapPin, Mail, Settings, MessageSquare } from 'lucide-react';

interface ContactBarProps {
  contactInfo: ContactInfo;
  onOpenEditModal: () => void;
}

export const ContactBar: React.FC<ContactBarProps> = ({ contactInfo, onOpenEditModal }) => {
  return (
    <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        {/* Left: Address & Hours */}
        <div className="flex flex-wrap items-center gap-4 text-center sm:text-left">
          <div className="flex items-center gap-1.5 text-amber-400 font-medium">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-amber-500" />
            <span className="truncate max-w-xs sm:max-w-md">{contactInfo.addressMain}</span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
            <Mail className="w-3.5 h-3.5 text-slate-500" />
            <span>{contactInfo.email}</span>
          </div>
        </div>

        {/* Right: Phone, WhatsApp & Customize Button */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${contactInfo.phonePrimary.replace(/\s+/g, '')}`}
            className="flex items-center gap-1 hover:text-amber-400 transition-colors font-semibold text-white"
            title="Call Primary Line"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>{contactInfo.phonePrimary}</span>
          </a>

          {contactInfo.whatsappNumber && (
            <a
              href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1 bg-emerald-600/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30 hover:bg-emerald-600/30 transition-all font-medium"
            >
              <MessageSquare className="w-3 h-3 text-emerald-400" />
              <span>WhatsApp Us</span>
            </a>
          )}

          <button
            onClick={onOpenEditModal}
            className="flex items-center gap-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-md border border-amber-500/30 transition-all text-[11px] font-medium"
            title="Update address and phone number for this website"
          >
            <Settings className="w-3 h-3 text-amber-400" />
            <span>Edit Address & Phone</span>
          </button>
        </div>
      </div>
    </div>
  );
};
