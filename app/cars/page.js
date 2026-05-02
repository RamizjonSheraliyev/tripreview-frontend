'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import api from '../../lib/api';
import CarCard from '../../components/cars/CarCard';
import { CarGridSkeleton } from '../../components/ui/Skeleton';
import { useCurrency } from '../../context/CurrencyContext';

const bodyTypes = ['All', 'Sedan', 'Hatchback', 'SUV', 'Crossover', 'Pickup', 'Coupe', 'Van', 'Compact', 'Convertible'];
const rentPeriods = ['All', 'Monthly', 'Daily'];
const transmissions = ['All', 'Automatic', 'Manual', 'Semi-automatic', 'CVT'];
const reviewScores = ['Any', '4.5+', '4+', '3+'];
const years = ['Any', 2026, 2025, 2024, 2023, 2022, 2021, 2020];
const seatOptions = ['Any', '2', '4', '5', '7', '8+'];

const initialFilters = {
  bodyType: 'All',
  rentPeriod: 'All',
  transmission: 'All',
  reviewScore: 'Any',
  minPrice: 0,
  maxPrice: 1000,
  year: 'Any',
  seats: 'Any',
  search: ''
};

function CarsListContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('search') || '';

  const [cars, setCars] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ ...initialFilters, search: initialQ });
  const [draftFilters, setDraftFilters] = useState({ ...initialFilters, search: initialQ });
  const [showFilters, setShowFilters] = useState(false);
  const { format, symbol } = useCurrency();

  const fetchCars = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: 24 });
      if (filters.search) params.append('search', filters.search);
      if (filters.bodyType !== 'All') params.append('bodyType', filters.bodyType);
      if (filters.transmission !== 'All') params.append('transmission', filters.transmission);
      if (filters.rentPeriod !== 'All') params.append('rentPeriod', filters.rentPeriod);
      if (filters.year !== 'Any') params.append('year', filters.year);
      if (filters.seats !== 'Any') params.append('seats', filters.seats);
      if (filters.reviewScore !== 'Any') params.append('minRating', filters.reviewScore.replace('+', ''));
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice && filters.maxPrice < 1000) params.append('maxPrice', filters.maxPrice);

      const { data } = await api.get(`/cars?${params}`);
      setCars(data.cars || []);
      setTotal(data.total || data.cars?.length || 0);
    } catch {
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCars(); }, [filters]);

  const applyFilters = () => {
    setFilters(draftFilters);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setDraftFilters(initialFilters);
  };

  const openModal = () => {
    setDraftFilters(filters);
    setShowFilters(true);
  };

  // Aktiv filterlar soni
  const activeCount = Object.entries(filters).filter(([k, v]) => {
    if (k === 'search') return false;
    if (k === 'minPrice' && v === 0) return false;
    if (k === 'maxPrice' && v === 1000) return false;
    return v && v !== 'All' && v !== 'Any';
  }).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-2">Car Rentals in Dubai</h1>
      <p className="text-sm text-gray-text mb-6">{total} avtomobil topildi</p>

      {/* Qidiruv qatori */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <div className="flex-1 min-w-[200px] flex items-center bg-white border border-gray-border rounded-lg overflow-hidden">
          <Search className="ml-3 text-gray-text" size={18} />
          <input value={filters.search} onChange={(e) => setFilters({...filters, search: e.target.value})}
            placeholder="Avtomobil qidirish..."
            className="flex-1 px-3 py-3 text-sm outline-none" />
        </div>
        <button onClick={openModal}
          className="flex items-center gap-2 bg-white border border-gray-border rounded-lg px-4 py-3 text-sm font-medium hover:bg-gray-bg transition relative">
          <SlidersHorizontal size={16} /> Filters
          {activeCount > 0 && (
            <span className="bg-primary text-white text-[10px] font-semibold w-5 h-5 rounded-full flex items-center justify-center ml-1">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      {/* Avtomobillar */}
      {loading ? <CarGridSkeleton count={8} /> : cars.length === 0 ? (
        <div className="text-center py-20 text-gray-text">Avtomobil topilmadi</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cars.map(car => <CarCard key={car._id} car={car} />)}
        </div>
      )}

      {/* Filter modal */}
      {showFilters && (
        <FilterModal
          draft={draftFilters}
          setDraft={setDraftFilters}
          onClose={() => setShowFilters(false)}
          onClear={clearFilters}
          onApply={applyFilters}
          resultCount={total}
          symbol={symbol}
        />
      )}
    </div>
  );
}

