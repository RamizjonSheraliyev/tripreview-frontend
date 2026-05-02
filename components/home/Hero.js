'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Car, Ship, Plane, Hotel, ChevronDown } from 'lucide-react';

const categories = [
  { key: 'all', label: 'Search All', icon: HomeIcon, href: '/cars' },
  { key: 'cars', label: 'Car rental', icon: Car, href: '/cars' },
  { key: 'yachts', label: 'Yacht rental', icon: Ship, href: '/yachts' },
  { key: 'activities', label: 'Things to do', icon: Search, href: '/things-to-do' },
  { key: 'transfer', label: 'Airport Transfer', icon: Plane, href: '/airport-transfer' },
  { key: 'stays', label: 'Stays', icon: Hotel, href: '/stays' }
];

function HomeIcon(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('all');

  const handleSearch = (e) => {
    e.preventDefault();
    if (active === 'all') {
      // Search All — global search sahifasiga
      router.push(`/search${query ? `?q=${encodeURIComponent(query)}` : ''}`);
    } else {
      // Tipga qarab o'sha sahifaga
      const cat = categories.find(c => c.key === active);
      const target = cat?.href || '/cars';
      router.push(`${target}${query ? `?search=${encodeURIComponent(query)}` : ''}`);
    }
  };

  return (
    <section className="relative h-[600px] md:h-[640px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55)), url(https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80)'
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 h-full flex flex-col items-center justify-center text-center text-white">
        <h1 className="text-3xl md:text-5xl font-bold mb-3">
          Find company you can trust
        </h1>
        <p className="text-base md:text-lg text-white/90 mb-8">
          Discover, read, and write reliable reviews
        </p>

        {/* Qidiruv panel */}
        <form onSubmit={handleSearch} className="w-full max-w-4xl bg-white rounded-xl p-1.5 flex items-center shadow-2xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company or service"
            className="flex-1 px-4 py-3 text-dark text-sm outline-none rounded-lg"
          />
          <div className="flex items-center gap-1 mr-2 px-3 text-gray-text text-sm border-l border-gray-border">
            <span>Services</span>
            <ChevronDown size={14} />
          </div>
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dark text-white w-11 h-11 rounded-lg flex items-center justify-center transition flex-shrink-0"
          >
            <Search size={18} />
          </button>
        </form>

        {/* 6 ta gorizontal card — Figma'ga aniq mos */}
        <div className="flex gap-3 mt-4 w-full max-w-3xl overflow-x-auto no-scrollbar pb-5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = active === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActive(cat.key)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm whitespace-nowrap transition ${
                  isActive
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white/95 text-dark hover:bg-white shadow-md'
                }`}
              >
                <Icon size={16} />
                <span className="leading-tight text-center">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
