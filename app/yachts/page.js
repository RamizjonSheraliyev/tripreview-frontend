'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import api from '../../lib/api';
import ListingCard from '../../components/listings/ListingCard';
import FAQ from '../../components/home/FAQ';

function YachtsContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('search') || '';

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialQ);

  const fetchItems = async (q = search) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ type: 'yacht', limit: 24 });
      if (q) params.append('search', q);
      const { data } = await api.get(`/listings?${params}`);
      setItems(data.listings || []);
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { fetchItems(initialQ); }, [initialQ]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-2">Yacht Rentals in Dubai ⛵</h1>
      <p className="text-sm text-gray-text mb-6">{items.length} ta yaxta topildi</p>

      <form onSubmit={(e) => { e.preventDefault(); fetchItems(); }}
        className="flex items-center bg-white border border-gray-border rounded-lg overflow-hidden mb-6 max-w-md">
        <Search className="ml-3 text-gray-text" size={18} />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Yaxta qidirish..."
          className="flex-1 px-3 py-3 text-sm outline-none" />
      </form>

      {loading ? <div className="text-center py-20 text-gray-text">Yuklanmoqda...</div>
      : items.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-4xl mb-3">⛵</div>
          <p className="text-gray-text">Hali yaxtalar yo'q</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map(l => <ListingCard key={l._id} listing={l} />)}
        </div>
      )}

      <FAQ />
    </div>
  );
}

export default function YachtsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20 text-center text-gray-text">Yuklanmoqda...</div>}>
      <YachtsContent />
    </Suspense>
  );
}
