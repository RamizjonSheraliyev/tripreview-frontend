'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  Users, User, Clock, ShieldCheck, Sparkles, CreditCard,
  Upload, X, Loader2, Save, LogOut, Trash2, CheckCircle2
} from 'lucide-react';
import api, { IMG } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

const tabs = [
  { key: 'public', label: 'Public', icon: Users },
  { key: 'general', label: 'General', icon: User },
  { key: 'working_hours', label: 'Working hours', icon: Clock },
  { key: 'account', label: 'Account', icon: ShieldCheck },
  { key: 'subscription', label: 'Subscription', icon: Sparkles },
  { key: 'payment', label: 'Payment method', icon: CreditCard }
];

export default function BusinessSettings({ company, onUpdate }) {
  const [activeTab, setActiveTab] = useState('public');
  if (!company) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-border overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-border">
        <h2 className="font-bold text-lg">Settings</h2>
      </div>

      <div className="flex flex-col md:flex-row min-h-[600px]">
        <aside className="md:w-56 md:border-r border-b md:border-b-0 border-gray-border p-4">
          <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
            {tabs.map(t => {
              const Icon = t.icon;
              const active = activeTab === t.key;
              return (
                <button key={t.key} onClick={() => setActiveTab(t.key)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm whitespace-nowrap transition ${
                    active ? 'bg-primary-light text-primary font-medium' : 'text-gray-700 hover:bg-gray-bg'
                  }`}>
                  <Icon size={16} /> {t.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="flex-1 p-5 md:p-8 overflow-y-auto">
          {activeTab === 'public' && <PublicTab company={company} onUpdate={onUpdate} />}
          {activeTab === 'general' && <GeneralTab company={company} onUpdate={onUpdate} />}
          {activeTab === 'working_hours' && <WorkingHoursTab company={company} onUpdate={onUpdate} />}
          {activeTab === 'account' && <AccountTab />}
          {activeTab === 'subscription' && <SubscriptionTab company={company} onUpdate={onUpdate} />}
          {activeTab === 'payment' && <PaymentTab company={company} onUpdate={onUpdate} />}
        </div>
      </div>

      <Styles />
    </div>
  );
}

function PublicTab({ company, onUpdate }) {
  const router = useRouter();
  const [form, setForm] = useState({
    logo: company.logo || '',
    name: company.name || '',
    website: company.website || '',
    phone: company.phone || '',
    whatsapp: company.whatsapp || '',
    description: company.description || ''
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const uploadLogo = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('type', 'companies');
      const { data } = await api.post('/upload/single?type=companies', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setForm({ ...form, logo: data.url });
    } catch { toast.error('Xatolik'); }
    finally { setUploading(false); }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.put('/business/me', form);
      toast.success('Saqlandi');
      onUpdate?.();
      setTimeout(() => router.push('/'), 600);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    } finally { setLoading(false); }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold">Public information</h2>
        <p className="text-sm text-gray-text">This information will appear in public profile.</p>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-2">Logo</label>
          {form.logo ? (
            <div className="flex items-center gap-3 border border-gray-border rounded-lg p-3 max-w-md">
              <img src={IMG(form.logo)} alt="" className="w-12 h-12 rounded object-cover" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{form.logo.split('/').pop()}</div>
              </div>
              <button onClick={() => setForm({...form, logo: ''})} className="p-1.5 hover:bg-gray-bg rounded text-gray-text">
                <X size={14} />
              </button>
            </div>
          ) : (
            <label className="block border-2 border-dashed border-gray-border rounded-xl p-8 text-center cursor-pointer hover:border-primary transition max-w-md">
              {uploading ? <Loader2 className="animate-spin mx-auto text-primary" size={24} /> : <Upload className="mx-auto text-gray-text" size={24} />}
              <div className="mt-2 text-sm font-medium">Choose a file or drag & drop it here.</div>
              <div className="text-xs text-gray-text">jpeg, png — Up to 1MB</div>
              <input type="file" accept="image/*" onChange={uploadLogo} className="hidden" />
            </label>
          )}
        </div>

        <Field label="Company name">
          <input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="input" />
        </Field>

        <Field label="Company website">
          <div className="flex">
            <span className="bg-gray-bg border border-gray-border rounded-l-lg px-3 py-2.5 text-sm text-gray-text">http://</span>
            <input value={form.website?.replace(/^https?:\/\//, '') || ''}
              onChange={(e) => setForm({...form, website: 'http://' + e.target.value.replace(/^https?:\/\//, '')})}
              placeholder="www.example.com" className="input rounded-l-none border-l-0 flex-1" />
          </div>
        </Field>

        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Contact phone number">
            <PhoneInput value={form.phone} onChange={(v) => setForm({...form, phone: v})} />
          </Field>
          <Field label="Contact WhatsApp">
            <PhoneInput value={form.whatsapp} onChange={(v) => setForm({...form, whatsapp: v})} />
          </Field>
        </div>

        <Field label="Company description">
          <textarea rows={4} maxLength={600} value={form.description}
            onChange={(e) => setForm({...form, description: e.target.value})}
            placeholder="Enter a description..."
            className="input resize-none" />
          <div className="text-xs text-gray-text text-right mt-1">{form.description.length}/600</div>
        </Field>

        <button onClick={handleSave} disabled={loading}
          className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-60">
          {loading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
          Save changes
        </button>
      </div>
    </div>
  );
}

function GeneralTab({ company, onUpdate }) {
  const router = useRouter();
  const [form, setForm] = useState({ name: company.name || '', email: company.email || '', phone: company.phone || '' });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.put('/business/me', form);
      toast.success('Saqlandi');
      onUpdate?.();
      setTimeout(() => router.push('/'), 600);
    } catch (err) { toast.error(err.response?.data?.message || 'Xatolik'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold">General</h2>
        <p className="text-sm text-gray-text">Information is available only to you.</p>
      </div>

      <div className="space-y-4 max-w-xl">
        <Field label="Company name">
          <input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="input" />
        </Field>
        <Field label="Email address">
          <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="input" />
        </Field>
        <Field label="Phone number">
          <PhoneInput value={form.phone} onChange={(v) => setForm({...form, phone: v})} />
        </Field>
        <button onClick={handleSave} disabled={loading}
          className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-60 mt-4">
          {loading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
          Save changes
        </button>
      </div>
    </div>
  );
}

function WorkingHoursTab({ company, onUpdate }) {
  const router = useRouter();
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const [hours, setHours] = useState(() => {
    const init = {};
    days.forEach(day => {
      const wh = company.workingHours?.find(h => h.day === day);
      init[day] = wh || { day, isOpen: false, from: '07:00', to: '19:00' };
    });
    return init;
  });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.put('/business/working-hours', { workingHours: days.map(d => hours[d]) });
      toast.success('Saqlandi');
      onUpdate?.();
      setTimeout(() => router.push('/'), 600);
    } catch (err) { toast.error('Xatolik'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold">Working hours</h2>
        <p className="text-sm text-gray-text">Let visitors know the working hours of your company.</p>
      </div>

      <div className="space-y-3 max-w-2xl">
        {days.map(day => (
          <div key={day} className="border border-gray-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-sm">{day}</span>
              <Toggle on={hours[day].isOpen} onChange={() => setHours({...hours, [day]: {...hours[day], isOpen: !hours[day].isOpen}})} />
            </div>
            {hours[day].isOpen && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-text">From</label>
                  <input type="time" value={hours[day].from}
                    onChange={(e) => setHours({...hours, [day]: {...hours[day], from: e.target.value}})}
                    className="input" />
                </div>
                <div>
                  <label className="text-xs text-gray-text">To</label>
                  <input type="time" value={hours[day].to}
                    onChange={(e) => setHours({...hours, [day]: {...hours[day], to: e.target.value}})}
                    className="input" />
                </div>
              </div>
            )}
          </div>
        ))}
        <button onClick={handleSave} disabled={loading}
          className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-60 mt-4">
          {loading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
          Save changes
        </button>
      </div>
    </div>
  );
}

function AccountTab() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [twoFA, setTwoFA] = useState(user?.twoFactorAuth || false);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (password && password !== confirmPassword) return toast.error('Parollar mos emas');
    setLoading(true);
    try {
      if (password) await api.put('/users/password', { newPassword: password });
      await api.put('/users/general', { twoFactorAuth: twoFA });
      toast.success('Saqlandi');
      setPassword(''); setConfirmPassword('');
      setTimeout(() => router.push('/'), 600);
    } catch { toast.error('Xatolik'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold">Account</h2>
        <p className="text-sm text-gray-text">Manage your account access.</p>
      </div>

      <div className="space-y-4 max-w-xl">
        <Field label="Password">
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••" className="input" />
        </Field>
        <Field label="Confirm password">
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••" className="input" />
        </Field>

        <div className="border-t border-gray-border pt-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-semibold text-sm">Two-factor authentication</div>
              <div className="text-xs text-gray-text mt-0.5">
                You will receive a message with a confirmation code on your phone or email.
              </div>
            </div>
            <Toggle on={twoFA} onChange={() => setTwoFA(!twoFA)} />
          </div>
        </div>

        <div className="border-t border-gray-border pt-4">
          <button onClick={logout}
            className="flex items-center gap-2 text-sm border border-gray-border rounded-lg px-4 py-2 hover:bg-gray-bg transition">
            <LogOut size={14} /> Log-out
          </button>
        </div>

        <button onClick={handleSave} disabled={loading}
          className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-60">
          {loading ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
          Save changes
        </button>
      </div>
    </div>
  );
}

function SubscriptionTab({ company, onUpdate }) {
  const [loading, setLoading] = useState(null);
  const plans = [
    {
      name: 'Free Listing', title: 'Basic', price: 'AED 0', key: 'Free',
      desc: 'Best for: single-service or small businesses',
      includes: ['3 service listing', 'Basic business profile', 'Customer reviews enabled', 'Appears in relevant category pages'],
      limitations: ['Cannot respond to reviews', 'No featured placement', 'No lead notifications', 'Limited profile customization']
    },
    {
      name: 'Visibility & Reputation', title: 'Professional', price: 'AED 900', key: 'Professional',
      desc: 'Best for: growing service providers',
      includes: ['10 service listings', 'Full business profile', 'Verification badge', 'Advanced analytics'],
      addons: ['Extra service listing: upon request', 'Extra location: upon request']
    },
    {
      name: 'Leads & Growth', title: 'Premium', price: 'AED 900', key: 'Premium',
      desc: 'Best for: high-volume & competitive businesses',
      includes: ['Up to 20 service listings', 'Featured placement', 'Priority listing', 'Lead notifications', 'Top Provider badge'],
      addons: ['Extra service listing: upon request', 'Extra location: upon request', 'Exclusive leads: custom pricing']
    }
  ];

  const handleUpgrade = async (planKey) => {
    setLoading(planKey);
    try {
      await api.put('/business/plan', { plan: planKey });
      toast.success(`${planKey} plan tanlandi`);
      onUpdate?.();
    } catch { toast.error('Xatolik'); }
    finally { setLoading(null); }
  };

  return (
    <div>
      <h2 className="text-lg font-bold mb-6">All plans</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {plans.map(p => {
          const isCurrent = company.plan === p.key;
          return (
            <div key={p.key} className={`border rounded-xl p-5 ${isCurrent ? 'border-primary bg-primary-light/20' : 'border-gray-border'}`}>
              <div className="text-xs text-gray-text uppercase font-medium mb-1">{p.name}</div>
              <div className="font-bold text-lg mb-2">{p.title}</div>
              <p className="text-xs text-gray-text mb-3">{p.desc}</p>
              <div className="text-sm font-semibold mb-4">{p.price} <span className="text-xs text-gray-text font-normal">per month</span></div>

              {isCurrent ? (
                <button disabled className="w-full bg-gray-bg text-gray-text py-2 rounded-lg text-sm font-medium mb-4">Current plan</button>
              ) : (
                <button onClick={() => handleUpgrade(p.key)} disabled={loading === p.key}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-lg text-sm font-semibold mb-4 flex items-center justify-center gap-2 disabled:opacity-60">
                  {loading === p.key && <Loader2 className="animate-spin" size={14} />}
                  Upgrade
                </button>
              )}

              <div className="text-xs font-semibold mb-2">Includes:</div>
              <ul className="space-y-1.5 mb-4">
                {p.includes.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs">
                    <CheckCircle2 className="text-primary flex-shrink-0 mt-0.5" size={12} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {p.limitations && (
                <>
                  <div className="text-xs font-semibold mb-2">Limitations:</div>
                  <ul className="space-y-1.5">
                    {p.limitations.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-text">
                        <X className="flex-shrink-0 mt-0.5" size={12} /> <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {p.addons && (
                <>
                  <div className="text-xs font-semibold mb-2">Optional add-ons:</div>
                  <ul className="space-y-1.5">
                    {p.addons.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-text">
                        <CheckCircle2 className="flex-shrink-0 mt-0.5" size={12} /> <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PaymentTab({ company, onUpdate }) {
  const [editing, setEditing] = useState(!company.paymentMethod?.cardLast4);
  const [form, setForm] = useState({ cardNumber: '', expiry: '', cvc: '', cardholderName: '' });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!form.cardNumber || !form.expiry || !form.cvc) return toast.error('Barcha maydonlar majburiy');
    setLoading(true);
    try {
      const last4 = form.cardNumber.replace(/\s/g, '').slice(-4);
      const brand = form.cardNumber.startsWith('4') ? 'Visa' : 'Mastercard';
      await api.put('/business/payment', { cardLast4: last4, cardBrand: brand, cardholderEmail: form.cardholderName });
      toast.success('Karta saqlandi');
      onUpdate?.();
      setEditing(false);
      setForm({ cardNumber: '', expiry: '', cvc: '', cardholderName: '' });
    } catch { toast.error('Xatolik'); }
    finally { setLoading(false); }
  };

  const handleDelete = async () => {
    if (!confirm('Kartani o\'chirasizmi?')) return;
    try {
      await api.put('/business/payment', { cardLast4: null, cardBrand: null, cardholderEmail: null });
      toast.success('O\'chirildi');
      onUpdate?.();
      setEditing(true);
    } catch { toast.error('Xatolik'); }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold">{editing ? 'Edit payment method' : 'Payment method'}</h2>
        <p className="text-sm text-gray-text">{editing ? 'Update your card details.' : 'Your saved cards.'}</p>
      </div>

      {!editing && company.paymentMethod?.cardLast4 ? (
        <div className="max-w-xl">
          <div className="border border-gray-border rounded-xl p-4 flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-7 bg-gradient-to-r from-blue-600 to-blue-800 rounded text-white text-[10px] font-bold flex items-center justify-center">
                {company.paymentMethod.cardBrand?.toUpperCase() || 'VISA'}
              </div>
              <div>
                <div className="text-sm font-medium">{company.paymentMethod.cardBrand} ending in {company.paymentMethod.cardLast4}</div>
                <div className="text-xs text-gray-text">{company.paymentMethod.cardholderEmail}</div>
              </div>
            </div>
            <button onClick={() => setEditing(true)} className="text-sm text-primary hover:underline">Edit</button>
          </div>
        </div>
      ) : (
        <div className="space-y-4 max-w-xl">
          <Field label="Card details">
            <input value={form.cardNumber} onChange={(e) => setForm({...form, cardNumber: e.target.value})}
              placeholder="1234 1234 1234 1234" className="input" maxLength={19} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="MM / YY">
              <input value={form.expiry} onChange={(e) => setForm({...form, expiry: e.target.value})}
                placeholder="MM / YY" className="input" maxLength={7} />
            </Field>
            <Field label="Code CVV/CVC">
              <input value={form.cvc} onChange={(e) => setForm({...form, cvc: e.target.value})}
                placeholder="CVC" className="input" maxLength={4} />
            </Field>
          </div>
          <Field label="Cardholder name">
            <input value={form.cardholderName} onChange={(e) => setForm({...form, cardholderName: e.target.value})}
              placeholder="Full Name" className="input" />
          </Field>

          <div className="flex gap-3 pt-2">
            {company.paymentMethod?.cardLast4 && (
              <button onClick={handleDelete}
                className="flex items-center gap-2 border border-gray-border hover:bg-red-50 text-red-600 px-4 py-2.5 rounded-lg text-sm font-medium transition">
                <Trash2 size={14} /> Delete
              </button>
            )}
            <button onClick={handleSave} disabled={loading}
              className="flex-1 bg-primary hover:bg-primary-dark text-white py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60">
              {loading ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />}
              Update
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button onClick={onChange} type="button"
      className={`relative w-11 h-6 rounded-full transition flex-shrink-0 ${on ? 'bg-primary' : 'bg-gray-300'}`}>
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition ${on ? 'translate-x-5' : ''}`}></span>
    </button>
  );
}

function PhoneInput({ value, onChange }) {
  return (
    <div className="flex">
      <select className="bg-gray-bg border border-gray-border rounded-l-lg px-2 py-2.5 text-sm border-r-0">
        <option>US</option><option>AE</option><option>UZ</option>
      </select>
      <input value={value || ''} onChange={(e) => onChange(e.target.value)}
        placeholder="+1 (555) 000-0000" className="input rounded-l-none flex-1" />
    </div>
  );
}

function Styles() {
  return (
    <style jsx global>{`
      .input {
        width: 100%;
        padding: 0.625rem 0.75rem;
        border: 1px solid #E5E7EB;
        border-radius: 0.5rem;
        font-size: 0.875rem;
        outline: none;
        transition: border-color 0.2s;
      }
      .input:focus { border-color: #1ABC7B; }
    `}</style>
  );
}