// =========== FILTER MODAL ===========
function FilterModal({ draft, setDraft, onClose, onClear, onApply, resultCount, symbol }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-center px-5 py-4 border-b border-gray-border relative">
          <h2 className="font-bold text-lg">Filters</h2>
          <button onClick={onClose} className="absolute right-4 p-1 hover:bg-gray-bg rounded-lg">
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">

          {/* Body type */}
          <FilterSection title="Body type">
            <Chips options={bodyTypes} value={draft.bodyType}
              onChange={(v) => setDraft({...draft, bodyType: v})} />
          </FilterSection>

          {/* Rent period */}
          <FilterSection title="Rent period">
            <Chips options={rentPeriods} value={draft.rentPeriod}
              onChange={(v) => setDraft({...draft, rentPeriod: v})} />
          </FilterSection>

          {/* Transmission */}
          <FilterSection title="Transmission">
            <Chips options={transmissions} value={draft.transmission}
              onChange={(v) => setDraft({...draft, transmission: v})} />
          </FilterSection>

          {/* Review score */}
          <FilterSection title="Review score">
            <Chips options={reviewScores} value={draft.reviewScore}
              onChange={(v) => setDraft({...draft, reviewScore: v})} />
          </FilterSection>

          {/* Price per day */}
          <FilterSection title="Price per day">
            <PriceRange
              min={draft.minPrice} max={draft.maxPrice}
              onMinChange={(v) => setDraft({...draft, minPrice: v})}
              onMaxChange={(v) => setDraft({...draft, maxPrice: v})}
              symbol={symbol} />
          </FilterSection>

          {/* Vehicle Year */}
          <FilterSection title="Vehicle Year">
            <select value={draft.year} onChange={(e) => setDraft({...draft, year: e.target.value})}
              className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm bg-white">
              {years.map(y => <option key={y}>{y}</option>)}
            </select>
          </FilterSection>

          {/* Number of seats */}
          <FilterSection title="Number of seats">
            <select value={draft.seats} onChange={(e) => setDraft({...draft, seats: e.target.value})}
              className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm bg-white">
              {seatOptions.map(s => <option key={s}>{s}</option>)}
            </select>
          </FilterSection>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-border">
          <button onClick={onClear}
            className="text-sm text-gray-text hover:text-dark">
            Clear all
          </button>
          <button onClick={onApply}
            className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg text-sm font-semibold">
            Show {resultCount} results
          </button>
        </div>
      </div>
    </div>
  );
}

function FilterSection({ title, children }) {
  return (
    <div>
      <h3 className="font-semibold text-sm mb-2">{title}</h3>
      {children}
    </div>
  );
}

function Chips({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(opt => (
        <button key={opt} onClick={() => onChange(opt)}
          className={`px-3 py-1.5 rounded-full text-sm transition ${
            value === opt
              ? 'bg-primary text-white border border-primary'
              : 'bg-white border border-gray-border text-gray-700 hover:border-primary hover:text-primary'
          }`}>
          {opt}
        </button>
      ))}
    </div>
  );
}

function PriceRange({ min, max, onMinChange, onMaxChange, symbol }) {
  const ABS_MIN = 0;
  const ABS_MAX = 1000;

  const minPercent = ((min - ABS_MIN) / (ABS_MAX - ABS_MIN)) * 100;
  const maxPercent = ((max - ABS_MIN) / (ABS_MAX - ABS_MIN)) * 100;

  return (
    <div>
      {/* Slider */}
      <div className="relative h-1.5 bg-gray-bg rounded-full mb-5 mx-2">
        <div className="absolute h-full bg-primary rounded-full"
          style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}></div>

        <input type="range" min={ABS_MIN} max={ABS_MAX} value={min}
          onChange={(e) => onMinChange(Math.min(Number(e.target.value), max - 10))}
          className="absolute w-full top-1/2 -translate-y-1/2 appearance-none bg-transparent pointer-events-none range-slider"
          style={{ height: '20px' }} />
        <input type="range" min={ABS_MIN} max={ABS_MAX} value={max}
          onChange={(e) => onMaxChange(Math.max(Number(e.target.value), min + 10))}
          className="absolute w-full top-1/2 -translate-y-1/2 appearance-none bg-transparent pointer-events-none range-slider"
          style={{ height: '20px' }} />
      </div>

      {/* Min / Max input */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-gray-text mb-1">min</label>
          <div className="flex items-center border border-gray-border rounded-lg overflow-hidden">
            <span className="bg-gray-bg px-3 py-2 text-sm text-gray-text">{symbol}</span>
            <input type="number" value={min}
              onChange={(e) => onMinChange(Math.max(0, Math.min(Number(e.target.value), max - 10)))}
              className="flex-1 px-2 py-2 text-sm outline-none w-full" />
          </div>
        </div>
        <div>
          <label className="block text-xs text-gray-text mb-1">max</label>
          <div className="flex items-center border border-gray-border rounded-lg overflow-hidden">
            <span className="bg-gray-bg px-3 py-2 text-sm text-gray-text">{symbol}</span>
            <input type="number" value={max}
              onChange={(e) => onMaxChange(Math.min(ABS_MAX, Math.max(Number(e.target.value), min + 10)))}
              className="flex-1 px-2 py-2 text-sm outline-none w-full" />
          </div>
        </div>
      </div>

      <style jsx>{`
        .range-slider {
          pointer-events: none;
        }
        .range-slider::-webkit-slider-thumb {
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: white;
          border: 2px solid #1ABC7B;
          cursor: pointer;
          pointer-events: auto;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .range-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: white;
          border: 2px solid #1ABC7B;
          cursor: pointer;
          pointer-events: auto;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
      `}</style>
    </div>
  );
}

export default function CarsListPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20 text-center text-gray-text">Yuklanmoqda...</div>}>
      <CarsListContent />
    </Suspense>
  );
}
