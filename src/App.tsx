import React, { useState, useEffect } from 'react';
import { ContactInfo, SolarProject } from './types';
import { DEFAULT_CONTACT_INFO } from './data/initialData';
import { ContactBar } from './components/ContactBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { LoadCalculator } from './components/LoadCalculator';
import { Packages } from './components/Packages';
import { BookingForm } from './components/BookingForm';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ContactEditorModal } from './components/ContactEditorModal';
import { AdminConsultationsModal } from './components/AdminConsultationsModal';

export default function App() {
  const [contactInfo, setContactInfo] = useState<ContactInfo>(() => {
    const saved = localStorage.getItem('mecktech_contact_info') || localStorage.getItem('solatronix_contact_info');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_CONTACT_INFO,
          ...parsed,
          companyName: (!parsed.companyName || parsed.companyName.includes("Solatronix")) ? "MeckTech Solar & Inverter Systems" : parsed.companyName,
          phonePrimary: (parsed.phonePrimary && parsed.phonePrimary !== "+234 803 987 6543" && parsed.phonePrimary !== "09085659626") ? parsed.phonePrimary : "09085659636",
          whatsappNumber: (parsed.whatsappNumber && parsed.whatsappNumber !== "2348039876543" && parsed.whatsappNumber !== "2349085659626") ? parsed.whatsappNumber : "2349085659636"
        };
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_CONTACT_INFO;
  });

  const [isEditContactModalOpen, setIsEditContactModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [selectedProjectForBooking, setSelectedProjectForBooking] = useState<SolarProject | null>(null);

  const handleSaveContactInfo = (updated: ContactInfo) => {
    setContactInfo(updated);
    localStorage.setItem('mecktech_contact_info', JSON.stringify(updated));
    localStorage.setItem('solatronix_contact_info', JSON.stringify(updated));
  };

  const handleSelectProjectForBooking = (proj: SolarProject) => {
    setSelectedProjectForBooking(proj);
    const elem = document.querySelector("#booking");
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPackageForBooking = (pkgName: string) => {
    const elem = document.querySelector("#booking");
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Quick Contact Bar */}
      <ContactBar
        contactInfo={contactInfo}
        onOpenEditModal={() => setIsEditContactModalOpen(true)}
      />

      {/* Main Sticky Navbar */}
      <Navbar
        contactInfo={contactInfo}
        onOpenBooking={() => {
          const elem = document.querySelector("#booking");
          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Banner */}
        <Hero
          contactInfo={contactInfo}
          onBookClick={() => {
            const elem = document.querySelector("#booking");
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Gallery Section */}
        <Gallery
          onSelectProjectForBooking={handleSelectProjectForBooking}
        />

        {/* Interactive Load & Savings Calculator */}
        <LoadCalculator
          onSelectSystemForBooking={handleSelectPackageForBooking}
        />

        {/* Packages Section */}
        <Packages
          onSelectPackage={handleSelectPackageForBooking}
        />

        {/* Consultation Booking Form */}
        <BookingForm
          contactInfo={contactInfo}
          preselectedProject={selectedProjectForBooking}
        />

        {/* Contact Information & FAQs */}
        <ContactSection
          contactInfo={contactInfo}
          onOpenEditModal={() => setIsEditContactModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        contactInfo={contactInfo}
        onOpenEditModal={() => setIsEditContactModalOpen(true)}
      />

      {/* Modals */}
      <ContactEditorModal
        isOpen={isEditContactModalOpen}
        onClose={() => setIsEditContactModalOpen(false)}
        contactInfo={contactInfo}
        onSave={handleSaveContactInfo}
      />

      <AdminConsultationsModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
      />

    </div>
  );
}
