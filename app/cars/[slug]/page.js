'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Heart, Share2, Star, CheckCircle2, Globe, Phone, MessageCircle,
  Calendar, Fuel, Users, Settings2, MapPin, Shield, Info
} from 'lucide-react';
import api, { IMG } from '../../../lib/api';
import CarCard from '../../../components/cars/CarCard';
import FAQ from '../../../components/home/FAQ';
import { DetailSkeleton } from '../../../components/ui/Skeleton';

export default function CarDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState('');
  const [rentalType, setRentalType] = useState('daily');
  const [showFullDesc, setShowFullDesc] = useState(false);

  // Booking widget inputs
  const today = new Date().toISOString().slice(0, 16);
  const tomorrow = new Date(Date.now() + 24*3600*1000).toISOString().slice(0, 16);
  const [pickUpDate, setPickUpDate] = useState(today);
  const [dropOffDate, setDropOffDate] = useState(tomorrow);
  const [pickUpLocation, setPickUpLocation] = useState('');

  // Kunlar soni hisoblash
  const days = Math.max(1, Math.ceil((new Date(dropOffDate) - new Date(pickUpDate)) / (24*3600*1000)));

  useEffect(() => {
    if (!slug) return;
    api.get(`/cars/${slug}`)
      .then(res => {
        setData(res.data);
        setMainImage(res.data.car.mainImage);
      })
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <DetailSkeleton />;
  if (!data?.car) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-2">Avtomobil topilmadi</h2>
        <Link href="/cars" className="text-primary hover:underline">← Ro'yxatga qaytish</Link>
      </div>
    );
  }

  const { car, relatedCars } = data;
  const allImages = [car.mainImage, ...(car.images || [])].filter(Boolean);
  const company = car.company || {};
  const pricePerUnit = rentalType === 'daily' ? car.dailyPrice : car.monthlyPrice;
  const price = rentalType === 'daily' ? pricePerUnit * days : pricePerUnit;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-text mb-4">
        <Link href="/">Home</Link> / <Link href="/cars">Car Rent</Link> /{' '}
        <span>{car.brand}</span> / <span className="text-dark font-medium">{car.title}</span>
      </div>

      {/* Title + actions */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{car.title} in {car.city}</h1>
          <div className="flex items-center gap-2">
            <span className="font-semibold">{car.rating?.toFixed(1) || '0.0'}</span>
            <div className="flex text-primary">★★★★★</div>
            <span className="text-sm text-gray-text">({car.reviewsCount || 0})</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1 px-3 py-2 border border-gray-border rounded-lg hover:bg-gray-bg text-sm">
            <Heart size={16} /> Save
          </button>
          <Link href={`/reviews/new?car=${car._id}`}
            className="flex items-center gap-1 px-3 py-2 border border-gray-border rounded-lg hover:bg-gray-bg text-sm">
            <Share2 size={16} /> Review
          </Link>
        </div>
      </div>

      {/* Grid: gallery + booking */}
      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        {/* Chap: gallery */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-4 gap-2 h-[420px]">
            <div className="col-span-3 rounded-xl overflow-hidden bg-gray-100 relative">
              <img src={IMG(mainImage)} alt={car.title} className="w-full h-full object-cover" />
              <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded">
                📷 {allImages.length}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {allImages.slice(0, 3).map((img, i) => (
                <button key={i} onClick={() => setMainImage(img)}
                  className={`flex-1 rounded-lg overflow-hidden bg-gray-100 ${mainImage === img ? 'ring-2 ring-primary' : ''}`}>
                  <img src={IMG(img)} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
              {allImages.length > 3 && (
                <div className="flex-1 rounded-lg bg-gray-900 text-white flex items-center justify-center text-sm font-medium">
                  +{allImages.length - 3} rasm
                </div>
              )}
            </div>
          </div>
        </div>

        {/* O'ng: Booking widget */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-border rounded-xl p-5 sticky top-20">
            {/* Tab */}
            <div className="grid grid-cols-2 bg-gray-bg rounded-lg p-1 mb-4">
              <button onClick={() => setRentalType('daily')}
                className={`py-2 rounded text-sm font-medium transition ${rentalType === 'daily' ? 'bg-primary text-white' : 'text-gray-text'}`}>
                Daily
              </button>
              <button onClick={() => setRentalType('monthly')}
                className={`py-2 rounded text-sm font-medium transition ${rentalType === 'monthly' ? 'bg-primary text-white' : 'text-gray-text'}`}>
                Monthly
              </button>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <label className="border border-gray-border rounded-lg p-2.5 hover:border-primary transition cursor-pointer">
                <div className="text-xs text-gray-text mb-0.5">Pick up date</div>
                <input type="datetime-local" value={pickUpDate}
                  onChange={(e) => setPickUpDate(e.target.value)}
                  className="text-sm font-medium w-full outline-none bg-transparent" />
              </label>
              <label className="border border-gray-border rounded-lg p-2.5 hover:border-primary transition cursor-pointer">
                <div className="text-xs text-gray-text mb-0.5">Drop off date</div>
                <input type="datetime-local" value={dropOffDate}
                  onChange={(e) => setDropOffDate(e.target.value)}
                  min={pickUpDate}
                  className="text-sm font-medium w-full outline-none bg-transparent" />
              </label>
            </div>

            {/* Location */}
            <label className="block border border-gray-border rounded-lg p-2.5 mb-4 hover:border-primary transition cursor-pointer">
              <div className="text-xs text-gray-text mb-0.5">Pick up location</div>
              <input type="text" value={pickUpLocation}
                onChange={(e) => setPickUpLocation(e.target.value)}
                placeholder={car.address || 'Dubai'}
                className="text-sm font-medium w-full outline-none bg-transparent" />
            </label>

            {/* Total */}
            <div className="flex justify-between items-start py-3 border-t border-gray-border">
              <div>
                <div className="font-semibold">Total <span className="text-xs text-gray-text">VAT incl.</span></div>
                <div className="text-xs text-gray-text mt-0.5">Mileage limit ({days} day{days > 1 ? 's' : ''}): {(car.mileageLimit || 250) * days} km</div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold">{car.currency} {price}</div>
              </div>
            </div>

            {car.freeCancellation && (
              <div className="text-xs text-primary mb-3 flex items-center gap-1">
                <CheckCircle2 size={14} /> Free cancellation before January 19
              </div>
            )}

            {/* Payment */}
            <div className="mb-4">
              <div className="text-xs text-gray-text mb-2">Payment methods</div>
              <div className="flex gap-2">
                {['💳', '💳', '₮', '₿'].map((p, i) => (
                  <div key={i} className="w-10 h-7 bg-gray-bg rounded border border-gray-border flex items-center justify-center text-xs">{p}</div>
                ))}
              </div>
            </div>

            {car.bookingProcess === 'phone' ? (
              <div className="grid grid-cols-2 gap-2">
                <a href={`tel:${car.contactPhone || company?.phone || ''}`}
                  className="flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition">
                  📞 Call now
                </a>
                <a href={`https://wa.me/${(car.contactWhatsapp || company?.whatsapp || '').replace(/[^0-9]/g, '')}`}
                  target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 border-2 border-primary text-primary hover:bg-primary-light py-3 rounded-lg font-semibold transition">
                  💬 WhatsApp
                </a>
              </div>
            ) : (
              <Link
                href={`/booking/${car.slug}?pickUp=${encodeURIComponent(pickUpDate)}&dropOff=${encodeURIComponent(dropOffDate)}&location=${encodeURIComponent(pickUpLocation || car.address || 'Dubai')}&type=${rentalType}`}
                className="w-full block text-center bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition">
                Book Now
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Overview — Company card */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">Overview</h2>
        <Link href={`/company/${company.slug}`}
          className="block bg-white border border-gray-border rounded-xl p-4 hover:shadow-card transition">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-bg rounded-lg flex items-center justify-center">
              {company.logo ? <img src={IMG(company.logo)} alt="" className="w-full h-full object-contain p-2" /> : <span className="text-xs">LOGO</span>}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{company.name || 'Company'}</span>
                {company.isVerified && <CheckCircle2 className="text-primary" size={16} />}
                <span className="text-xs text-gray-text">Company</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm font-semibold">{company.rating?.toFixed(1) || '0.0'}</span>
                <div className="flex text-primary text-sm">★★★★★</div>
                <span className="text-xs text-gray-text">({company.reviewsCount || 0})</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-text">
                {company.website && <span className="flex items-center gap-1"><Globe size={14} /> Website</span>}
                {company.phone && <span className="flex items-center gap-1"><Phone size={14} /> {company.phone}</span>}
                {company.whatsapp && <span className="flex items-center gap-1"><MessageCircle size={14} /> {company.whatsapp}</span>}
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* Features */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">Features</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-white border border-gray-border rounded-xl p-5">
          {[
            { icon: Calendar, label: 'Year', value: car.year },
            { icon: Settings2, label: 'Transmission', value: car.transmission },
            { icon: Info, label: 'Body type', value: car.bodyType },
            { icon: Fuel, label: 'Engine', value: car.engine },
            { icon: Users, label: 'Seats', value: car.seats },
            { icon: Info, label: 'Horse power', value: car.horsePower ? `${car.horsePower} hp` : '-' }
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="flex items-center gap-3">
                <Icon className="text-primary" size={20} />
                <div>
                  <div className="text-xs text-gray-text">{f.label}</div>
                  <div className="text-sm font-semibold">{f.value || '-'}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed description */}
      {car.detailedDescription && (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">Detailed description</h2>
          <div className={`text-sm text-gray-text leading-relaxed ${!showFullDesc && 'line-clamp-2'}`}>
            {car.detailedDescription}
          </div>
          <button onClick={() => setShowFullDesc(!showFullDesc)} className="text-primary text-sm mt-2 hover:underline">
            {showFullDesc ? 'Show less' : 'Show more'}
          </button>
        </section>
      )}

      {/* Rental terms */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-3">Rental terms</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center gap-2 bg-white border border-gray-border rounded-lg p-3">
            <Shield className="text-primary" size={18} />
            <span className="text-sm">{car.noDeposit ? 'No deposit' : 'Deposit talab qilinadi'}</span>
          </div>
          <div className="flex items-center gap-2 bg-white border border-gray-border rounded-lg p-3">
            <CheckCircle2 className="text-primary" size={18} />
            <span className="text-sm">{car.freeCancellation ? 'Free cancellation' : 'Bekor qilish to\'lovli'}</span>
          </div>
        </div>
      </section>

      {/* Limits and restrictions */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-3">Limits and restrictions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-white border border-gray-border rounded-xl p-5">
          <div className="flex items-start gap-2">
            <Info className="text-gray-text mt-0.5" size={16} />
            <div>
              <div className="text-sm font-semibold">{car.minimumRentalDays} day</div>
              <div className="text-xs text-gray-text">Minimum rental</div>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Info className="text-gray-text mt-0.5" size={16} />
            <div>
              <div className="text-sm font-semibold">{car.minDriverAge} y.o.</div>
              <div className="text-xs text-gray-text">Minimum driver's age</div>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Info className="text-gray-text mt-0.5" size={16} />
            <div>
              <div className="text-sm font-semibold">{car.mileageLimit} km</div>
              <div className="text-xs text-gray-text">Mileage</div>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Info className="text-gray-text mt-0.5" size={16} />
            <div>
              <div className="text-sm font-semibold">AED {car.overlimitCharge} per extra km</div>
              <div className="text-xs text-gray-text">Mileage overlimit charge</div>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      {car.address && (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">Location</h2>
          <div className="text-sm text-gray-text mb-3 flex items-start gap-2">
            <MapPin size={16} className="text-primary mt-0.5" />
            <span>{car.address}</span>
          </div>
          <div className="bg-gray-100 h-80 rounded-xl overflow-hidden">
            {car.latitude && car.longitude ? (
              <iframe
                src={`https://maps.google.com/maps?q=${car.latitude},${car.longitude}&z=15&output=embed`}
                width="100%" height="100%" style={{ border: 0 }} loading="lazy"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-text">
                Xarita mavjud emas
              </div>
            )}
          </div>
        </section>
      )}

      {/* More offers */}
      {relatedCars && relatedCars.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">More offers from "{company.name}"</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedCars.map(c => <CarCard key={c._id} car={c} />)}
          </div>
        </section>
      )}

      {/* Reviews summary - Figma to'liq dizayn */}
      <section className="border-t border-gray-border pt-8 mb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Reviews</h2>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-text">All reviews ({car.reviewsCount || 0})</span>
            <Link href={`/reviews/new?car=${car._id}`}
              className="bg-dark hover:bg-gray-800 text-white text-sm px-4 py-2 rounded-lg flex items-center gap-1.5">
              ✍️ Write a review
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-gray-bg/50 rounded-xl p-6">
          {/* 0.0 katta + ratingbar */}
          <div className="flex gap-6 lg:border-r lg:border-gray-border lg:pr-6">
            <div className="text-center">
              <div className="text-5xl font-bold mb-1">{(car.rating || 0).toFixed(1)}</div>
              <div className="text-sm text-gray-text mb-2">{ratingLabel(car.rating)}</div>
              <div className="inline-flex bg-red-500 w-9 h-9 rounded-full items-center justify-center">
                <Star className="text-white fill-white" size={18} />
              </div>
            </div>
            <div className="flex-1 space-y-1.5">
              {[5, 4, 3, 2, 1].map(n => {
                const count = car.ratingBreakdown?.[['','one','two','three','four','five'][n]] || 0;
                const total = car.reviewsCount || 1;
                const pct = (count / total) * 100;
                return (
                  <div key={n} className="flex items-center gap-2 text-xs">
                    <span className="w-3">{n}</span>
                    <Star size={11} className="text-primary fill-primary" />
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }}></div>
                    </div>
                    <span className="text-gray-text w-4 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed ratings */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-4">
            {[
              { label: 'Value for money', value: car.detailedRatings?.valueForMoney || 0 },
              { label: 'Communication', value: car.detailedRatings?.communication || 0 },
              { label: 'Quality of service', value: car.detailedRatings?.qualityOfService || 0 }
            ].map((d, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm">{d.label}</span>
                  <span className="text-sm font-semibold">{d.value.toFixed(1)}</span>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${(d.value / 5) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* You might like - 4 ta avtomobil */}
      <YouMightLike currentCarId={car._id} city={car.city} />

      {/* FAQ */}
      <FAQ />
    </div>
  );
}

// Helper: rating label
function ratingLabel(rating) {
  if (!rating) return 'Very Poor';
  if (rating >= 4.5) return 'Excellent';
  if (rating >= 3.5) return 'Good';
  if (rating >= 2.5) return 'Average';
  if (rating >= 1.5) return 'Poor';
  return 'Very Poor';
}

// You might like component
function YouMightLike({ currentCarId, city }) {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    api.get(`/cars?limit=4`)
      .then(res => {
        const filtered = (res.data.cars || []).filter(c => c._id !== currentCarId).slice(0, 4);
        setCars(filtered);
      })
      .catch(() => setCars([]));
  }, [currentCarId]);

  if (cars.length === 0) return null;

  return (
    <section className="border-t border-gray-border pt-8">
      <h2 className="text-xl md:text-2xl font-bold mb-5">You might like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cars.map(c => <CarCard key={c._id} car={c} />)}
      </div>
    </section>
  );
}
