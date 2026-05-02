'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { User, Mail, Lock, Phone, Loader2 } from 'lucide-react';
import api from '../../lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/register', form);
      toast.success('Kod emailingizga yuborildi');
      router.push(`/verify-otp?email=${encodeURIComponent(form.email)}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <div className="bg-white border border-gray-border rounded-2xl p-8 w-full max-w-md shadow-card">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold mb-2">Ro'yxatdan o'tish</h1>
          <p className="text-sm text-gray-text">Yangi akkaunt yarating</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-text" size={18} />
              <input type="text" required value={form.firstName}
                onChange={(e) => setForm({...form, firstName: e.target.value})}
                placeholder="Ism"
                className="w-full pl-11 pr-3 py-3 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
            </div>
            <input type="text" value={form.lastName}
              onChange={(e) => setForm({...form, lastName: e.target.value})}
              placeholder="Familiya"
              className="w-full px-3 py-3 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-text" size={18} />
            <input type="email" required value={form.email}
              onChange={(e) => setForm({...form, email: e.target.value})}
              placeholder="Email"
              className="w-full pl-11 pr-4 py-3 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
          </div>

          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-text" size={18} />
            <input type="tel" value={form.phone}
              onChange={(e) => setForm({...form, phone: e.target.value})}
              placeholder="Telefon (ixtiyoriy)"
              className="w-full pl-11 pr-4 py-3 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-text" size={18} />
            <input type="password" required minLength={6} value={form.password}
              onChange={(e) => setForm({...form, password: e.target.value})}
              placeholder="Parol (kamida 6 ta belgi)"
              className="w-full pl-11 pr-4 py-3 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition disabled:opacity-60 flex items-center justify-center gap-2">
            {loading && <Loader2 className="animate-spin" size={18} />}
            Ro'yxatdan o'tish
          </button>
        </form>

        <p className="text-center text-sm text-gray-text mt-6">
          Akkauntingiz bormi? <Link href="/login" className="text-primary font-medium hover:underline">Kirish</Link>
        </p>
      </div>
    </div>
  );
}
