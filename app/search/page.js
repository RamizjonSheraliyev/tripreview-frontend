'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, Star, MapPin } from 'lucide-react';
import api, { IMG } from '../../lib/api';
import { useCurrency } from '../../context/CurrencyContext';
import FAQ from '../../components/home/FAQ';

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState({
    cars: [], yachts: [], activities: [], transfers: [], stays: [], companies: []
  });
  const [loading, setLoading] = useState(false);
  const { format } = useCurrency();

  const fetchAll = async (q) => {
    setLoading(true);
    try {
      const [cars, listings, companies] = await Promise.all([
        api.get(`/cars?${q ? 'search=' + encodeURIComponent(q) : ''}&limit=8`).catch(() => ({ data: { cars: [] } })),
        api.get(`/listings?${q ? 'search=' + encodeURIComponent(q) : ''}&limit=24`).catch(() => ({ data: { listings: [] } })),
        api.get(`/companies?${q ? 'search=' + encodeURIComponent(q) : ''}&limit=8`).catch(() => ({ data: { companies: [] } }))
      ]);

      const allListings = listings.data.listings || [];
      setResults({
        cars: cars.data.cars || [],
        yachts: allListings.filter(l => l.type === 'yacht'),
        activities: allListings.filter(l => l.type === 'things-to-do'),
        transfers: allListings.filter(l => l.type === 'airport-transfer'),
        stays: allListings.filter(l => l.type === 'stay'),
        companies: companies.data.companies || []
      });
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { fetchAll(initialQuery); }, [initialQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const totalCount = results.cars.length + results.yachts.length + results.activities.length +
    results.transfers.length + results.stays.length + results.companies.length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-2">Search results</h1>
      {initialQuery && (
        <p className="text-sm text-gray-text mb-6">
          {totalCount} ta natija topildi <span className="font-medium">"{initialQuery}"</span> uchun
        </p>
      )}

      {/* Search input */}
      <form onSubmit={handleSubmit}
        className="flex items-center bg-white border border-gray-border rounded-lg overflow-hidden mb-8 max-w-2xl">
        <Search className="ml-3 text-gray-text" size={18} />
        <input value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search company or service..."
          className="flex-1 px-3 py-3 text-sm outline-none" />
        <button type="submit" className="bg-primary hover:bg-primary-dark text-white px-5 py-3 text-sm">Search</button>
      </form>

      {loading ? (
        <div className="text-center py-20 text-gray-text">Qidirilmoqda...</div>
      ) : totalCount === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-3">🔍</div>
          <p className="text-gray-text">Natija topilmadi</p>
          <p className="text-xs text-gray-400 mt-2">Boshqa kalit so'z bilan urinib ko'ring</p>
        </div>
      ) : (
        <>
          {/* Companies */}
          {results.companies.length > 0 && (
            <Section title="Companies" count={results.companies.length} viewAllHref="/companies">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {results.companies.slice(0, 5).map(c => (
                  <Link key={c._id} href={`/company/${c.slug}`}
                    className="bg-white border border-gray-border rounded-xl p-4 hover:shadow-card">
                    <div className="h-12 flex items-center justify-center mb-2">
                      {c.logo ? <img src={IMG(c.logo)} alt="" className="max-h-12 object-contain" />
                        : <span className="text-xl font-bold">{c.name?.[0]}</span>}
                    </div>
                    <div className="font-bold text-sm truncate">{c.name}</div>
                    <div className="text-xs text-gray-text mb-1 truncate">{c.website?.replace(/^https?:\/\//, '') || '—'}</div>
                    <div className="flex items-center gap-1 text-xs">
                      <Star size={10} className="text-primary fill-primary" />
                      <span>{(c.rating || 0).toFixed(1)}</span>
                      <span className="text-gray-text">({c.reviewsCount || 0})</span>
                    </div>
                  </Link>
                ))}
              </div>
            </Section>
          )}

          {/* Cars */}
          {results.cars.length > 0 && (
            <Section title="Car Rentals" emoji="🚗" count={results.cars.length} viewAllHref={`/cars?search=${encodeURIComponent(initialQuery)}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {results.cars.slice(0, 4).map(car => (
                  <ResultCard key={car._id} item={car} type="car" baseUrl="/cars" priceLabel="day" priceField="dailyPrice" emoji="🚗" />
                ))}
              </div>
            </Section>
          )}

          {/* Yachts */}
          {results.yachts.length > 0 && (
            <Section title="Yachts" emoji="⛵" count={results.yachts.length} viewAllHref={`/yachts?search=${encodeURIComponent(initialQuery)}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {results.yachts.slice(0, 4).map(item => (
                  <ResultCard key={item._id} item={item} baseUrl="/yachts" priceLabel="hour" priceField="pricePerHour" emoji="⛵" />
                ))}
              </div>
            </Section>
          )}

          {/* Activities */}
          {results.activities.length > 0 && (
            <Section title="Things to do" emoji="🎯" count={results.activities.length} viewAllHref={`/things-to-do?search=${encodeURIComponent(initialQuery)}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {results.activities.slice(0, 4).map(item => (
                  <ResultCard key={item._id} item={item} baseUrl="/things-to-do" priceLabel="person" priceField="pricePerHour" emoji="🎯" />
                ))}
              </div>
            </Section>
          )}

          {/* Airport Transfers */}
          {results.transfers.length > 0 && (
            <Section title="Airport Transfers" emoji="✈️" count={results.transfers.length} viewAllHref={`/airport-transfer?search=${encodeURIComponent(initialQuery)}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {results.transfers.slice(0, 4).map(item => (
                  <ResultCard key={item._id} item={item} baseUrl="/airport-transfer" priceLabel="trip" priceField="pricePerTrip" emoji="✈️" />
                ))}
              </div>
            </Section>
          )}

          {/* Stays */}
          {results.stays.length > 0 && (
            <Section title="Stays" emoji="🏨" count={results.stays.length} viewAllHref={`/stays?search=${encodeURIComponent(initialQuery)}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {results.stays.slice(0, 4).map(item => (
                  <ResultCard key={item._id} item={item} baseUrl="/stays" priceLabel="night" priceField="pricePerNight" emoji="🏨" />
                ))}
              </div>
            </Section>
          )}
        </>
      )}

      <FAQ />
    </div>
  );

  function ResultCard({ item, baseUrl, priceLabel, priceField, emoji }) {
    const price = item[priceField] || item.price || 0;
    return (
      <Link href={`${baseUrl}/${item.slug}`}
        className="bg-white border border-gray-border rounded-xl overflow-hidden hover:shadow-md transition group">
        <div className="aspect-[4/3] bg-primary-light flex items-center justify-center text-5xl overflow-hidden relative">
          {item.mainImage ? (
            <img src={IMG(item.mainImage)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              onError={(e) => { e.target.style.display = 'none'; }} />
          ) : emoji}
          {item.isFeatured && (
            <span className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded-md">⭐ Featured</span>
          )}
        </div>
        <div className="p-3">
          <div className="text-xs text-gray-text mb-1 flex items-center gap-1">
            <MapPin size={10} /> {item.city || 'Dubai'}
          </div>
          <div className="font-semibold text-sm mb-2 truncate">{item.title}</div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs">
              <Star size={12} className="text-primary fill-primary" />
              <span className="font-medium">{(item.rating || 0).toFixed(1)}</span>
              <span className="text-gray-text">({item.reviewsCount || 0})</span>
            </div>
            <span className="font-bold text-sm text-primary">{format(price)}/{priceLabel}</span>
          </div>
        </div>
      </Link>
    );
  }
}

function Section({ title, emoji, count, viewAllHref, children }) {
  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
          {emoji && <span>{emoji}</span>}
          {title}
          <span className="text-sm text-gray-text font-normal">({count})</span>
        </h2>
        {viewAllHref && (
          <Link href={viewAllHref} className="text-sm text-primary hover:underline">
            View all →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20 text-center text-gray-text">Yuklanmoqda...</div>}>
      <SearchContent />
    </Suspense>
  );
}
