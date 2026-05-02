'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2, Globe, Phone, MessageCircle, ChevronRight, ChevronLeft,
  Star, ExternalLink, ThumbsUp
} from 'lucide-react';
import api, { IMG } from '../../../lib/api';
import CarCard from '../../../components/cars/CarCard';
import FAQ from '../../../components/home/FAQ';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function CompanyDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [locStart, setLocStart] = useState(0);
  const [carStart, setCarStart] = useState(0);
  const [sortBy, setSortBy] = useState('Most Recent');

  useEffect(() => {
    if (!slug) return;
    api.get(`/companies/${slug}`)
      .then(res => setData(res.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-12 text-gray-text">Yuklanmoqda...</div>;
  if (!data?.company) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-2">Kompaniya topilmadi</h2>
        <Link href="/" className="text-primary hover:underline">← Bosh sahifaga</Link>
      </div>
    );
  }

  const { company, cars = [], reviews = [] } = data;

  const rb = company.ratingBreakdown || { five: 0, four: 0, three: 0, two: 0, one: 0 };
  const total = (rb.five + rb.four + rb.three + rb.two + rb.one) || 1;
  const ratingRows = [
    { stars: 5, count: rb.five },
    { stars: 4, count: rb.four },
    { stars: 3, count: rb.three },
    { stars: 2, count: rb.two },
    { stars: 1, count: rb.one }
  ];
  const dr = company.detailedRatings || { valueForMoney: 5, communication: 5, qualityOfService: 5 };

  // Reviewlardan chiqgan rasmlar
  const reviewPhotos = reviews?.flatMap(r => r.images || []).filter(Boolean) || [];

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6">

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Chap kolonka */}
          <div className="lg:col-span-2 space-y-6">

            {/* Header card */}
            <div className="bg-white border border-gray-border rounded-xl p-5">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gray-bg rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {company.logo ? (
                    <img src={IMG(company.logo)} alt={company.name} className="max-w-full max-h-full object-contain" />
                  ) : (
                    <span className="text-lg font-bold">{company.name?.[0]}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-xl font-bold">{company.name}</h1>
                    {company.isVerified && (
                      <span className="inline-flex items-center gap-1 text-xs bg-primary-light text-primary px-2 py-0.5 rounded-full">
                        <CheckCircle2 size={12} /> Verified
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-semibold">{company.rating?.toFixed(1) || '5.0'}</span>
                    <div className="flex text-primary text-sm">★★★★★</div>
                    <span className="text-xs text-gray-text">({company.reviewsCount || 1})</span>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="flex flex-wrap gap-3">
                {company.website && (
                  <a href={company.website.startsWith('http') ? company.website : `http://${company.website}`}
                    target="_blank" rel="noreferrer"
                    className="flex items-center gap-1.5 text-sm border border-gray-border px-3 py-1.5 rounded-lg hover:border-primary hover:text-primary transition">
                    <Globe size={14} /> {company.website?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </a>
                )}
                {company.phone && (
                  <a href={`tel:${company.phone}`}
                    className="flex items-center gap-1.5 text-sm border border-gray-border px-3 py-1.5 rounded-lg hover:border-primary hover:text-primary transition">
                    <Phone size={14} /> {company.phone}
                  </a>
                )}
                {company.whatsapp && (
                  <a href={`https://wa.me/${company.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"
                    className="flex items-center gap-1.5 text-sm border border-gray-border px-3 py-1.5 rounded-lg hover:border-primary hover:text-primary transition">
                    <MessageCircle size={14} /> {company.whatsapp}
                  </a>
                )}
              </div>
            </div>

            {/* Description */}
            {company.description && (
              <div className="bg-white border border-gray-border rounded-xl p-5">
                <h2 className="font-bold mb-3">Detailed description</h2>
                <p className={`text-sm text-gray-text leading-relaxed whitespace-pre-line ${!showFullDesc && 'line-clamp-3'}`}>
                  {company.description}
                </p>
                {company.description.length > 200 && (
                  <button onClick={() => setShowFullDesc(!showFullDesc)}
                    className="mt-2 text-sm border border-gray-border rounded-lg px-3 py-1 hover:bg-gray-bg">
                    {showFullDesc ? 'Show less' : 'Show more'}
                  </button>
                )}
              </div>
            )}

            {/* Locations carousel */}
            {company.locations?.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-bold">Locations</h2>
                  {company.locations.length > 3 && (
                    <div className="flex gap-1">
                      <button onClick={() => setLocStart(Math.max(0, locStart - 1))} disabled={locStart === 0}
                        className="w-8 h-8 border border-gray-border rounded-full flex items-center justify-center hover:bg-gray-bg disabled:opacity-40">
                        <ChevronLeft size={16} />
                      </button>
                      <button onClick={() => setLocStart(Math.min(company.locations.length - 3, locStart + 1))} disabled={locStart >= company.locations.length - 3}
                        className="w-8 h-8 border border-gray-border rounded-full flex items-center justify-center hover:bg-gray-bg disabled:opacity-40">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {company.locations.slice(locStart, locStart + 3).map((loc, i) => (
                    <div key={i} className="bg-white border border-gray-border rounded-xl overflow-hidden">
                      <div className="aspect-[4/3] bg-gray-100 relative">
                        {loc.latitude && loc.longitude ? (
                          <iframe
                            src={`https://maps.google.com/maps?q=${loc.latitude},${loc.longitude}&z=14&output=embed`}
                            width="100%" height="100%" style={{ border: 0 }} loading="lazy" />
                        ) : (
                          <iframe
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(loc.address || 'Dubai UAE')}&z=12&output=embed`}
                            width="100%" height="100%" style={{ border: 0 }} loading="lazy" />
                        )}
                        {loc.latitude && (
                          <a href={`https://maps.google.com/?q=${loc.latitude},${loc.longitude}`} target="_blank" rel="noreferrer"
                            className="absolute top-2 left-2 bg-white px-2 py-1 rounded text-xs flex items-center gap-1 hover:bg-gray-bg">
                            Open in Maps <ExternalLink size={10} />
                          </a>
                        )}
                      </div>
                      <div className="p-3 text-xs text-gray-text">{loc.address || 'Dubai, United Arab Emirates'}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* All offers */}
            {cars.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-bold">All offers from "{company.name}"</h2>
                  {cars.length > 4 && (
                    <div className="flex gap-1">
                      <button onClick={() => setCarStart(Math.max(0, carStart - 1))} disabled={carStart === 0}
                        className="w-8 h-8 border border-gray-border rounded-full flex items-center justify-center hover:bg-gray-bg disabled:opacity-40">
                        <ChevronLeft size={16} />
                      </button>
                      <button onClick={() => setCarStart(Math.min(cars.length - 4, carStart + 1))} disabled={carStart >= cars.length - 4}
                        className="w-8 h-8 border border-gray-border rounded-full flex items-center justify-center hover:bg-gray-bg disabled:opacity-40">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {cars.slice(carStart, carStart + 4).map(car => <CarCard key={car._id} car={car} />)}
                </div>
              </div>
            )}
          </div>

          {/* O'ng kolonka — sticky */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              {/* Rating big card */}
              <div className="bg-white border border-gray-border rounded-xl p-5">
                <div className="flex items-start gap-4 mb-3">
                  <div className="text-center">
                    <div className="text-4xl font-bold">{company.rating?.toFixed(1) || '5.0'}</div>
                    <div className="text-xs text-primary font-medium">Excellent</div>
                  </div>
                  <div className="flex-1 space-y-1">
                    {ratingRows.map(row => (
                      <div key={row.stars} className="flex items-center gap-2 text-xs">
                        <span className="w-3">{row.stars}</span>
                        <Star size={10} className="text-primary fill-primary" />
                        <div className="flex-1 h-1.5 bg-gray-bg rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${(row.count / total) * 100}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-text border-t border-gray-border pt-3">
                  <span>{company.reviewsCount || 1} reviews</span>
                  <div className="flex text-primary">★★★★★</div>
                </div>
              </div>

              {/* Working hours */}
              {company.workingHours?.length > 0 && (
                <div className="bg-white border border-gray-border rounded-xl p-5">
                  <h3 className="font-bold mb-3">Working hours</h3>
                  <div className="space-y-2">
                    {days.map(day => {
                      const wh = company.workingHours?.find(h => h.day === day);
                      return (
                        <div key={day} className="flex items-center justify-between text-sm">
                          <span>{day}</span>
                          <span className={wh?.isOpen ? 'text-gray-text' : 'text-red-500'}>
                            {wh?.isOpen ? `${wh.from} - ${wh.to}` : 'Closed'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reviews summary section (kulrang fon) */}
        <div className="bg-gray-bg/40 -mx-4 px-4 py-10 mb-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <h2 className="text-xl font-bold">Reviews</h2>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-text">All reviews ({reviews.length || 1})</span>
                <Link href={`/reviews/new?company=${slug}`}
                  className="flex items-center gap-1.5 bg-dark text-white text-sm px-3 py-1.5 rounded-lg hover:bg-gray-800 transition">
                  ✏️ Write a review
                </Link>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Chap: rating breakdown */}
              <div className="flex items-start gap-5">
                <div className="text-center flex-shrink-0">
                  <div className="text-4xl font-bold">{company.rating?.toFixed(1) || '5.0'}</div>
                  <div className="text-xs text-primary font-medium">Excellent</div>
                  <div className="flex text-primary mt-1 text-sm">★★★★★</div>
                </div>
                <div className="flex-1 space-y-1.5">
                  {ratingRows.map(row => (
                    <div key={row.stars} className="flex items-center gap-2 text-xs">
                      <span className="w-3 font-medium">{row.stars}</span>
                      <Star size={10} className="text-primary fill-primary" />
                      <div className="flex-1 h-1.5 bg-white rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${(row.count / total) * 100}%` }}></div>
                      </div>
                      <span className="w-6 text-right text-gray-text">{row.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* O'ng: detailed ratings */}
              <div className="space-y-3">
                {[
                  { label: 'Value for money', val: dr.valueForMoney },
                  { label: 'Communication', val: dr.communication },
                  { label: 'Quality of service', val: dr.qualityOfService }
                ].map((d, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-text">{d.label}</span>
                      <span className="font-semibold">{d.val?.toFixed(1) || '5.0'}</span>
                    </div>
                    <div className="h-1.5 bg-white rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${(d.val / 5) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Traveller photos */}
        {reviewPhotos.length > 0 && (
          <div className="mb-10">
            <h2 className="text-lg font-bold mb-4">Traveller photos ({reviewPhotos.length})</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
              {reviewPhotos.slice(0, 12).map((photo, i) => (
                <div key={i} className="aspect-square bg-gray-bg rounded-lg overflow-hidden">
                  <img src={IMG(photo)} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews list */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-text">Sort by:</span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border-0 bg-transparent outline-none cursor-pointer font-medium">
              <option>Most Recent</option>
              <option>Highest Rating</option>
              <option>Lowest Rating</option>
            </select>
          </div>

          <div className="space-y-4">
            {reviews.length === 0 ? (
              <div className="text-center py-10 border border-gray-border rounded-xl">
                <p className="text-gray-text text-sm">Hozircha sharhlar yo'q</p>
              </div>
            ) : (
              reviews.map(review => (
                <div key={review._id} className="border border-gray-border rounded-xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-primary-light text-primary flex items-center justify-center font-bold text-sm">
                        {review.user?.firstName?.[0] || 'U'}
                      </div>
                      <div className="font-semibold text-sm">
                        {review.user?.firstName} {review.user?.lastName}
                      </div>
                    </div>
                    <button className="flex items-center gap-1 text-xs text-gray-text">
                      <ThumbsUp size={12} /> {review.helpful || 1}
                    </button>
                  </div>

                  <div className="flex text-primary text-sm mb-2">{'★'.repeat(review.overallRating || 5)}</div>

                  {review.title && <h3 className="font-bold mb-1">{review.title}</h3>}
                  <p className="text-sm text-gray-text leading-relaxed mb-3">{review.body}</p>

                  {review.images?.length > 0 && (
                    <div className="flex gap-2 mb-3">
                      {review.images.slice(0, 4).map((img, i) => (
                        <div key={i} className="w-20 h-20 rounded-lg overflow-hidden bg-gray-bg">
                          <img src={IMG(img)} alt="" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="text-xs text-gray-text">
                    Written {new Date(review.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* You might like (boshqa kompaniyalar) */}
        <div>
          <h2 className="text-lg font-bold mb-4">You might like</h2>
          <YouMightLike currentSlug={slug} />
        </div>
      </div>
      <FAQ />
    </div>
  );
}

function YouMightLike({ currentSlug }) {
  const [companies, setCompanies] = useState([]);
  useEffect(() => {
    api.get('/companies?limit=4&verified=true')
      .then(res => setCompanies((res.data.companies || []).filter(c => c.slug !== currentSlug).slice(0, 4)))
      .catch(() => setCompanies([]));
  }, [currentSlug]);

  if (!companies.length) return null;
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {companies.map(c => (
        <Link key={c._id} href={`/company/${c.slug}`}
          className="bg-white border border-gray-border rounded-xl p-4 text-center hover:shadow-card transition group">
          <div className="h-10 flex items-center justify-center mb-2">
            {c.logo ? (
              <img src={IMG(c.logo)} alt="" className="max-h-10 object-contain" />
            ) : (
              <span className="text-base font-bold text-gray-text">{c.name?.[0]}</span>
            )}
          </div>
          <div className="font-semibold text-sm flex items-center justify-center gap-1">
            {c.name}
            {c.isVerified && <CheckCircle2 className="text-primary" size={12} />}
          </div>
          <div className="flex items-center justify-center gap-1 text-xs mt-1">
            <span className="font-semibold">{c.rating?.toFixed(1) || '0.0'}</span>
            <div className="flex text-primary">★★★★★</div>
            <span className="text-gray-text">({c.reviewsCount || 0})</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
