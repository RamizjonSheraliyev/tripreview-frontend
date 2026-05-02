'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { Suspense } from 'react';
import {
  User, Users, ShieldCheck, Upload, Loader2, LogOut, X, Save
} from 'lucide-react';
import api, { IMG } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

function SettingsInner() {
  const router = useRouter();
  const params = useSearchParams();
  const { user, login, logout, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState(params.get('tab') || 'public');

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading]);

  if (authLoading || !user) return null;

  const tabs = [
    { key: 'public', label: 'Public', icon: Users },
    { key: 'general', label: 'General', icon: User },
    { key: 'account', label: 'Account', icon: ShieldCheck }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 md:py-8">
      <div className="bg-white border border-gray-border rounded-2xl overflow-hidden relative">
        <div className="absolute top-4 right-4 z-10">
          <button onClick={() => router.push('/profile')} className="p-2 hover:bg-gray-bg rounded-lg transition">
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col md:flex-row min-h-[600px]">
          {/* Sidebar */}
          <aside className="md:w-60 md:border-r border-b md:border-b-0 border-gray-border p-4 md:p-5">
            <h2 className="text-sm font-semibold mb-4 text-gray-text uppercase tracking-wide">Settings</h2>
            <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
              {tabs.map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => setActiveTab(t.key)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm whitespace-nowrap transition ${
                      active ? 'bg-primary-light text-primary font-medium' : 'text-gray-700 hover:bg-gray-bg'
                    }`}
                  >
                    <Icon size={16} /> {t.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Content */}
          <div className="flex-1 p-5 md:p-8">
            {activeTab === 'public' && <PublicTab user={user} login={login} />}
            {activeTab === 'general' && <GeneralTab user={user} login={login} />}
            {activeTab === 'account' && <AccountTab user={user} logout={logout} />}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ PUBLIC ============
function PublicTab({ user, login }) {
  const [firstName, setFirstName] = useState(user.firstName || '');
  const [avatar, setAvatar] = useState(user.avatar || '');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1024 * 1024) return toast.error('Fayl 1MB dan kichik bo\'lishi kerak');

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('type', 'avatars');
      const { data } = await api.post('/upload/single?type=avatars', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setAvatar(data.url);
    } catch (err) {
      toast.error('Yuklashda xatolik');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const { data } = await api.put('/users/public', { firstName, avatar });
      login({ ...user, ...data, token: undefined });
      toast.success('Saqlandi');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold">Public information</h2>
        <p className="text-sm text-gray-text">This information will be visible for public.</p>
      </div>

      {/* Image upload */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Image</label>
        {avatar ? (
          <div className="relative inline-block">
            <img src={IMG(avatar)} alt="" className="w-32 h-32 rounded-xl object-cover border border-gray-border" />
            <button onClick={() => setAvatar('')}
              className="absolute -top-2 -right-2 bg-red-500 text-white w-7 h-7 rounded-full flex items-center justify-center">
              <X size={14} />
            </button>
          </div>
        ) : (
          <label className="block border-2 border-dashed border-gray-border rounded-xl p-8 text-center cursor-pointer hover:border-primary transition">
            {uploading ? <Loader2 className="animate-spin mx-auto text-primary" size={28} /> : <Upload className="mx-auto text-gray-text" size={28} />}
            <div className="mt-2 text-sm font-medium">Choose a file or drag & drop it here.</div>
            <div className="text-xs text-gray-text">pdf, jpeg — Up to 1MB</div>
            <div className="inline-block mt-3 border border-gray-border rounded-lg px-4 py-1.5 text-sm">Browse files</div>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>
        )}
      </div>

      {/* Full name */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-1.5">Full name</label>
        <input value={firstName} onChange={(e) => setFirstName(e.target.value)}
          placeholder="Name Name"
          className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
      </div>

      <button onClick={handleSave} disabled={loading}
        className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-60">
        {loading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
        Save changes
      </button>
    </div>
  );
}

// ============ GENERAL ============
function GeneralTab({ user, login }) {
  const [form, setForm] = useState({
    firstName: user.firstName || '',
    email: user.email || '',
    phone: user.phone || ''
  });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      const { data } = await api.put('/users/general', form);
      login({ ...user, ...data, token: undefined });
      toast.success('Saqlandi');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold">General</h2>
        <p className="text-sm text-gray-text">Information is available only to you.</p>
      </div>

      <div className="space-y-4 mb-6 max-w-xl">
        <div>
          <label className="block text-sm font-medium mb-1.5">Full name</label>
          <input value={form.firstName} onChange={(e) => setForm({...form, firstName: e.target.value})}
            className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Email address</label>
          <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
            className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Phone number</label>
          <div className="flex gap-2">
            <select className="px-3 py-2.5 border border-gray-border rounded-lg bg-white text-sm">
              <option>AE</option><option>US</option><option>UZ</option>
            </select>
            <input type="tel" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})}
              placeholder="+1 (555) 000-0000"
              className="flex-1 px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
          </div>
        </div>
      </div>

      <button onClick={handleSave} disabled={loading}
        className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-60">
        {loading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
        Save changes
      </button>
    </div>
  );
}

// ============ ACCOUNT ============
function AccountTab({ user, logout }) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [twoFA, setTwoFA] = useState(user.twoFactorAuth || false);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (password && password !== confirmPassword) {
      return toast.error('Parollar mos emas');
    }
    setLoading(true);
    try {
      if (password) {
        await api.put('/users/password', { newPassword: password });
      }
      await api.put('/users/general', { twoFactorAuth: twoFA });
      toast.success('Saqlandi');
      setPassword(''); setConfirmPassword('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    } finally {
      setLoading(false);
    }
  };

  const handleDeactivate = async () => {
    if (!confirm('Akkauntingizni o\'chirishga ishonchingiz komilmi? Bu amalni qaytarib bo\'lmaydi.')) return;
    try {
      await api.delete('/users/deactivate');
      toast.success('Akkaunt o\'chirildi');
      logout();
    } catch (err) {
      toast.error('Xatolik');
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold">Account</h2>
        <p className="text-sm text-gray-text">Manage your account access.</p>
      </div>

      <div className="space-y-4 mb-6 max-w-xl">
        <div>
          <label className="block text-sm font-medium mb-1.5">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Confirm password</label>
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
        </div>
      </div>

      {/* 2FA */}
      <div className="border-t border-gray-border pt-5 mb-5 max-w-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="font-semibold text-sm">Two-factor authentication</div>
            <div className="text-xs text-gray-text mt-0.5">
              You will receive a message with a confirmation code on your phone or email.
            </div>
          </div>
          <button onClick={() => setTwoFA(!twoFA)}
            className={`relative w-11 h-6 rounded-full transition ${twoFA ? 'bg-primary' : 'bg-gray-300'}`}>
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition ${twoFA ? 'translate-x-5' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Deactivate */}
      <div className="border-t border-gray-border pt-5 mb-5 max-w-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="font-semibold text-sm">Deactivate account</div>
            <div className="text-xs text-gray-text mt-0.5">You can restore your account at any time.</div>
          </div>
          <button onClick={handleDeactivate}
            className="bg-red-500 hover:bg-red-600 text-white text-xs font-medium px-3 py-1.5 rounded transition">
            Deactivate
          </button>
        </div>
      </div>

      {/* Log out */}
      <div className="border-t border-gray-border pt-5 mb-6">
        <button onClick={logout}
          className="flex items-center gap-2 text-sm text-gray-700 hover:text-dark border border-gray-border rounded-lg px-4 py-2 hover:bg-gray-bg transition">
          <LogOut size={16} /> Log-out
        </button>
      </div>

      <button onClick={handleSave} disabled={loading}
        className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-60">
        {loading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
        Save changes
      </button>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Yuklanmoqda...</div>}>
      <SettingsInner />
    </Suspense>
  );
}
