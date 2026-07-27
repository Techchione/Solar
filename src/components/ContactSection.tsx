import React, { useState } from 'react';
import { ContactInfo } from '../types';
import { FAQS } from '../data/initialData';
import { Phone, MapPin, Mail, MessageSquare, Clock, Building, Settings, ChevronDown, ChevronUp, Send, CheckCircle2 } from 'lucide-react';

interface ContactSectionProps {
  contactInfo: ContactInfo;
  onOpenEditModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ contactInfo, onOpenEditModal }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [contactFormSent, setContactFormSent] = useState(false);
  const [msgData, setMsgData] = useState({ name: '', phone: '', email: '', message: '' });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setContactFormSent(true);
    setTimeout(() => {
      setContactFormSent(false);
      setMsgData({ name: '', phone: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/40 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-3">
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>24/7 ENGINEERING DESK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase font-display">
            CONTACT & HEADQUARTERS
          </h2>
          <p className="text-slate-300 text-base font-medium mt-3">
            Reach out to our certified solar engineering team in Nigeria via phone, WhatsApp, or email anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Info & Branch Addresses */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact Details Card */}
            <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6">
              
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Building className="w-5 h-5 text-amber-400" />
                  Official Contact Details
                </h3>
                <button
                  onClick={onOpenEditModal}
                  className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/30 transition-all"
                  title="Update address and phone number"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Edit Info</span>
                </button>
              </div>

              {/* Main Address */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Main Headquarters (Nigeria)</div>
                  <div className="text-sm font-semibold text-white mt-0.5 leading-snug">
                    {contactInfo.addressMain}
                  </div>
                </div>
              </div>

              {/* Primary Phone */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Primary Phone Line</div>
                  <a
                    href={`tel:${contactInfo.phonePrimary.replace(/\s+/g, '')}`}
                    className="text-base font-bold text-amber-400 hover:underline font-mono mt-0.5 block"
                  >
                    {contactInfo.phonePrimary}
                  </a>
                  <div className="text-[11px] text-slate-400 mt-0.5">Secondary: {contactInfo.phoneSecondary}</div>
                </div>
              </div>

              {/* WhatsApp & Email */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={`https://wa.me/${contactInfo.whatsappNumber.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 p-3 rounded-2xl border border-emerald-500/30 transition-all text-xs font-bold flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="bg-slate-900 hover:bg-slate-800 text-slate-200 p-3 rounded-2xl border border-slate-800 transition-all text-xs font-bold flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>Send Email</span>
                </a>
              </div>

              {/* Branches */}
              {contactInfo.addressBranches.length > 0 && (
                <div className="pt-4 border-t border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Branch Locations</div>
                  {contactInfo.addressBranches.map((br, idx) => (
                    <div key={idx} className="text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/80">
                      • {br}
                    </div>
                  ))}
                </div>
              )}

              {/* Operating Hours */}
              <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{contactInfo.workingHours}</span>
              </div>

            </div>

          </div>

          {/* Right Column: Direct Quick Message Form & FAQs */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Quick Inquiry Form */}
            <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl">
              <h3 className="text-lg font-bold text-white mb-2">Send a Direct Message</h3>
              <p className="text-slate-400 text-xs mb-4">Have an inquiry or custom specification? Fill out this quick form and our support team will respond within 30 minutes.</p>

              {contactFormSent ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-2xl text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <div className="text-sm font-bold text-white">Message Sent Successfully!</div>
                  <p className="text-xs text-emerald-200">Our engineering desk will contact you at {msgData.phone || contactInfo.phonePrimary} shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={msgData.name}
                      onChange={(e) => setMsgData({ ...msgData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={msgData.phone}
                      onChange={(e) => setMsgData({ ...msgData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-500 focus:outline-none font-mono"
                    />
                  </div>

                  <textarea
                    rows={3}
                    required
                    placeholder="Describe your power requirement or query..."
                    value={msgData.message}
                    onChange={(e) => setMsgData({ ...msgData, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-amber-400 hover:bg-amber-500 text-slate-950 font-black px-6 py-3.5 rounded-full text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-slate-950" />
                    <span>SEND MESSAGE</span>
                  </button>
                </form>
              )}
            </div>

            {/* FAQs Accordion */}
            <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-4">
              <h3 className="text-lg font-bold text-white mb-4">Frequently Asked Questions in Nigeria</h3>

              <div className="space-y-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full p-4 text-left font-semibold text-xs sm:text-sm text-slate-200 flex justify-between items-center gap-3 hover:text-amber-400 transition-colors"
                      >
                        <span>{faq.question}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-amber-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />}
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
