'use client';
import Link from 'next/link';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Heart, Calendar, Settings2 } from 'lucide-react';
import api, { IMG } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { useCurrency } from '../../context/CurrencyContext';

export default function CarCard({ car, initialFavorited = false }) {
  const { user } = useAuth();
  const { format } = useCurrency();
  const [favorited, setFavorited] = useState(initialFavorited);
  const [loading, setLoading] = useState(false);

  const handleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return toast.error('Iltimos, avval tizimga kiring');
    if (loading) return;
    setLoading(true);
    try {
      const { data } = await api.post(`/users/favorites/${car._id}`);
      setFavorited(data.favorited);
      toast.success(data.favorited ? 'Wishlist\'ga qo\'shildi' : 'Wishlist\'dan olib tashlandi');
    } catch {
      toast.error('Xatolik');
    } finally { setLoading(false); }
  };

  return (
    <Link href={`/cars/${car.slug}`}
      className="group block bg-white rounded-xl overflow-hidden border border-gray-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
        {car.isBestPrice && (
          <span className="absolute top-3 left-3 bg-primary text-white text-xs font-medium px-3 py-1 rounded-full z-10">
            📦 Best price
          </span>
        )}
        <button onClick={handleFavorite} disabled={loading}
          className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center z-10 hover:scale-110 transition disabled:opacity-60">
          <Heart size={18} className={favorited ? 'text-red-500 fill-red-500' : 'text-gray-400'} />
        </button>
        <img src={IMG(car.mainImage)} alt={car.title}
          onError={(e) => { e.target.src = `https://placehold.co/600x400/E8F7F0/1ABC7B?text=${encodeURIComponent(car.title || 'Car')}`; }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        {car.company?.logo && (
          <div className="absolute bottom-3 left-3 bg-white rounded px-2 py-1 shadow-sm">
            <img src={IMG(car.company.logo)} alt="" className="h-5" />
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-3 text-xs text-gray-text mb-2">
          <span className="flex items-center gap-1"><Calendar size={12} /> {car.year}</span>
          <span className="flex items-center gap-1">🚗 {car.bodyType}</span>
          <span className="flex items-center gap-1"><Settings2 size={12} /> {car.transmission}</span>
        </div>
        <h3 className="font-semibold text-base line-clamp-2 mb-2 group-hover:text-primary transition">
          {car.title}
        </h3>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-semibold">{car.rating?.toFixed(1) || '0.0'}</span>
          <div className="flex text-primary text-sm">★★★★★</div>
          <span className="text-xs text-gray-text">({car.reviewsCount || 0})</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-lg font-bold">{format(car.dailyPrice)}</span>
            <span className="text-sm text-gray-text"> / kun</span>
          </div>
          {car.isFeatured && <span className="text-xs text-primary">🏆 Featured</span>}
        </div>
        {car.bookingProcess === 'phone' ? (
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-primary hover:bg-primary-dark text-white text-center py-2 rounded-lg font-medium text-xs transition flex items-center justify-center gap-1">
              📞 Call now
            </div>
            <div className="border border-primary text-primary text-center py-2 rounded-lg font-medium text-xs transition flex items-center justify-center gap-1">
              💬 WhatsApp
            </div>
          </div>
        ) : (
          <div className="bg-primary hover:bg-primary-dark text-white text-center py-2.5 rounded-lg font-medium text-sm transition">
            Book Now
          </div>
        )}
      </div>
    </Link>
  );
}
