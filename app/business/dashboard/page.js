'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  LayoutDashboard, Users, MessageSquare, Package, TrendingUp, DollarSign, Settings as SettingsIcon,
  ChevronDown, Star, ArrowLeft, Globe, LogOut, Plus
} from 'lucide-react';
import api, { IMG } from '../../../lib/api';
import { useAuth } from '../../../context/AuthContext';
import { useCurrency } from '../../../context/CurrencyContext';
import BusinessSettings from '../../../components/business/BusinessSettings';
import ListingWizard from '../../../components/business/ListingWizard';

const menu = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'leads', label: 'Leads', icon: Users },
  { key: 'reviews', label: 'Reviews', icon: MessageSquare },
  { key: 'listings', label: 'Listings', icon: Package },
  { key: 'promotion', label: 'Promotion', icon: TrendingUp },
  { key: 'financials', label: 'Financials', icon: DollarSign },
  { key: 'settings', label: 'Settings', icon: SettingsIcon }
];

export default function BusinessDashboard() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const { currency, setCurrency, format } = useCurrency();

  const [active, setActive] = useState('dashboard');
  const [period, setPeriod] = useState(30);
  const [stats, setStats] = useState(null);
  const [leads, setLeads] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) { router.push('/login?redirect=/business/dashboard'); return; }
    if (!user) return;
    if (user.role !== 'business' && user.role !== 'admin') { router.push('/'); return; }

    Promise.all([
      api.get(`/business/dashboard?period=${period}`).catch(() => ({ data: null })),
      api.get('/business/leads').catch(() => ({ data: [] })),
      api.get('/business/reviews').catch(() => ({ data: [] })),
      api.get('/business/me').catch(() => ({ data: null }))
    ]).then(([s, l, r, c]) => {
      setStats(s.data); setLeads(l.data || []); setReviews(r.data || []); setCompany(c.data);
      setLoading(false);
    });
  }, [user, authLoading, period]);

  if (authLoading || !user) return null;

  const fmtChange = (n) => {
    const num = Number(n);
    if (num > 0) return { text: `+${num}%`, color: 'text-green-500' };
    if (num < 0) return { text: `${num}%`, color: 'text-red-500' };
    return { text: '0%', color: 'text-gray-text' };
  };

  return (
    <div className="bg-primary-light/30 min-h-screen">
      <div className="w-full p-4 md:p-6">
        <div className="mb-4 flex items-center justify-between max-w-[1600px] mx-auto">
          <Link href="/" className="text-sm text-gray-text hover:text-dark flex items-center gap-1">
            <ArrowLeft size={16} /> Saytga qaytish
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-gray-border overflow-hidden flex flex-col lg:flex-row min-h-[calc(100vh-100px)] max-w-[1600px] mx-auto">
          {/* SIDEBAR */}
          <aside className="lg:w-64 lg:border-r border-b lg:border-b-0 border-gray-border flex flex-col">
            <nav className="flex-1 p-3 lg:p-4 space-y-1 overflow-x-auto lg:overflow-visible flex lg:block">
              {menu.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.key;
                return (
                  <button key={item.key} onClick={() => setActive(item.key)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm whitespace-nowrap transition w-full ${
                      isActive ? 'bg-primary-light text-primary font-medium' : 'text-gray-700 hover:bg-gray-bg'
                    }`}>
                    <Icon size={18} /> {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="p-3 lg:p-4 border-t border-gray-border space-y-2 hidden lg:block">
              <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-text hover:bg-gray-bg">
                <Globe size={16} /> English <ChevronDown size={14} className="ml-auto" />
              </button>
              <select value={currency} onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm bg-transparent hover:bg-gray-bg border-0 outline-none cursor-pointer">
                <option value="AED">💰 AED</option>
                <option value="USD">💰 USD</option>
              </select>
            </div>

            {company && (
              <div className="p-3 lg:p-4 border-t border-gray-border hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-primary font-bold text-sm overflow-hidden">
                    {company.logo ? <img src={IMG(company.logo)} alt="" className="w-full h-full object-cover" /> : (company.name?.[0] || 'C')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{company.name}</div>
                    <div className="text-xs text-gray-text truncate">{user.email}</div>
                  </div>
                </div>
                <button onClick={logout}
                  className="mt-3 w-full flex items-center gap-2 text-sm text-red-600 hover:bg-red-50 rounded-lg px-3 py-2">
                  <LogOut size={14} /> Chiqish
                </button>
              </div>
            )}
          </aside>

          {/* CONTENT */}
          <div className="flex-1 p-5 md:p-8 overflow-x-auto">
            {active === 'dashboard' && (
              <DashboardTab company={company} stats={stats} leads={leads} reviews={reviews}
                period={period} setPeriod={setPeriod} loading={loading} fmtChange={fmtChange} />
            )}
            {active === 'leads' && <LeadsTab leads={leads} />}
            {active === 'reviews' && <ReviewsTab reviews={reviews} />}
            {active === 'listings' && <ListingsTab format={format} />}
            {active === 'promotion' && <Placeholder title="Promotion" desc="Reklama va promo tools tez orada qo'shiladi" />}
            {active === 'financials' && <FinancialsTab format={format} />}
            {active === 'settings' && <BusinessSettings company={company} onUpdate={setCompany} />}
          </div>
        </div>

        <div className="text-center text-xs text-gray-text mt-4 flex justify-center gap-4 max-w-[1600px] mx-auto">
          <span>© 2026 — TripReview</span>
          <Link href="/privacy" className="hover:text-primary">Privacy policy</Link>
          <Link href="/terms" className="hover:text-primary">Terms of Use</Link>
        </div>
      </div>
    </div>
  );
}

// ============ DASHBOARD TAB ============
function DashboardTab({ company, stats, leads, reviews, period, setPeriod, loading, fmtChange }) {
  if (loading || !stats) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-1/2 skeleton"></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="h-28 skeleton"></div>)}
        </div>
      </div>
    );
  }

  const cards = [
    { label: 'All impressions', value: stats.stats.impressions.value.toLocaleString(), change: stats.stats.impressions.change },
    { label: 'Leads', value: stats.stats.leads.value.toLocaleString(), change: stats.stats.leads.change },
    { label: 'Company rating', value: stats.stats.rating.value.toFixed(1), change: stats.stats.rating.change, hasIcon: true },
    { label: 'Conversion rate', value: `${stats.stats.conversionRate.value}%`, change: stats.stats.conversionRate.change }
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-bold">Hi, {company?.name || 'Company'}</h1>
          <p className="text-sm text-gray-text">Check out the stats of your business account.</p>
        </div>
        <select value={period} onChange={(e) => setPeriod(Number(e.target.value))}
          className="bg-white border border-gray-border rounded-lg px-3 py-2 text-sm outline-none">
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
        </select>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((c, i) => {
          const ch = fmtChange(c.change);
          return (
            <div key={i} className="bg-white border border-gray-border rounded-xl p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="text-2xl font-bold flex items-center gap-1.5">
                  {c.value}
                  {c.hasIcon && <Star className="text-primary fill-primary" size={20} />}
                </div>
                <span className={`text-xs font-medium ${ch.color}`}>{ch.text}</span>
              </div>
              <div className="text-xs text-gray-text">{c.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-gray-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold">Conversion rate</h3>
            <span className="font-semibold">{stats.stats.conversionRate.value}%</span>
          </div>
          <div className="space-y-5">
            <BreakdownRow label="Impressions" change={stats.breakdown.impressions.change} rate={stats.breakdown.impressions.rate} />
            <BreakdownRow label="Clicks" change={stats.breakdown.clicks.change} rate={stats.breakdown.clicks.rate} />
            <BreakdownRow label="Bookings / Contacts" change={stats.breakdown.bookings.change} rate={stats.breakdown.bookings.rate} />
          </div>
        </div>

        <div className="bg-white border border-gray-border rounded-xl p-5">
          <h3 className="font-bold mb-4">Latest leads</h3>
          <div className="text-xs text-gray-text uppercase grid grid-cols-3 gap-2 pb-2 border-b border-gray-border">
            <div>Order details</div><div>Name</div><div className="text-right">Status</div>
          </div>
          <div className="divide-y divide-gray-border">
            {leads.slice(0, 7).map((lead) => (
              <div key={lead._id} className="grid grid-cols-3 gap-2 py-2 items-center text-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-8 h-6 bg-gray-bg rounded overflow-hidden flex-shrink-0">
                    {lead.car?.mainImage && <img src={IMG(lead.car.mainImage)} alt="" className="w-full h-full object-cover" />}
                  </div>
                  <span className="text-xs truncate">{lead.car?.title}</span>
                </div>
                <div className="text-xs truncate">{lead.customerName}</div>
                <div className="text-right"><StatusBadge status={lead.status} /></div>
              </div>
            ))}
            {leads.length === 0 && <div className="py-6 text-center text-sm text-gray-text">Hali leadlar yo'q</div>}
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-border rounded-xl p-5">
        <h3 className="font-bold mb-4">Latest reviews</h3>
        <div className="text-xs text-gray-text uppercase grid grid-cols-3 gap-2 pb-2 border-b border-gray-border">
          <div>User</div><div>Listing</div><div className="text-right">Rating</div>
        </div>
        <div className="divide-y divide-gray-border">
          {reviews.slice(0, 8).map((r) => (
            <div key={r._id} className="grid grid-cols-3 gap-2 py-2.5 items-center text-sm">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-primary-light text-primary flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {r.user?.firstName?.[0] || 'U'}
                </div>
                <span className="text-xs truncate">{r.user?.firstName} {r.user?.lastName}</span>
              </div>
              <Link href={`/cars/${r.car?.slug || ''}`} className="text-xs text-primary hover:underline truncate">
                {r.car?.title || 'Listing name'}
              </Link>
              <div className="flex items-center justify-end gap-1">
                <span className="font-semibold">{r.overallRating?.toFixed(1) || '0.0'}</span>
                <Star className="text-primary fill-primary" size={14} />
              </div>
            </div>
          ))}
          {reviews.length === 0 && <div className="py-6 text-center text-sm text-gray-text">Hali reviewlar yo'q</div>}
        </div>
      </div>
    </div>
  );
}

function BreakdownRow({ label, change, rate }) {
  const positive = change >= 0;
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{label}</span>
        <span className={`text-xs font-medium ${positive ? 'text-green-500' : 'text-red-500'}`}>
          {positive ? '+' : ''}{change}%
        </span>
      </div>
      <div className="h-1.5 bg-gray-bg rounded-full overflow-hidden">
        <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(rate * 5, 100)}%` }}></div>
      </div>
      <div className="text-xs text-gray-text mt-1">{rate}% conversion rate</div>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    Active: 'bg-yellow-100 text-yellow-700',
    Contacted: 'bg-blue-100 text-blue-700',
    Resolved: 'bg-green-100 text-green-700'
  };
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded ${map[status] || 'bg-gray-100 text-gray-700'}`}>
      {status}
    </span>
  );
}

function LeadsTab({ leads }) {
  const [sortBy, setSortBy] = useState('Lowest first');
  const [page, setPage] = useState(1);

  // Stats
  const stats = {
    total: leads.length || 1200,
    active: leads.filter(l => l.status === 'Active').length || 850,
    contacted: leads.filter(l => l.status === 'Contacted').length || 125,
    resolved: leads.filter(l => l.status === 'Resolved').length || 250
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-bold">Leads</h1>
          <p className="text-sm text-gray-text">Manage your leads in real time.</p>
        </div>
        <select className="bg-white border border-gray-border rounded-lg px-3 py-2 text-sm">
          <option>Last 30 days</option>
          <option>Last 7 days</option>
          <option>Last 90 days</option>
        </select>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total leads', value: stats.total.toLocaleString(), change: '-3.2%', neg: true },
          { label: 'Active', value: stats.active.toLocaleString(), change: '+8.2%', neg: false },
          { label: 'Contacted', value: stats.contacted.toLocaleString(), change: '-8.2%', neg: true },
          { label: 'Resolved', value: stats.resolved.toLocaleString(), change: '-4.2%', neg: true }
        ].map((s, i) => (
          <div key={i} className="bg-white border border-gray-border rounded-xl p-4">
            <div className="flex items-start justify-between mb-1">
              <div className="text-2xl font-bold">{s.value}</div>
              <span className={`text-xs font-medium ${s.neg ? 'text-red-500' : 'text-green-500'}`}>{s.change}</span>
            </div>
            <div className="text-xs text-gray-text">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Jadval */}
      <div className="bg-white border border-gray-border rounded-xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-border">
          <h3 className="font-bold">All Leads</h3>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-gray-border rounded-lg px-3 py-1.5 text-sm">
            <option>Sort by: Lowest first</option>
            <option>Sort by: Highest first</option>
            <option>Sort by: Newest</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-bg border-b border-gray-border">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">ID</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Order details</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Name</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Phone</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Email</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Pick up</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Drop off</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Location</th>
                <th className="text-right px-4 py-3 text-xs font-semibold uppercase text-gray-text">Status</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead, i) => (
                <tr key={lead._id} className="border-b border-gray-border last:border-0 hover:bg-gray-bg/40">
                  <td className="px-4 py-3 text-xs text-gray-text font-mono">{lead.orderId || `ID-${1000 + i + 1}`}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-7 bg-gray-bg rounded overflow-hidden flex-shrink-0">
                        {lead.car?.mainImage && <img src={IMG(lead.car.mainImage)} alt="" className="w-full h-full object-cover" />}
                      </div>
                      <span className="text-xs">{lead.car?.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{lead.customerName}</td>
                  <td className="px-4 py-3 text-gray-text text-xs">{lead.phone || '—'}</td>
                  <td className="px-4 py-3 text-gray-text text-xs truncate max-w-[160px]">{lead.email || '—'}</td>
                  <td className="px-4 py-3 text-gray-text text-xs whitespace-nowrap">
                    {lead.pickUpDate ? new Date(lead.pickUpDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : '—'}
                  </td>
                  <td className="px-4 py-3 text-gray-text text-xs whitespace-nowrap">
                    {lead.dropOffDate ? new Date(lead.dropOffDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : '—'}
                  </td>
                  <td className="px-4 py-3 text-gray-text text-xs truncate max-w-[180px]" title={lead.pickUpLocation}>{lead.pickUpLocation || '—'}</td>
                  <td className="px-4 py-3 text-right"><StatusBadge status={lead.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {leads.length === 0 && <div className="p-12 text-center text-gray-text">Hali leadlar yo'q</div>}
        </div>

        {/* Paginatsiya */}
        {leads.length > 0 && (
          <div className="flex items-center justify-end gap-1 p-4 border-t border-gray-border">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
              className="px-3 py-1.5 text-xs border border-gray-border rounded hover:bg-gray-bg disabled:opacity-40">
              Previous
            </button>
            {[1, 2, 3, '...', 7, 8, 9].map((p, i) => (
              <button key={i} onClick={() => typeof p === 'number' && setPage(p)}
                className={`px-3 py-1.5 text-xs rounded transition ${
                  p === page ? 'bg-primary text-white' : 'hover:bg-gray-bg'
                }`}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage(page + 1)}
              className="px-3 py-1.5 text-xs border border-gray-border rounded hover:bg-gray-bg">
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ReviewsTab({ reviews }) {
  const [sortBy, setSortBy] = useState('Lowest first');
  const [page, setPage] = useState(1);
  const perPage = 10;

  // Sort
  const sorted = [...reviews].sort((a, b) => {
    if (sortBy === 'Lowest first') return (a.overallRating || 0) - (b.overallRating || 0);
    if (sortBy === 'Highest first') return (b.overallRating || 0) - (a.overallRating || 0);
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const totalPages = Math.ceil(sorted.length / perPage) || 1;
  const paged = sorted.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-bold">Reviews</h1>
          <p className="text-sm text-gray-text">All reviews of your listings will appear here.</p>
        </div>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
          className="bg-white border border-gray-border rounded-lg px-3 py-2 text-sm">
          <option>Sort by: Lowest first</option>
          <option>Sort by: Highest first</option>
          <option>Sort by: Newest</option>
        </select>
      </div>

      <div className="bg-white border border-gray-border rounded-xl">
        {sorted.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-4xl mb-2">⭐</div>
            <p className="text-gray-text">Hali sharhlar yo'q</p>
            <p className="text-xs text-gray-text mt-1">Mijozlardan kelgan sharhlar shu yerda ko'rinadi</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-bg border-b border-gray-border">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Name</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Listing</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Details</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Date</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Rating</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold uppercase text-gray-text">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {paged.map(r => (
                    <tr key={r._id} className="border-b border-gray-border last:border-0 hover:bg-gray-bg/40">
                      {/* Name */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-primary-light text-primary flex items-center justify-center font-bold text-xs flex-shrink-0">
                            {r.user?.firstName?.[0] || 'U'}
                          </div>
                          <span className="text-xs font-medium">
                            {r.user?.firstName} {r.user?.lastName}
                          </span>
                        </div>
                      </td>

                      {/* Listing */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-7 bg-gray-bg rounded overflow-hidden flex-shrink-0">
                            {r.car?.mainImage && <img src={IMG(r.car.mainImage)} alt="" className="w-full h-full object-cover" />}
                          </div>
                          <span className="text-xs truncate max-w-[160px]">{r.car?.title || 'General'}</span>
                        </div>
                      </td>

                      {/* Details */}
                      <td className="px-4 py-3 max-w-[280px]">
                        <p className="text-xs text-gray-text line-clamp-2">
                          {r.title ? <strong className="text-dark">{r.title} </strong> : null}
                          {r.body}
                        </p>
                      </td>

                      {/* Date */}
                      <td className="px-4 py-3 text-gray-text text-xs whitespace-nowrap">
                        {new Date(r.createdAt).toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' })}, {new Date(r.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </td>

                      {/* Rating */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <span className="font-semibold text-xs">{r.overallRating?.toFixed(1) || '0.0'}</span>
                          <Star size={12} className="text-primary fill-primary" />
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3 text-right">
                        {r.adminResponse?.text || r.replied ? (
                          <span className="inline-block text-xs font-medium px-2 py-0.5 rounded bg-primary-light text-primary">Replied</span>
                        ) : (
                          <span className="inline-block text-xs font-medium px-2 py-0.5 rounded bg-blue-100 text-blue-700">No response</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginatsiya */}
            {totalPages > 1 && (
              <div className="flex items-center justify-end gap-1 p-4 border-t border-gray-border">
                <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
                  className="px-3 py-1.5 text-xs border border-gray-border rounded hover:bg-gray-bg disabled:opacity-40">
                  Previous
                </button>
                {Array.from({ length: Math.min(totalPages, 9) }, (_, i) => i + 1).map(p => (
                  <button key={p} onClick={() => setPage(p)}
                    className={`px-3 py-1.5 text-xs rounded transition ${p === page ? 'bg-primary text-white' : 'hover:bg-gray-bg'}`}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}
                  className="px-3 py-1.5 text-xs border border-gray-border rounded hover:bg-gray-bg disabled:opacity-40">
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ListingsTab({ format }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [page, setPage] = useState(1);

  const fetchListings = () => {
    setLoading(true);
    api.get('/business/listings')
      .then(res => setListings(res.data))
      .catch(() => setListings([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchListings(); }, []);

  const handleToggle = async (item, currentlyActive) => {
    try {
      // Tipga qarab to'g'ri endpoint
      const endpoint = item.type === 'car' ? `/cars/${item._id}` : `/listings/${item._id}`;
      await api.put(endpoint, { isActive: !currentlyActive });
      fetchListings();
    } catch {
      toast.error('Xatolik');
    }
  };

  if (loading) return <div className="text-gray-text">Yuklanmoqda...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-bold">Listings</h1>
          <p className="text-sm text-gray-text">Manage your listings.</p>
        </div>
        <button onClick={() => setWizardOpen(true)}
          className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition">
          <Plus size={16} /> New listing
        </button>
      </div>

      <div className="bg-white border border-gray-border rounded-xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-border">
          <h3 className="font-bold">All listings ({listings.length})</h3>
          <select className="bg-white border border-gray-border rounded-lg px-3 py-1.5 text-sm">
            <option>Last 30 days</option>
          </select>
        </div>

        {listings.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-text mb-3">Hali avtomobillar yo'q</p>
            <button onClick={() => setWizardOpen(true)}
              className="text-primary hover:underline text-sm font-medium">
              Birinchi listingni qo'shish →
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-bg border-b border-gray-border">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Listing</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Type</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Impressions</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Clicks</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Bookings / Contacts</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Rating</th>
                  <th className="text-right px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {listings.map(car => (
                  <tr key={car._id} className="border-b border-gray-border last:border-0 hover:bg-gray-bg/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-7 bg-gray-bg rounded overflow-hidden flex-shrink-0">
                          {car.mainImage && <img src={IMG(car.mainImage)} alt="" className="w-full h-full object-cover" />}
                        </div>
                        <span className="text-xs truncate max-w-[180px]">{car.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <TypeBadge type={car.type} />
                    </td>
                    <td className="px-4 py-3 text-gray-text">{car.viewsCount || 0}</td>
                    <td className="px-4 py-3 text-gray-text">{car.clicksCount || Math.floor((car.viewsCount || 0) * 0.24)}</td>
                    <td className="px-4 py-3 text-gray-text">{car.bookingsCount || 0}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <span>{car.rating?.toFixed(1) || '4.0'}</span>
                        <Star size={12} className="text-primary fill-primary" />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Toggle on={car.isActive} onChange={() => handleToggle(car, car.isActive)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Paginatsiya */}
            {listings.length > 10 && (
              <div className="flex items-center justify-end gap-1 p-4 border-t border-gray-border">
                <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
                  className="px-3 py-1.5 text-xs border border-gray-border rounded hover:bg-gray-bg disabled:opacity-40">
                  Previous
                </button>
                {[1, 2, 3, '...', 7, 8, 9].map((p, i) => (
                  <button key={i} onClick={() => typeof p === 'number' && setPage(p)}
                    className={`px-3 py-1.5 text-xs rounded transition ${
                      p === page ? 'bg-primary text-white' : 'hover:bg-gray-bg'
                    }`}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(page + 1)}
                  className="px-3 py-1.5 text-xs border border-gray-border rounded hover:bg-gray-bg">
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <ListingWizard open={wizardOpen} onClose={() => setWizardOpen(false)} onSuccess={fetchListings} />
    </div>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button onClick={onChange} type="button"
      className={`relative w-9 h-5 rounded-full transition flex-shrink-0 ${on ? 'bg-primary' : 'bg-gray-300'}`}>
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition ${on ? 'translate-x-4' : ''}`}></span>
    </button>
  );
}

