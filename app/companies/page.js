'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, CheckCircle2 } from 'lucide-react';
import api, { IMG } from '../../lib/api';
import FAQ from '../../components/home/FAQ';

export default function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: 50 });
      if (search) params.append('search', search);
      const { data } = await api.get(`/companies?${params}`);
      setCompanies(data.companies || []);
    } catch { setCompanies([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCompanies(); }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-sm text-gray-text mb-2">Companies</div>
      <h1 className="text-2xl md:text-3xl font-bold mb-2">Top Rated Companies</h1>
      <p className="text-sm text-gray-text mb-6">Verified service providers in Dubai & UAE</p>

      <form onSubmit={(e) => { e.preventDefault(); fetchCompanies(); }}
        className="flex items-center bg-white border border-gray-border rounded-lg overflow-hidden max-w-xl mb-6">
        <Search className="ml-3 text-gray-text" size={18} />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Kompaniya nomi..." className="flex-1 px-3 py-3 text-sm outline-none" />
        <button type="submit" className="bg-primary text-white px-5 py-3 text-sm hover:bg-primary-dark">
          Qidirish
        </button>
      </form>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="h-44 skeleton rounded-xl"></div>)}
        </div>
      ) : companies.length === 0 ? (
        <div className="text-center py-20 text-gray-text">Kompaniya topilmadi</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {companies.map(c => (
            <Link key={c._id} href={`/company/${c.slug}`}
              className="bg-white border border-gray-border rounded-xl p-5 text-center hover:shadow-card transition group">
              <div className="h-12 flex items-center justify-center mb-3">
                {c.logo ? (
                  <img src={IMG(c.logo)} alt={c.name} className="max-h-12 object-contain" />
                ) : (
                  <span className="text-base font-bold text-gray-text">{c.name}</span>
                )}
              </div>
              <div className="font-semibold text-sm truncate flex items-center justify-center gap-1">
                {c.name}
                {c.isVerified && <CheckCircle2 className="text-primary" size={14} />}
              </div>
              <div className="text-xs text-gray-text mb-2 truncate">
                {c.website?.replace(/^https?:\/\//, '') || c.businessArea}
              </div>
              <div className="flex items-center justify-center gap-1 text-xs">
                <span className="font-semibold">{c.rating?.toFixed(1) || '0.0'}</span>
                <div className="flex text-primary">★★★★★</div>
                <span className="text-gray-text">({c.reviewsCount || 0})</span>
              </div>
            </Link>
          ))}
        </div>
      )}
      <FAQ />
    </div>
  );
}
