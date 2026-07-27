import React, { useState } from 'react';
import { ContactInfo } from '../types';
import { Sun, Zap, Menu, X, CalendarCheck, ShieldCheck, ClipboardList } from 'lucide-react';

interface NavbarProps {
  contactInfo: ContactInfo;
  onOpenBooking: () => void;
  onOpenAdminModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  contactInfo,
  onOpenBooking,
  onOpenAdminModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Gallery Projects", href: "#gallery" },
    { label: "Packages & Pricing", href: "#packages" },
    { label: "Load Calculator", href: "#calculator" },
    { label: "Book Audit", href: "#booking" },
    { label: "Contact Us", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const elem = document.querySelector(href);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-white border-b-2 border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-amber-400 flex items-center justify-center text-slate-950 font-black shadow-sm group-hover:scale-105 transition-transform">
              <div className="w-4 h-4 bg-slate-900 rounded-full flex items-center justify-center">
                <Sun className="w-2.5 h-2.5 text-amber-400" />
              </div>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tighter text-slate-900 block font-display uppercase leading-none">
                {contactInfo.companyName.split(" ")[0]} <span className="text-amber-500">{contactInfo.companyName.split(" ").slice(1).join(" ")}</span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1 mt-0.5">
                <ShieldCheck className="w-3 h-3 text-amber-500" />
                Clean Power Solutions
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8 text-xs font-black uppercase tracking-widest">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="text-slate-800 hover:text-amber-500 transition-colors py-2 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenAdminModal}
              className="px-4 py-2 border-2 border-slate-200 text-slate-800 hover:border-slate-900 font-extrabold text-xs uppercase tracking-widest rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
              title="View Booked Consultations"
            >
              <ClipboardList className="w-4 h-4 text-slate-700" />
              <span>Bookings</span>
            </button>

            <button
              onClick={() => {
                const elem = document.querySelector("#booking");
                if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                else onOpenBooking();
              }}
              className="px-6 py-2.5 bg-slate-900 hover:bg-amber-400 hover:text-slate-950 text-white font-black text-xs uppercase tracking-widest rounded-full transition-all shadow-md flex items-center gap-2 group cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-amber-400 group-hover:text-slate-950 transition-colors" />
              <span>Get Quote</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="text-left font-semibold text-slate-800 hover:text-amber-600 py-2.5 px-3 rounded-lg hover:bg-amber-50 text-base"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                const elem = document.querySelector("#booking");
                if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                else onOpenBooking();
              }}
              className="w-full bg-amber-500 text-slate-950 text-center font-bold py-3 rounded-xl shadow-sm flex items-center justify-center gap-2 text-base"
            >
              <CalendarCheck className="w-5 h-5 text-slate-950" />
              <span>Book Free Consultation</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdminModal();
              }}
              className="w-full bg-slate-100 text-slate-700 font-semibold py-2.5 rounded-xl text-center text-sm flex items-center justify-center gap-2"
            >
              <ClipboardList className="w-4 h-4 text-slate-600" />
              <span>Manage Consultations</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
