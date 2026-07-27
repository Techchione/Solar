import React, { useState } from 'react';
import { SolarProject } from '../types';
import { GALLERY_PROJECTS } from '../data/initialData';
import { MapPin, Zap, Battery, Sun, Quote, CheckCircle, Search, Filter, ExternalLink, ArrowRight, X } from 'lucide-react';

interface GalleryProps {
  onSelectProjectForBooking: (project: SolarProject) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onSelectProjectForBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProjectModal, setActiveProjectModal] = useState<SolarProject | null>(null);

  const categories = ['All', 'Residential', 'Commercial', 'Battery Upgrade'];

  const filteredProjects = GALLERY_PROJECTS.filter((proj) => {
    const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.equipmentSummary.some(eq => eq.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="gallery" className="py-20 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 text-slate-900 border border-amber-400/40 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-3">
            <Sun className="w-3.5 h-3.5 text-amber-600" />
            <span>ENGINEERING GALLERY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tighter uppercase font-display">
            COMPLETED INSTALLATIONS
          </h2>
          <p className="text-slate-600 text-base font-medium mt-3">
            Explore turn-key solar systems across homes, commercial plazas, and offices in Nigeria. Click any project to inspect technical specifications.
          </p>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10 bg-white p-4 rounded-2xl border-2 border-slate-200 shadow-xs">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat === 'All' ? 'All Installations' : cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Lekki, Abuja, 5kVA..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-2 border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:border-slate-900 text-slate-900"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold uppercase"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200/80 hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => setActiveProjectModal(project)}
            >
              {/* Project Thumbnail Image */}
              <div className="relative h-56 overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Top Category Badge */}
                <div className="absolute top-3 left-3 bg-slate-900/90 text-amber-400 px-3 py-1 rounded-full text-[11px] font-bold border border-amber-500/30 flex items-center gap-1.5 backdrop-blur-xs">
                  <Zap className="w-3 h-3 text-amber-400" />
                  <span>{project.capacityKVA}kVA {project.category}</span>
                </div>

                {/* Location Badge */}
                <div className="absolute bottom-3 left-3 text-white flex items-center gap-1 text-xs font-semibold backdrop-blur-xs bg-slate-950/60 px-2.5 py-1 rounded-md">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{project.location}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-xs mt-2 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Spec Highlights */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                    <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>Inverter: {project.capacityKVA}kVA</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                    <Battery className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Battery: {project.batteryCapacityKWh}kWh</span>
                  </div>
                  <div className="col-span-2 flex items-center gap-1.5 text-slate-600 text-[11px]">
                    <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>Solar Panels: {project.solarPanelWatts}W Total PV Array</span>
                  </div>
                </div>

                {/* Testimonial Snippet */}
                {project.clientTestimonial && (
                  <div className="border-l-2 border-amber-500 pl-3 py-1 italic text-xs text-slate-600">
                    "{project.clientTestimonial.quote.slice(0, 90)}..."
                    <div className="not-italic font-bold text-slate-800 text-[11px] mt-0.5">
                      — {project.clientTestimonial.clientName}
                    </div>
                  </div>
                )}

                {/* Action CTA */}
                <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                  <span className="text-amber-600 font-bold flex items-center gap-1">
                    Inspect Specs <ExternalLink className="w-3 h-3" />
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProjectForBooking(project);
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3 py-1.5 rounded-lg transition-colors text-[11px] flex items-center gap-1"
                  >
                    Request Similar Setup
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-3">
            <Filter className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No matching installations found</h3>
            <p className="text-slate-500 text-sm">Try clearing your search query or selecting a different project category tab.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Lightbox Modal for Selected Project */}
      {activeProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden border border-slate-200 my-8">
            
            {/* Header Image */}
            <div className="relative h-64 sm:h-80 bg-slate-950">
              <img
                src={activeProjectModal.image}
                alt={activeProjectModal.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

              <button
                onClick={() => setActiveProjectModal(null)}
                className="absolute top-4 right-4 p-2 bg-slate-900/80 hover:bg-slate-900 text-white rounded-full transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <div className="flex items-center gap-2">
                  <span className="bg-amber-500 text-slate-950 font-extrabold text-xs px-2.5 py-0.5 rounded-full">
                    {activeProjectModal.capacityKVA}kVA {activeProjectModal.category}
                  </span>
                  <span className="text-slate-300 text-xs flex items-center gap-1 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {activeProjectModal.location}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  {activeProjectModal.title}
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
              
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">Project Overview</h4>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {activeProjectModal.description}
                </p>
              </div>

              {/* Equipment Installed */}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-500" />
                  Installed Equipment & Components
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeProjectModal.equipmentSummary.map((eq, idx) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 text-xs font-semibold text-slate-800 flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{eq}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Major Appliances Powered */}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-amber-500" />
                  Major Appliances Run Seamlessly
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProjectModal.appliancesPowered.map((app, idx) => (
                    <span key={idx} className="bg-amber-50 text-amber-900 border border-amber-200/80 text-xs px-3 py-1.5 rounded-lg font-medium">
                      ✓ {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Testimonial Quote */}
              {activeProjectModal.clientTestimonial && (
                <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/5 p-5 rounded-2xl border border-amber-500/20 relative">
                  <Quote className="w-8 h-8 text-amber-400/40 absolute right-4 top-4" />
                  <p className="text-slate-800 text-xs sm:text-sm italic font-medium relative z-10">
                    "{activeProjectModal.clientTestimonial.quote}"
                  </p>
                  <div className="mt-3 text-xs font-bold text-amber-900">
                    — {activeProjectModal.clientTestimonial.clientName} <span className="text-slate-500 font-normal">({activeProjectModal.clientTestimonial.roleLocation})</span>
                  </div>
                </div>
              )}

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row justify-end gap-3">
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="px-5 py-2.5 border border-slate-300 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors"
                >
                  Close Window
                </button>
                <button
                  onClick={() => {
                    const proj = activeProjectModal;
                    setActiveProjectModal(null);
                    onSelectProjectForBooking(proj);
                  }}
                  className="px-6 py-2.5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 font-extrabold rounded-xl shadow-md hover:from-amber-400 hover:to-amber-600 transition-all text-xs flex items-center justify-center gap-2"
                >
                  <span>Book Consultation for this System</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
