import React, { useState, useEffect } from 'react';
import { ConsultationBooking } from '../types';
import { X, ClipboardList, CheckCircle2, Clock, Phone, MessageSquare, Download, Filter, MapPin } from 'lucide-react';

interface AdminConsultationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminConsultationsModal: React.FC<AdminConsultationsModalProps> = ({ isOpen, onClose }) => {
  const [consultations, setConsultations] = useState<ConsultationBooking[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const fetchConsultations = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/consultations');
      const data = await res.json();
      if (data.data) {
        setConsultations(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchConsultations();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const updateStatus = async (id: string, newStatus: 'Pending' | 'Confirmed' | 'Completed') => {
    try {
      const res = await fetch(`/api/consultations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        setConsultations(prev =>
          prev.map(c => (c.id === id ? { ...c, status: newStatus } : c))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const exportCSV = () => {
    const headers = ['ID', 'Name', 'Phone', 'State', 'Address', 'Property', 'Goal', 'Preferred Date', 'Status'];
    const rows = consultations.map(c => [
      c.id,
      `"${c.fullName}"`,
      `"${c.phone}"`,
      c.state,
      `"${c.siteAddress}"`,
      c.propertyType,
      `"${c.energyGoal}"`,
      c.preferredDate,
      c.status
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `mecktech_consultations_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filtered = consultations.filter(c => filterStatus === 'All' || c.status === filterStatus);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden border border-slate-200 my-8">
        
        {/* Header */}
        <div className="bg-slate-900 p-6 text-white flex justify-between items-center border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-display">Booked Consultations Management</h3>
              <p className="text-xs text-slate-400">View and respond to client energy audit requests in Nigeria</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportCSV}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center gap-4 text-xs font-semibold">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-slate-600">Filter Status:</span>
            {['All', 'Pending', 'Confirmed', 'Completed'].map(st => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  filterStatus === st
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <span className="text-slate-500 font-mono">
            {filtered.length} Record{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          {loading ? (
            <div className="text-center py-12 text-slate-500 text-sm">Loading booked consultations...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">No consultation bookings matching the selected filter.</div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="bg-slate-50 p-5 rounded-2xl border border-slate-200 hover:border-amber-500/40 transition-all text-xs space-y-3"
              >
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900 bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded text-[11px]">
                      {item.id}
                    </span>
                    <span className="font-extrabold text-slate-900 text-sm">{item.fullName}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full font-extrabold text-[10px] uppercase tracking-wider ${
                      item.status === 'Confirmed'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : item.status === 'Completed'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {item.status}
                    </span>

                    <select
                      value={item.status}
                      onChange={(e) => updateStatus(item.id, e.target.value as any)}
                      className="bg-white border border-slate-300 rounded px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                    >
                      <option value="Pending">Mark Pending</option>
                      <option value="Confirmed">Mark Confirmed</option>
                      <option value="Completed">Mark Completed</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                  <div className="flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{item.siteAddress}, {item.city}, {item.state}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>Audit Date: {item.preferredDate} ({item.preferredTimeSlot})</span>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80 text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                  <div><strong>Property:</strong> {item.propertyType}</div>
                  <div><strong>Goal:</strong> {item.energyGoal}</div>
                  <div><strong>Format:</strong> {item.consultationType}</div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-2 pt-1">
                  <a
                    href={`tel:${item.phone.replace(/\s+/g, '')}`}
                    className="px-3 py-1 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-bold flex items-center gap-1"
                  >
                    <Phone className="w-3 h-3 text-amber-400" />
                    <span>Call {item.phone}</span>
                  </a>

                  <a
                    href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(item.fullName)},%20this%20is%20MeckTech%20Solar%20confirming%20your%20consultation%20appointment.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 font-bold flex items-center gap-1"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>WhatsApp</span>
                  </a>
                </div>

              </div>
            ))
          )}
        </div>

        <div className="p-4 bg-slate-100 border-t border-slate-200 text-center text-xs text-slate-500">
          MeckTech Solar & Inverters • Client Records Database
        </div>

      </div>
    </div>
  );
};
