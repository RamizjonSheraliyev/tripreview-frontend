'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Heart, Share2, Star, CheckCircle2, Globe, Phone, MessageCircle,
  Calendar, Users, MapPin, Shield, Info
} from 'lucide-react';
import api, { IMG } from '../../lib/api';
import FAQ from '../home/FAQ';
import { useCurrency } from '../../context/CurrencyContext';
import toast from 'react-hot-toast';

const TYPE_CONFIG = {
  yacht: { emoji: '⛵', label: 'Yacht', priceField: 'pricePerHour', priceLabel: 'hour' },
  'things-to-do': { emoji: '🎯', label: 'Activity', priceField: 'pricePerHour', priceLabel: 'person' },
  'airport-transfer': { emoji: '✈️', label: 'Transfer', priceField: 'pricePerTrip', priceLabel: 'trip' },
  stay: { emoji: '🏨', label: 'Stay', priceField: 'pricePerNight', priceLabel: 'night' }
};

export default function ListingDetail({ type }) {
  const params = useParams();
  const slug = params.slug;
  const { format } = useCurrency();
  const cfg = TYPE_CONFIG[type];

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState('');
  const [showFullDesc, setShowFullDesc] = useState(false);

  // Booking widget
  const today = new Date().toISOString().slice(0, 16);
  const tomorrow = new Date(Date.now() + 24*3600*1000).toISOString().slice(0, 16);
  const [pickUpDate, setPickUpDate] = useState(today);
  const [dropOffDate, setDropOffDate] = useState(tomorrow);
  const [pickUpLocation, setPickUpLocation] = useState('');

  const days = Math.max(1, Math.ceil((new Date(dropOffDate) - new Date(pickUpDate)) / (24*3600*1000)));

  useEffect(() => {
    api.get(`/listings/${slug}`)
      .then(res => {
        setData(res.data);
        setMainImage(res.data.mainImage);
      })
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-20 text-center text-gray-text">Yuklanmoqda...</div>;
  if (!data) return <div className="max-w-7xl mx-auto px-4 py-20 text-center">
    <div className="text-5xl mb-4">{cfg.emoji}</div>
    <p className="text-gray-text">Topilmadi</p>
  </div>;

  const pricePerUnit = data[cfg.priceField] || data.price || 0;
  const total = pricePerUnit * days;

  const handleFavorite = () => toast.success('Saqlanganlarga qo\'shildi');
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Havola nusxalandi');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-text mb-4">
        <Link href="/" className="hover:text-primary">Home</Link> &gt; <span>{data.title}</span>
      </div>

      {/* Title */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{data.title}</h1>
          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1">
              <Star size={14} className="text-primary fill-primary" />
              <span className="font-medium">{(data.rating || 0).toFixed(1)}</span>
              <span className="text-gray-text">({data.reviewsCount || 0} reviews)</span>
            </div>
            {data.company?.isVerified && (
              <span className="flex items-center gap-1 text-primary text-xs">
                <CheckCircle2 size={12} /> Verified
              </span>
            )}
            <div className="flex items-center gap-1 text-gray-text text-xs">
              <MapPin size={12} /> {data.city || 'Dubai'}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={handleFavorite}
            className="p-2 border border-gray-border rounded-lg hover:bg-gray-bg">
            <Heart size={18} />
          </button>
          <button onClick={handleShare}
            className="p-2 border border-gray-border rounded-lg hover:bg-gray-bg">
            <Share2 size={18} />
          </button>
        </div>
      </div>

      {/* Gallery + Booking widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {/* Gallery */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-2 grid-rows-2 gap-2 h-[400px] md:h-[480px]">
            {/* Main image */}
            <div className="col-span-2 md:col-span-1 row-span-2 bg-gray-bg rounded-xl overflow-hidden relative group">
              {mainImage ? (
                <img src={IMG(mainImage)} alt="" className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; }} />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-7xl bg-primary-light">
                  {cfg.emoji}
                </div>
              )}
            </div>

            {/* Side images */}
            {[0, 1, 2].slice(0, 3).map(i => (
              <div key={i} className="hidden md:block bg-gray-bg rounded-xl overflow-hidden relative">
                {data.images?.[i] ? (
                  <img src={IMG(data.images[i])} alt="" className="w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-3xl bg-primary-light">
                    {cfg.emoji}
                  </div>
                )}
                {i === 2 && (data.images?.length > 3) && (
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-3 py-1.5 rounded-full">
                    📷 {data.images.length} photos
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Booking widget */}
        <div className="bg-white border border-gray-border rounded-xl p-5 h-fit sticky top-24">
          {/* Tab */}
          <div className="grid grid-cols-1 bg-gray-bg rounded-lg p-1 mb-4">
            <div className="bg-primary-light text-primary py-2 rounded text-sm font-medium text-center">
              {cfg.priceLabel === 'hour' ? 'Hourly' :
               cfg.priceLabel === 'night' ? 'Per night' :
               cfg.priceLabel === 'trip' ? 'Per trip' : 'Per person'}
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            <label className="border border-gray-border rounded-lg p-2.5 cursor-pointer">
              <div className="text-xs text-gray-text mb-0.5">{type === 'stay' ? 'Check in' : 'Pick up date'}</div>
              <input type="datetime-local" value={pickUpDate}
                onChange={(e) => setPickUpDate(e.target.value)}
                className="text-sm font-medium w-full outline-none bg-transparent" />
            </label>
            <label className="border border-gray-border rounded-lg p-2.5 cursor-pointer">
              <div className="text-xs text-gray-text mb-0.5">{type === 'stay' ? 'Check out' : 'Drop off date'}</div>
              <input type="datetime-local" value={dropOffDate}
                onChange={(e) => setDropOffDate(e.target.value)}
                min={pickUpDate}
                className="text-sm font-medium w-full outline-none bg-transparent" />
            </label>
          </div>

          {/* Location */}
          <label className="block border border-gray-border rounded-lg p-2.5 mb-4 cursor-pointer">
            <div className="text-xs text-gray-text mb-0.5">
              {type === 'airport-transfer' ? 'Pick up airport' :
               type === 'yacht' ? 'Marina location' :
               type === 'stay' ? 'Property address' : 'Meeting point'}
            </div>
            <input type="text" value={pickUpLocation}
              onChange={(e) => setPickUpLocation(e.target.value)}
              placeholder={data.address || 'Dubai'}
              className="text-sm font-medium w-full outline-none bg-transparent" />
          </label>

          {/* Total */}
          <div className="border-t border-gray-border pt-4 mb-4">
            <div className="flex items-center justify-between mb-1">
              <div>
                <span className="font-semibold">Total</span>
                <span className="text-xs text-gray-text ml-1">VAT incl.</span>
              </div>
              <span className="font-bold text-lg">{format(total)}</span>
            </div>
            <div className="text-xs text-gray-text">
              {pricePerUnit > 0 && `${format(pricePerUnit)} / ${cfg.priceLabel}`}
              {days > 1 && cfg.priceLabel !== 'trip' && ` × ${days} ${cfg.priceLabel}s`}
            </div>
          </div>

          {/* Book button */}
          <button onClick={() => toast.success('Booking funksiyasi tez orada qo\'shiladi')}
            className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition mb-3">
            Book Now
          </button>

          <div className="text-center text-xs text-gray-text">
            ⚡ {format(pricePerUnit)} before {new Date(Date.now() + 10*24*3600*1000).toLocaleDateString('en', { day: 'numeric', month: 'short' })}
          </div>
        </div>
      </div>

      {/* Overview - Company */}
      {data.company && (
        <section className="border-t border-gray-border pt-8 mb-8">
          <h2 className="text-xl font-bold mb-5">Overview</h2>
          <Link href={`/company/${data.company.slug}`}
            className="flex items-center gap-4 bg-white border border-gray-border rounded-xl p-4 hover:shadow-card transition">
            <div className="w-20 h-20 bg-gray-bg rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
              {data.company.logo ? (
                <img src={IMG(data.company.logo)} alt="" className="max-w-full max-h-full object-contain" />
              ) : (
                <span className="text-2xl font-bold text-gray-text">{data.company.name?.[0]}</span>
              )}
            </div>
            <div className="flex-1">
              <div className="font-bold mb-1">{data.company.name}</div>
              <div className="flex items-center gap-1 text-sm">
                <Star size={12} className="text-primary fill-primary" />
                <span className="font-medium">{(data.company.rating || 0).toFixed(1)}</span>
                <span className="text-gray-text text-xs">({data.company.reviewsCount || 0})</span>
              </div>
            </div>
            <div className="text-gray-text">→</div>
          </Link>

          {/* Contact buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-3">
            {data.company.website && (
              <a href={data.company.website} target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 border border-gray-border rounded-lg py-2.5 text-sm hover:bg-gray-bg">
                <Globe size={16} /> {data.company.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}
              </a>
            )}
            {data.company.phone && (
              <a href={`tel:${data.company.phone}`}
                className="flex items-center justify-center gap-2 border border-gray-border rounded-lg py-2.5 text-sm hover:bg-gray-bg">
                <Phone size={16} /> {data.company.phone}
              </a>
            )}
            {data.company.whatsapp && (
              <a href={`https://wa.me/${data.company.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 border border-gray-border rounded-lg py-2.5 text-sm hover:bg-gray-bg">
                <MessageCircle size={16} /> WhatsApp
              </a>
            )}
          </div>
        </section>
      )}

      {/* Features */}
      {data.details && Object.keys(data.details).length > 0 && (
        <section className="border-t border-gray-border pt-8 mb-8">
          <h2 className="text-xl font-bold mb-5">Features</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(data.details).slice(0, 9).map(([key, value]) => {
              if (!value || typeof value === 'object') return null;
              return (
                <div key={key} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                  <div>
                    <div className="font-medium">{value}</div>
                    <div className="text-xs text-gray-text capitalize">{key.replace(/([A-Z])/g, ' $1').toLowerCase()}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Description */}
      {data.detailedDescription && (
        <section className="border-t border-gray-border pt-8 mb-8">
          <h2 className="text-xl font-bold mb-3">Description</h2>
          <div className={`text-sm text-gray-text whitespace-pre-line ${showFullDesc ? '' : 'line-clamp-6'}`}>
            {data.detailedDescription}
          </div>
          {data.detailedDescription.length > 400 && (
            <button onClick={() => setShowFullDesc(!showFullDesc)}
              className="text-primary text-sm font-medium mt-2 hover:underline">
              {showFullDesc ? 'Show less' : 'Show more'}
            </button>
          )}
        </section>
      )}

      {/* Rental terms - turga qarab */}
      <section className="border-t border-gray-border pt-8 mb-8">
        <h2 className="text-xl font-bold mb-3">
          {type === 'stay' ? 'House rules' :
           type === 'airport-transfer' ? 'Service terms' :
           type === 'things-to-do' ? 'Activity terms' : 'Rental terms'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          {type === 'yacht' && <>
            <TermRow icon={Shield} label="Captain & crew" value={data.details?.crew || '—'} />
            <TermRow icon={Info} label="Cabins" value={data.details?.cabins || '—'} />
            <TermRow icon={Users} label="Capacity" value={`${data.details?.capacity || '—'} guests`} />
            <TermRow icon={Calendar} label="Min booking" value={data.details?.minHours ? `${data.details.minHours} hours` : '—'} />
          </>}
          {type === 'things-to-do' && <>
            <TermRow icon={Info} label="Difficulty" value={data.details?.difficulty || '—'} />
            <TermRow icon={Calendar} label="Duration" value={data.details?.duration || '—'} />
            <TermRow icon={Users} label="Group size" value={data.details?.groupSize || '—'} />
            <TermRow icon={Shield} label="Languages" value={(data.details?.languages || []).join(', ') || 'English'} />
          </>}
          {type === 'airport-transfer' && <>
            <TermRow icon={Info} label="Service type" value={data.details?.serviceType || '—'} />
            <TermRow icon={Users} label="Max passengers" value={data.details?.maxPassengers || '—'} />
            <TermRow icon={Shield} label="Meet & greet" value={data.details?.meetGreet || 'Standard pickup'} />
            <TermRow icon={Info} label="Luggage" value={data.details?.luggage || '—'} />
          </>}
          {type === 'stay' && <>
            <TermRow icon={Calendar} label="Check-in" value={data.details?.checkInTime || 'After 14:00'} />
            <TermRow icon={Calendar} label="Check-out" value={data.details?.checkOutTime || 'Before 11:00'} />
            <TermRow icon={Users} label="Max guests" value={data.details?.maxGuests || '—'} />
            <TermRow icon={Info} label="Bedrooms / Beds" value={`${data.details?.bedrooms || '—'} BR / ${data.details?.beds || '—'} beds`} />
          </>}
        </div>
      </section>

      {/* Limits and restrictions */}
      <section className="border-t border-gray-border pt-8 mb-8">
        <h2 className="text-xl font-bold mb-3">Limits and restrictions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          {type === 'yacht' && <>
            <TermRow icon={Info} label="Speed limit" value="Within UAE waters" />
            <TermRow icon={Shield} label="Insurance" value="Included" />
          </>}
          {type === 'things-to-do' && <>
            <TermRow icon={Info} label="Age limit" value={data.details?.minAge ? `${data.details.minAge}+ years` : 'No restriction'} />
            <TermRow icon={Shield} label="Cancellation" value="Free 24h before" />
          </>}
          {type === 'airport-transfer' && <>
            <TermRow icon={Info} label="Wait time" value="60 min free" />
            <TermRow icon={Shield} label="Cancellation" value="Free 12h before" />
          </>}
          {type === 'stay' && <>
            <TermRow icon={Info} label="Smoking" value="Not allowed" />
            <TermRow icon={Shield} label="Pets" value={data.details?.amenities?.includes('Pet friendly') ? 'Allowed' : 'Not allowed'} />
            <TermRow icon={Users} label="Parties / Events" value="Not allowed" />
            <TermRow icon={Calendar} label="Cancellation" value="Free 48h before" />
          </>}
        </div>
      </section>

      {/* Location */}
      {data.address && (
        <section className="border-t border-gray-border pt-8 mb-8">
          <h2 className="text-xl font-bold mb-4">Location</h2>
          <div className="bg-gray-bg rounded-xl p-6 flex items-center gap-3">
            <MapPin size={20} className="text-primary flex-shrink-0" />
            <span className="text-sm">{data.address}, {data.city || 'Dubai'}</span>
          </div>
        </section>
      )}

      {/* More offers from same company */}
      {data.company && <MoreFromCompany companyId={data.company._id} currentId={data._id} type={type} companyName={data.company.name} />}

      {/* Reviews summary */}
      <section className="border-t border-gray-border pt-8 mb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Reviews</h2>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-text">All reviews ({data.reviewsCount || 0})</span>
            <Link href={`/reviews/new`}
              className="bg-dark hover:bg-gray-800 text-white text-sm px-4 py-2 rounded-lg">
              ✍️ Write a review
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-gray-bg/50 rounded-xl p-6">
          <div className="flex gap-6 lg:border-r lg:border-gray-border lg:pr-6">
            <div className="text-center">
              <div className="text-5xl font-bold mb-1">{(data.rating || 0).toFixed(1)}</div>
              <div className="text-sm text-gray-text mb-2">{ratingLabel(data.rating)}</div>
              <div className="inline-flex bg-red-500 w-9 h-9 rounded-full items-center justify-center">
                <Star className="text-white fill-white" size={18} />
              </div>
            </div>
            <div className="flex-1 space-y-1.5">
              {[5,4,3,2,1].map(n => (
                <div key={n} className="flex items-center gap-2 text-xs">
                  <span className="w-3">{n}</span>
                  <Star size={11} className="text-primary fill-primary" />
                  <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: '0%' }}></div>
                  </div>
                  <span className="text-gray-text w-4 text-right">0</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 grid md:grid-cols-2 gap-4">
            {[
              { label: 'Value for money', value: 0 },
              { label: 'Communication', value: 0 },
              { label: 'Quality of service', value: 0 }
            ].map((d, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm">{d.label}</span>
                  <span className="text-sm font-semibold">{d.value.toFixed(1)}</span>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '0%' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* You might like */}
      <YouMightLike currentId={data._id} type={type} />

      {/* FAQ */}
      <FAQ />
    </div>
  );
}

function ratingLabel(rating) {
  if (!rating) return 'Very Poor';
  if (rating >= 4.5) return 'Excellent';
  if (rating >= 3.5) return 'Good';
  if (rating >= 2.5) return 'Average';
  if (rating >= 1.5) return 'Poor';
  return 'Very Poor';
}

function YouMightLike({ currentId, type }) {
  const [items, setItems] = useState([]);
  const { format } = useCurrency();
  const cfg = TYPE_CONFIG[type];

  useEffect(() => {
    api.get(`/listings?type=${type}&limit=4`)
      .then(res => setItems((res.data.listings || []).filter(l => l._id !== currentId).slice(0, 4)))
      .catch(() => setItems([]));
  }, [currentId, type]);

  if (items.length === 0) return null;

  const slugMap = { yacht: 'yachts', stay: 'stays',
    'things-to-do': 'things-to-do', 'airport-transfer': 'airport-transfer' };

  return (
    <section className="border-t border-gray-border pt-8 mb-10">
      <h2 className="text-xl md:text-2xl font-bold mb-5">You might like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map(l => {
          const price = l[cfg.priceField] || l.price || 0;
          return (
            <Link key={l._id} href={`/${slugMap[type]}/${l.slug}`}
              className="bg-white border border-gray-border rounded-xl overflow-hidden hover:shadow-md transition">
              <div className="aspect-[4/3] bg-primary-light flex items-center justify-center text-4xl">
                {l.mainImage ? <img src={IMG(l.mainImage)} alt="" className="w-full h-full object-cover" /> : cfg.emoji}
              </div>
              <div className="p-3">
                <div className="text-xs text-gray-text mb-1">📍 {l.city || 'Dubai'}</div>
                <div className="font-semibold text-sm mb-2 truncate">{l.title}</div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs">
                    <Star size={12} className="text-primary fill-primary" />
                    <span>{(l.rating || 0).toFixed(1)}</span>
                  </div>
                  <span className="font-bold text-sm">{format(price)}/{cfg.priceLabel}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function TermRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 bg-gray-bg/50 rounded-lg p-3">
      <Icon size={18} className="text-primary flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="text-xs text-gray-text">{label}</div>
        <div className="font-medium truncate">{value}</div>
      </div>
    </div>
  );
}

function MoreFromCompany({ companyId, currentId, type, companyName }) {
  const [items, setItems] = useState([]);
  const { format } = useCurrency();
  const cfg = TYPE_CONFIG[type];

  useEffect(() => {
    if (!companyId) return;
    api.get(`/listings?type=${type}&limit=8`)
      .then(res => {
        const filtered = (res.data.listings || [])
          .filter(l => l._id !== currentId && l.company?._id === companyId)
          .slice(0, 4);
        setItems(filtered);
      })
      .catch(() => setItems([]));
  }, [companyId, currentId, type]);

  if (items.length === 0) return null;

  const slugMap = { yacht: 'yachts', stay: 'stays',
    'things-to-do': 'things-to-do', 'airport-transfer': 'airport-transfer' };

  return (
    <section className="border-t border-gray-border pt-8 mb-8">
      <h2 className="text-xl font-bold mb-5">More offers from "{companyName}"</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map(l => {
          const price = l[cfg.priceField] || l.price || 0;
          return (
            <Link key={l._id} href={`/${slugMap[type]}/${l.slug}`}
              className="bg-white border border-gray-border rounded-xl overflow-hidden hover:shadow-md transition">
              <div className="aspect-[4/3] bg-primary-light flex items-center justify-center text-4xl">
                {l.mainImage ? <img src={IMG(l.mainImage)} alt="" className="w-full h-full object-cover" /> : cfg.emoji}
              </div>
              <div className="p-3">
                <div className="text-xs text-gray-text mb-1">📍 {l.city || 'Dubai'}</div>
                <div className="font-semibold text-sm mb-2 truncate">{l.title}</div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs">
                    <Star size={12} className="text-primary fill-primary" />
                    <span>{(l.rating || 0).toFixed(1)}</span>
                  </div>
                  <span className="font-bold text-sm">{format(price)}/{cfg.priceLabel}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
