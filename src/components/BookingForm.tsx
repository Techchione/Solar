import React, { useState } from 'react';
import { ContactInfo, SolarProject } from '../types';
import { Calendar, Clock, MapPin, Phone, Mail, User, Building, CheckCircle2, MessageSquare, ShieldCheck, ArrowRight, FileText, Send } from 'lucide-react';

interface BookingFormProps {
  contactInfo: ContactInfo;
  preselectedProject?: SolarProject | null;
}

export const BookingForm: React.FC<BookingFormProps> = ({ contactInfo, preselectedProject }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    state: 'Lagos',
    city: 'Ikeja',
    siteAddress: '',
    propertyType: 'Residential Duplex',
    energyGoal: 'Replace Generator Completely',
    currentFuelCostMonthly: '₦200,000 - ₦400,000 / month',
    majorAppliances: ['1.5HP Inverter AC', 'Deep Freezer', 'Water Pump', 'Smart TV & Lights'],
    preferredDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    preferredTimeSlot: 'Morning (10:00 AM - 12:00 PM)',
    consultationType: 'On-Site Physical Audit',
    additionalNotes: preselectedProject ? `Interested in similar setup as: ${preselectedProject.title}` : ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingResponse, setBookingResponse] = useState<any | null>(null);

  const nigerianStates = [
    'Lagos', 'Abuja (FCT)', 'Rivers', 'Oyo', 'Enugu', 'Ogun', 'Anambra',
    'Delta', 'Edo', 'Kano', 'Kaduna', 'Kwara', 'Ondo', 'Imo', 'Osun', 'Akwa Ibom'
  ];

  const propertyOptions = [
    'Residential Flat / Apartment',
    'Residential Duplex / Villa',
    'Commercial Office Plaza',
    'Hospital / Medical Clinic',
    'School / University',
    'Industrial Factory / Warehouse',
    'Farm / Agriculture / Processing',
    'Other Commercial Property'
  ];

  const goalOptions = [
    'Replace Petrol/Diesel Generator Completely',
    'Cut PHCN Electricity Bill (Band A tariff relief)',
    '24/7 Uninterrupted Clean Power Backup',
    'Upgrade Existing Inverter System to Lithium Batteries'
  ];

  const applianceOptions = [
    '1.5HP / 2.0HP Inverter ACs',
    'Non-Inverter ACs',
    'Deep Freezer / Cold Storage',
    'Double Door Refrigerator',
    '1.0HP Water Pumping Machine',
    'Submersible Borehole Pump',
    'Smart TVs, Soundbar & Decoders',
    'Laptops, Desktops & Wi-Fi',
    'Full Indoor & Outdoor Lighting'
  ];

  const toggleAppliance = (item: string) => {
    if (formData.majorAppliances.includes(item)) {
      setFormData({
        ...formData,
        majorAppliances: formData.majorAppliances.filter(a => a !== item)
      });
    } else {
      setFormData({
        ...formData,
        majorAppliances: [...formData.majorAppliances, item]
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setBookingResponse(data);
      } else {
        alert(data.error || 'Failed to submit consultation booking.');
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/40 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-3">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>ENERGY AUDIT SCHEDULER</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase font-display">
            BOOK CONSULTATION
          </h2>
          <p className="text-slate-300 text-base font-medium mt-3">
            Our certified solar engineers analyze your power requirements and provide a transparent turn-key proposal for your property in Nigeria.
          </p>
        </div>

        {bookingResponse ? (
          /* Confirmation Card */
          <div className="max-w-2xl mx-auto bg-slate-950 p-8 sm:p-10 rounded-3xl border border-amber-500/40 shadow-2xl text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>

            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">Booking Confirmed</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Consultation Ticket: {bookingResponse.booking.id}
              </h3>
              <p className="text-slate-300 text-sm mt-2">
                Thank you, <strong className="text-white">{bookingResponse.booking.fullName}</strong>! Our engineering lead for <strong className="text-amber-300">{bookingResponse.booking.state} State</strong> has received your audit request for <strong className="text-amber-300">{bookingResponse.booking.preferredDate}</strong>.
              </p>
            </div>

            {/* Ticket Summary Details */}
            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-left text-xs space-y-2">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Site Address:</span>
                <span className="text-white font-semibold text-right max-w-xs">{bookingResponse.booking.siteAddress}, {bookingResponse.booking.city}, {bookingResponse.booking.state}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Contact Phone:</span>
                <span className="text-amber-400 font-mono font-bold">{bookingResponse.booking.phone}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Property Type:</span>
                <span className="text-white font-medium">{bookingResponse.booking.propertyType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Consultation Format:</span>
                <span className="text-emerald-400 font-semibold">{bookingResponse.booking.consultationType}</span>
              </div>
            </div>

            {/* Direct WhatsApp Action */}
            <div className="pt-2 space-y-3">
              <a
                href={bookingResponse.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 text-base"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>Send Booking Slip to WhatsApp Engineer</span>
              </a>

              <button
                onClick={() => setBookingResponse(null)}
                className="text-xs text-slate-400 hover:text-white underline font-medium"
              >
                Book Another Consultation
              </button>
            </div>
          </div>
        ) : (
          /* Main Booking Form */
          <div className="max-w-4xl mx-auto bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
            
            <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-8">
              
              {/* Step 1: Contact & Location */}
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-amber-400 mb-4 flex items-center gap-2 border-b border-slate-800 pb-2">
                  <User className="w-4 h-4 text-amber-500" />
                  1. Contact & Site Location in Nigeria
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Chief Babatunde Okafor"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full border-b-2 border-slate-800 focus:border-amber-400 p-2 text-sm text-white bg-slate-900 rounded-lg outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                      Phone Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="08012345678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full border-b-2 border-slate-800 focus:border-amber-400 p-2 text-sm text-white bg-slate-900 rounded-lg outline-none transition-colors font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      State in Nigeria *
                    </label>
                    <select
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {nigerianStates.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Site Street Address / Landmarking *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Plot 12, Admiralty Way, Lekki Phase 1, Lagos"
                      value={formData.siteAddress}
                      onChange={(e) => setFormData({ ...formData, siteAddress: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Property & Energy Requirements */}
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-400 mb-4 flex items-center gap-2 border-b border-slate-800 pb-2">
                  <Building className="w-4 h-4 text-amber-500" />
                  2. Property & Power Goals
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Property Category
                    </label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {propertyOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Primary Power Goal
                    </label>
                    <select
                      value={formData.energyGoal}
                      onChange={(e) => setFormData({ ...formData, energyGoal: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {goalOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Appliances Checklist */}
                <div className="mt-4">
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Select Major Appliances You Intend to Run on Solar:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {applianceOptions.map((app) => {
                      const isSelected = formData.majorAppliances.includes(app);
                      return (
                        <button
                          key={app}
                          type="button"
                          onClick={() => toggleAppliance(app)}
                          className={`p-2.5 rounded-xl text-xs font-medium text-left border transition-all flex items-center justify-between ${
                            isSelected
                              ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <span>{app}</span>
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 3: Schedule & Preference */}
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-400 mb-4 flex items-center gap-2 border-b border-slate-800 pb-2">
                  <Clock className="w-4 h-4 text-amber-500" />
                  3. Preferred Appointment Date & Audit Format
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Preferred Audit Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Time Slot
                    </label>
                    <select
                      value={formData.preferredTimeSlot}
                      onChange={(e) => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="Morning (9:00 AM - 12:00 PM)">Morning (9:00 AM - 12:00 PM)</option>
                      <option value="Afternoon (1:00 PM - 4:00 PM)">Afternoon (1:00 PM - 4:00 PM)</option>
                      <option value="Evening (4:00 PM - 6:00 PM)">Evening (4:00 PM - 6:00 PM)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Audit Type
                    </label>
                    <select
                      value={formData.consultationType}
                      onChange={(e) => setFormData({ ...formData, consultationType: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="On-Site Physical Audit">On-Site Physical Audit (Recommended)</option>
                      <option value="Virtual Video/Phone Call">Virtual Video/Phone Call</option>
                      <option value="WhatsApp Direct Assessment">WhatsApp Direct Assessment</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Special Notes or Instructions
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Mention any specific inverter preference, roofing type, or existing generator size..."
                    value={formData.additionalNotes}
                    onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Free & No Obligation • Certified Engineers Across Nigeria</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-amber-400 hover:bg-amber-500 text-slate-950 font-black px-8 py-4 rounded-full shadow-xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Booking Consultation...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-slate-950" />
                      <span>SCHEDULE AUDIT</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </section>
  );
};
