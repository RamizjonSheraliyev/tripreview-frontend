'use client';
import Link from 'next/link';
import { Star, MapPin, CheckCircle2 } from 'lucide-react';
import { IMG } from '../../lib/api';
import { useCurrency } from '../../context/CurrencyContext';

export default function ListingCard({ listing }) {
  const { format } = useCurrency();
  const type = listing.type || 'car';
  const slugMap = {
    car: 'cars', yacht: 'yachts', stay: 'stays',
    'airport-transfer': 'airport-transfer', 'things-to-do': 'things-to-do'
  };
  const href = `/${slugMap[type]}/${listing.slug}`;

  // Tipga qarab narx
  let priceText = '';
  if (type === 'car' && listing.pricePerDay) priceText = `${format(listing.pricePerDay)}/day`;
  else if (type === 'yacht' && listing.pricePerHour) priceText = `${format(listing.pricePerHour)}/hour`;
  else if (type === 'stay' && listing.pricePerNight) priceText = `${format(listing.pricePerNight)}/night`;
  else if (type === 'airport-transfer' && listing.pricePerTrip) priceText = `${format(listing.pricePerTrip)}/trip`;
  else if (type === 'things-to-do' && listing.pricePerHour) priceText = `${format(listing.pricePerHour)}/hour`;
  else if (listing.price) priceText = format(listing.price);

  return (
    <Link href={href} className="bg-white border border-gray-border rounded-xl overflow-hidden group hover:shadow-md transition">
      <div className="relative aspect-[4/3] bg-gray-bg overflow-hidden">
        {listing.mainImage ? (
          <img src={IMG(listing.mainImage)} alt={listing.title}
            onError={(e) => { e.target.src = `https://placehold.co/600x400/E8F7F0/1ABC7B?text=${encodeURIComponent(listing.title)}`; }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">
            {type === 'car' && '🚗'}
            {type === 'yacht' && '⛵'}
            {type === 'stay' && '🏨'}
            {type === 'airport-transfer' && '✈️'}
            {type === 'things-to-do' && '🎯'}
          </div>
        )}
        {listing.company?.logo && (
          <div className="absolute bottom-3 left-3 bg-white rounded px-2 py-1 shadow-sm">
            <img src={IMG(listing.company.logo)} alt="" className="h-5"
              onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1 text-xs text-gray-text mb-1">
          <MapPin size={12} /> {listing.city || 'Dubai'}
        </div>
        <h3 className="font-semibold mb-2 truncate">{listing.title}</h3>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm">
            <Star size={14} className="text-primary fill-primary" />
            <span className="font-medium">{(listing.rating || 0).toFixed(1)}</span>
            <span className="text-gray-text text-xs">({listing.reviewsCount || 0})</span>
          </div>
          <div className="font-bold text-primary">{priceText}</div>
        </div>

        {listing.company?.isVerified && (
          <div className="flex items-center gap-1 mt-2 text-xs text-primary">
            <CheckCircle2 size={12} /> Verified
          </div>
        )}
      </div>
    </Link>
  );
}