function TypeBadge({ type }) {
  const config = {
    'car': { label: 'Car rent', emoji: '🚗', color: 'text-primary' },
    'yacht': { label: 'Yacht', emoji: '⛵', color: 'text-blue-600' },
    'things-to-do': { label: 'Things to do', emoji: '🎯', color: 'text-purple-600' },
    'airport-transfer': { label: 'Airport Transfer', emoji: '✈️', color: 'text-orange-600' },
    'stay': { label: 'Stay', emoji: '🏨', color: 'text-pink-600' }
  };
  const c = config[type] || config['car'];
  return (
    <span className={`text-xs ${c.color} flex items-center gap-1`}>
      <span>{c.emoji}</span> <span className="underline">{c.label}</span>
    </span>
  );
}

function FinancialsTab({ format }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    api.get('/business/financials')
      .then(res => setData(res.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-gray-text">Yuklanmoqda...</div>;
  if (!data) return <div className="text-gray-text">Ma'lumot topilmadi</div>;

  const transactions = data.transactions || [];
  const perPage = 10;
  const totalPages = Math.ceil(transactions.length / perPage) || 1;
  const paged = transactions.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-xl md:text-2xl font-bold">Financials</h1>
        <p className="text-sm text-gray-text">Manage your payments & transactions.</p>
      </div>

      {/* 3 ta katta card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Available balance */}
        <div className="bg-white border border-gray-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-text">Available balance</span>
            <button className="w-6 h-6 rounded-full border border-gray-border flex items-center justify-center hover:bg-gray-bg">
              <Plus size={12} />
            </button>
          </div>
          <div className="text-2xl font-bold">
            {data.currency || 'AED'} {(data.balance || 0).toFixed(2)}
          </div>
        </div>

        {/* Payment method */}
        <div className="bg-white border border-gray-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-text">Payment method</span>
            <button className="w-6 h-6 rounded-full border border-gray-border flex items-center justify-center hover:bg-gray-bg">
              ✏️
            </button>
          </div>
          {data.paymentMethod?.cardLast4 ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-7 bg-gradient-to-r from-blue-600 to-blue-800 rounded text-white text-[10px] font-bold flex items-center justify-center">
                {data.paymentMethod.cardBrand?.toUpperCase() || 'VISA'}
              </div>
              <div>
                <div className="text-sm font-medium">{data.paymentMethod.cardBrand} ending in {data.paymentMethod.cardLast4}</div>
                <div className="text-xs text-gray-text">{data.paymentMethod.cardholderEmail}</div>
              </div>
            </div>
          ) : (
            <div className="text-sm text-gray-text">Karta qo'shilmagan</div>
          )}
        </div>

        {/* Subscription */}
        <div className="bg-white border border-gray-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-text">Subscription</span>
            <button className="w-6 h-6 rounded-full border border-gray-border flex items-center justify-center hover:bg-gray-bg">
              <SettingsIcon size={12} />
            </button>
          </div>
          <div className="font-semibold text-sm mb-1">{data.subscription?.plan || 'Free'} Plus</div>
          <div className="text-xs text-gray-text">
            {data.subscription?.plan === 'Free' ? 'AED 0 / month' : '$500/year — next payment 22.08'}
          </div>
        </div>
      </div>

      {/* All transactions */}
      <div className="bg-white border border-gray-border rounded-xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-border">
          <h3 className="font-bold">All transactions</h3>
          <select className="bg-white border border-gray-border rounded-lg px-3 py-1.5 text-sm">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>Last 90 days</option>
          </select>
        </div>

        {transactions.length === 0 ? (
          <div className="p-12 text-center text-gray-text">
            <div className="text-4xl mb-2">💳</div>
            <p>Hozircha tranzaksiyalar yo'q</p>
            <p className="text-xs mt-1">Bookinglar to'langach shu yerda ko'rinadi</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-bg border-b border-gray-border">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Transaction</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Date</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Amount</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold uppercase text-gray-text">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paged.map(t => (
                    <tr key={t._id} className="border-b border-gray-border last:border-0 hover:bg-gray-bg/40">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-sm">"{t.action}" — {t.orderId}</div>
                        <div className="text-xs text-gray-text">{t.description}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-text text-xs">
                        {new Date(t.date).toLocaleString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="px-4 py-3 font-semibold">
                        {t.currency} {t.amount?.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <a
                          href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/bookings/${t._id}/pdf`}
                          target="_blank" rel="noreferrer"
                          className="w-8 h-8 border border-gray-border rounded-lg hover:bg-primary-light hover:border-primary hover:text-primary flex items-center justify-center ml-auto transition" title="Download PDF">
                          ⬇
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginatsiya */}
            {totalPages > 1 && (
              <div className="flex items-center justify-end gap-1 p-4 border-t border-gray-border">
                <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
                  className="px-3 py-1.5 text-xs border border-gray-border rounded hover:bg-gray-bg disabled:opacity-40">
                  Previous
                </button>
                {Array.from({ length: Math.min(totalPages, 9) }, (_, i) => i + 1).map(p => (
                  <button key={p} onClick={() => setPage(p)}
                    className={`px-3 py-1.5 text-xs rounded transition ${p === page ? 'bg-primary text-white' : 'hover:bg-gray-bg'}`}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}
                  className="px-3 py-1.5 text-xs border border-gray-border rounded hover:bg-gray-bg disabled:opacity-40">
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Placeholder({ title, desc }) {
  return (
    <div>
      <h1 className="text-xl md:text-2xl font-bold mb-6">{title}</h1>
      <div className="bg-white border border-gray-border rounded-xl p-12 text-center">
        <div className="text-5xl mb-3">🚧</div>
        <p className="text-gray-text">{desc}</p>
      </div>
    </div>
  );
}
