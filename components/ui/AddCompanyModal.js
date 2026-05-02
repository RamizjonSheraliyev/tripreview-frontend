'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { X, Loader2 } from 'lucide-react';
import api from '../../lib/api';

const businessAreas = ['Car rental', 'Yacht rental', 'Things to do', 'Airport Transfer', 'Stays', 'Other'];

export default function AddCompanyModal({ open, onClose }) {
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [businessArea, setBusinessArea] = useState('Car rental');
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!websiteUrl) return toast.error('Website URL majburiy');

    setLoading(true);
    try {
      const { data } = await api.post('/companies/submit', { websiteUrl, businessArea });
      toast.success(data.message || 'Kompaniya qo\'shildi!');
      setWebsiteUrl('');
      setBusinessArea('Car rental');
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-border">
          <h2 className="font-bold text-lg">Add company</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-bg rounded-lg transition">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-5">
          <h3 className="font-semibold text-base mb-2">Can't find a company?</h3>
          <p className="text-sm text-gray-text mb-5 leading-relaxed">
            It might not be listed on TripReview yet. Add it and be the first to write a review.
          </p>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1.5">Company URL<span className="text-red-500">*</span></label>
            <input
              type="url" required
              value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="Enter website URL"
              className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm"
            />
          </div>

          <div className="mb-5">
            <label className="block text-sm font-medium mb-1.5">Business area <span className="text-red-500">*</span></label>
            <select
              value={businessArea} onChange={(e) => setBusinessArea(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm bg-white"
            >
              {businessAreas.map(a => <option key={a}>{a}</option>)}
            </select>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition disabled:opacity-60 flex items-center justify-center gap-2">
            {loading && <Loader2 className="animate-spin" size={18} />}
            Add company
          </button>
        </form>
      </div>
    </div>
  );
}
