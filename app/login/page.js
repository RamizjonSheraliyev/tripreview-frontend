'use client';
import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { Mail, Lock, Loader2 } from 'lucide-react';
import api from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

function LoginInner() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get('redirect') || '/';
  const { login } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      toast.success('Xush kelibsiz!');
      router.push(redirect);
    } catch (err) {
      if (err.response?.data?.needVerification) {
        toast('Email tasdiqlanmagan. Kod yuborildi.');
        router.push(`/verify-otp?email=${encodeURIComponent(form.email)}&redirect=${encodeURIComponent(redirect)}`);
      } else {
        toast.error(err.response?.data?.message || 'Xatolik');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl border border-gray-200 overflow-hidden">

        {/* HEADER */}
        <div className="flex items-center justify-between px-5 py-3 border-b">
          <h2 className="text-sm font-medium text-gray-700">Login or Sign up</h2>
          <button className="text-gray-400 text-xl">×</button>
        </div>

        <div className="p-6">

          {/* LOGO */}
          <div className="mb-4">
            <img src="/logo.png" alt="logo" className="h-6" />
          </div>

          {/* TITLE */}
          <h1 className="text-lg font-semibold mb-4">
            Welcome to TripReview
          </h1>

          {/* EMAIL */}
          <label className="text-xs text-gray-500">Email</label>
          <div className="relative mt-1 mb-3">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Type here..."
              className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-md text-sm outline-none focus:ring-1 focus:ring-green-500"
            />
          </div>

          {/* PASSWORD (qo‘shildi) */}
          <label className="text-xs text-gray-500">Password</label>
          <div className="relative mt-1 mb-3">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter password..."
              className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-md text-sm outline-none focus:ring-1 focus:ring-green-500"
            />
          </div>

          {/* TEXT */}
          <p className="text-xs text-gray-400 mb-4 leading-5">
            We will send you an email confirmation number. By continuing, you agree to
            <span className="text-green-600"> Terms of Use</span> and
            <span className="text-green-600"> Privacy Policy</span>.
          </p>

          {/* CTA */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-md text-sm font-medium flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="animate-spin" size={16} />}
            Continue
          </button>

          {/* DIVIDER */}
          <div className="flex items-center gap-2 my-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* EMAIL BUTTON */}
          <button className="w-full border border-gray-300 py-2.5 rounded-md text-sm flex items-center justify-center gap-2 hover:bg-gray-50">
            <Mail size={16} />
            Continue with Email
          </button>

          {/* BUSINESS */}
          <div className="mt-5">
            <p className="text-sm font-medium">Are you a business?</p>
            <p className="text-xs text-gray-400 mb-3">
              Set up your business account on TripReview for free
            </p>

            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-green-500 text-white rounded-md text-sm">
                Login
              </button>
              <Link href="/register">
                <button className="px-4 py-1.5 border border-gray-300 rounded-md text-sm">
                  Sign up
                </button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Yuklanmoqda...</div>}>
      <LoginInner />
    </Suspense>
  );
}