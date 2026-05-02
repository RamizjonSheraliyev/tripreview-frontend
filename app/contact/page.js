'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { HelpCircle, Mail, Phone, ArrowRight, Loader2 } from 'lucide-react';
import api from '../../lib/api';

export default function ContactPage() {
  const [form, setForm] = useState({
    companyName: '',
    fullName: '',
    email: '',
    phone: '',
    comment: ''
  });
  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState('+1');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, phone: form.phone ? `${countryCode} ${form.phone}` : '' };
      // Ham contact'ga, ham ticket'ga yuboramiz
      const { data } = await api.post('/contact', payload);
      // Ticketga ham — admin Support'da ko'rsin
      api.post('/tickets', {
        type: 'support',
        title: form.companyName || 'Contact form',
        fullName: form.fullName,
        email: form.email,
        phone: payload.phone,
        message: form.comment,
        role: 'Customer'
      }).catch(() => {});
      toast.success(data.message || 'Xabar yuborildi!');
      setForm({ companyName: '', fullName: '', email: '', phone: '', comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white">
      <div className="text-xs text-gray-text px-4 py-3 max-w-7xl mx-auto">Contact us</div>

      {/* Hero */}
      <section className="bg-gray-bg py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">How can we help?</h1>
          <p className="text-sm md:text-base text-gray-text max-w-3xl leading-relaxed mb-8">
            If you have any questions about our platform, need assistance with a claim regarding a company or service, or require clarification on our policies, please feel free to contact us at any time.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Help */}
            <div className="bg-white border border-gray-border rounded-xl p-5 hover:shadow-card transition">
              <div className="w-10 h-10 bg-primary-light text-primary rounded-full flex items-center justify-center mb-4">
                <HelpCircle size={20} />
              </div>
              <h3 className="font-semibold mb-1">Help & Support</h3>
              <p className="text-sm text-gray-text mb-3">FAQ and guides</p>
              <a href="#" className="flex items-center gap-1 text-sm text-primary hover:underline">
                Explore articles <ArrowRight size={14} />
              </a>
            </div>

            {/* Email */}
            <div className="bg-white border border-gray-border rounded-xl p-5 hover:shadow-card transition">
              <div className="w-10 h-10 bg-primary-light text-primary rounded-full flex items-center justify-center mb-4">
                <Mail size={20} />
              </div>
              <h3 className="font-semibold mb-1">Write to Support</h3>
              <p className="text-sm text-gray-text mb-3">We are here to help 24/7</p>
              <a href="mailto:info@tripreview.ae" className="flex items-center gap-1 text-sm text-primary hover:underline">
                info@tripreview.ae <ArrowRight size={14} />
              </a>
            </div>

            {/* Phone */}
            <div className="bg-white border border-gray-border rounded-xl p-5 hover:shadow-card transition">
              <div className="w-10 h-10 bg-primary-light text-primary rounded-full flex items-center justify-center mb-4">
                <Phone size={20} />
              </div>
              <h3 className="font-semibold mb-1">Call us</h3>
              <p className="text-sm text-gray-text mb-3">Speak to our support team</p>
              <a href="tel:+14433880311" className="flex items-center gap-1 text-sm text-primary hover:underline">
                +1 (443) 388-0311 <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-12 md:py-16">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Message our team</h2>
            <p className="text-sm text-gray-text">Applications are usually processed within 2-3 business days.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1.5">Company name</label>
              <input required value={form.companyName} onChange={(e) => setForm({...form, companyName: e.target.value})}
                placeholder="Enter name"
                className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Full Name</label>
              <input required value={form.fullName} onChange={(e) => setForm({...form, fullName: e.target.value})}
                placeholder="Enter name"
                className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
                placeholder="you@domain.com"
                className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Phone number</label>
              <div className="flex gap-2">
                <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)}
                  className="px-3 py-2.5 border border-gray-border rounded-lg bg-white text-sm">
                  <option value="+1">+1</option>
                  <option value="+971">+971</option>
                  <option value="+998">+998</option>
                  <option value="+44">+44</option>
                </select>
                <input type="tel" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})}
                  placeholder="Phone number"
                  className="flex-1 px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Comment</label>
              <textarea required rows={6} value={form.comment} onChange={(e) => setForm({...form, comment: e.target.value})}
                placeholder="Type here..."
                className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm resize-none" />
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition disabled:opacity-60 flex items-center justify-center gap-2">
              {loading && <Loader2 className="animate-spin" size={18} />}
              Send message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
