'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Star } from 'lucide-react';
import api, { IMG } from '../../lib/api';

export default function ReviewsListPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reviews?limit=50')
      .then(res => setReviews(res.data.reviews || []))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-2">All reviews</h1>
      <p className="text-sm text-gray-text mb-6">{reviews.length} ta sharh</p>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => <div key={i} className="h-44 skeleton rounded-xl"></div>)}
        </div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-20 text-gray-text">Hali sharhlar yo'q</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map(r => {
            const target = r.car
              ? { url: `/cars/${r.car.slug}`, name: r.car.title }
              : r.company
              ? { url: `/company/${r.company.slug}`, name: r.company.name }
              : { url: '#', name: 'Service' };

            return (
              <Link key={r._id} href={target.url}
                className="bg-white border border-gray-border rounded-xl p-5 hover:shadow-card transition">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-full bg-primary-light text-primary flex items-center justify-center font-bold text-sm">
                    {r.user?.firstName?.[0] || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm">{r.user?.firstName} {r.user?.lastName}</div>
                    <div className="text-xs text-gray-text">{new Date(r.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>

                <div className="flex text-primary text-sm mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className={i < (r.overallRating || 0) ? 'fill-primary' : ''} />
                  ))}
                </div>

                {r.title && <h3 className="font-bold text-sm mb-1 line-clamp-1">{r.title}</h3>}
                <p className="text-sm text-gray-text line-clamp-3 mb-3">{r.body}</p>

                {r.images?.length > 0 && (
                  <div className="flex gap-1 mb-2">
                    {r.images.slice(0, 4).map((img, i) => (
                      <div key={i} className="w-12 h-12 rounded overflow-hidden bg-gray-bg">
                        <img src={IMG(img)} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                <div className="text-xs text-gray-text border-t border-gray-border pt-2 truncate">
                  {target.name}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
