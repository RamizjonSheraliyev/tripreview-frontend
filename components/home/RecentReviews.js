'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Star } from 'lucide-react';
import api, { IMG } from '../../lib/api';

export default function RecentReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reviews?limit=8')
      .then(res => setReviews(res.data.reviews || []))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, []);

  // Agar review bo'lmasa, demo ma'lumotlar
  const items = reviews.length > 0 ? reviews : Array.from({ length: 4 }).map((_, i) => ({
    _id: 'demo-' + i,
    user: { firstName: 'Olivia', lastName: 'Rhye' },
    overallRating: 5,
    body: 'Brian at safeeds was helpful in finding me a carrier to ship my car from Massachusetts to New York. Driver was very nice and although the pickup/delivery was 2 days...',
    company: { name: 'Dollar Car Rental', slug: 'dollar-car-rental', logo: '' },
    car: null,
    isDemo: true
  }));

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold">Recent reviews</h2>
        <Link href="/reviews" className="flex items-center gap-1 text-sm text-primary hover:underline">
          Read more <ChevronRight size={14} />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="h-44 skeleton rounded-xl"></div>)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((r) => {
            const targetUrl = r.car
              ? `/cars/${r.car.slug}`
              : r.company
              ? `/company/${r.company.slug}`
              : '#';
            const targetName = r.car?.title || r.company?.name || 'Service';

            return (
              <Link key={r._id} href={r.isDemo ? '#' : targetUrl}
                className="bg-white border border-gray-border rounded-xl p-4 hover:shadow-card transition">
                {/* Author */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-primary-light text-primary flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {r.user?.firstName?.[0] || 'U'}
                  </div>
                  <span className="text-sm font-medium">{r.user?.firstName} {r.user?.lastName}</span>
                </div>

                {/* Stars */}
                <div className="flex text-primary mb-2 text-sm">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className={i < (r.overallRating || 0) ? 'fill-primary' : ''} />
                  ))}
                </div>

                {r.title && <div className="font-semibold text-sm mb-1 line-clamp-1">{r.title}</div>}

                {/* Text */}
                <p className="text-sm text-gray-text line-clamp-3 mb-3">{r.body}</p>

                {/* Company */}
                <div className="text-xs text-gray-text border-t border-gray-border pt-2 truncate">
                  ⭐ {targetName}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
