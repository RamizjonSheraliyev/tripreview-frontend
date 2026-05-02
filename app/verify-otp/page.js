'use client';
import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';
import api from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

function VerifyOTPContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const { login } = useAuth();

  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const inputs = useRef([]);

  useEffect(() => {
    if (!email) router.push('/register');
  }, [email]);

  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer]);

  const handleChange = (idx, val) => {
    if (!/^\d*$/.test(val)) return;
    const newCode = [...code];
    newCode[idx] = val.slice(-1);
    setCode(newCode);
    if (val && idx < 5) inputs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !code[idx] && idx > 0) {
      inputs.current[idx - 1]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otp = code.join('');
    if (otp.length !== 6) return toast.error('6 raqamli kodni kiriting');

    setLoading(true);
    try {
      const { data } = await api.post('/auth/verify-otp', { email, otp });
      login(data);
      toast.success('Email tasdiqlandi!');
      router.push('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Kod noto\'g\'ri');
    } finally {
      setLoading(false);
    }
  };

  const resendCode = async () => {
    try {
      await api.post('/auth/resend-otp', { email });
      toast.success('Yangi kod yuborildi');
      setTimer(60);
      setCode(['', '', '', '', '', '']);
    } catch (err) {
      toast.error('Xatolik');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <div className="bg-white border border-gray-border rounded-2xl p-8 w-full max-w-md shadow-card">
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">📧</div>
          <h1 className="text-2xl font-bold mb-2">Emailingizni tasdiqlang</h1>
          <p className="text-sm text-gray-text">
            <span className="font-medium text-dark">{email}</span> manziliga yuborilgan 6 raqamli kodni kiriting
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-2 mb-6">
            {code.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => (inputs.current[idx] = el)}
                type="text" inputMode="numeric" maxLength={1}
                value={digit}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-12 h-14 text-center text-xl font-bold border border-gray-border rounded-lg outline-none focus:border-primary"
              />
            ))}
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition disabled:opacity-60 flex items-center justify-center gap-2">
            {loading && <Loader2 className="animate-spin" size={18} />}
            Tasdiqlash
          </button>
        </form>

        <div className="text-center mt-5 text-sm">
          {timer > 0 ? (
            <span className="text-gray-text">Yangi kodni {timer}s dan keyin olish mumkin</span>
          ) : (
            <button onClick={resendCode} className="text-primary font-medium hover:underline">
              Kodni qayta yuborish
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function VerifyOTPPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Yuklanmoqda...</div>}>
      <VerifyOTPContent />
    </Suspense>
  );
}
