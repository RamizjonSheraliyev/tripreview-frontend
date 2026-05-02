'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Settings, ChevronRight, Star, CheckCircle2, Heart, Building2, ArrowRight } from 'lucide-react';
import api, { IMG } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState({ reviews: [], wishlist: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) { router.push('/login'); return; }
    if (!user) return;
    api.get('/users/profile')
      .then(res => setData({ reviews: res.data.reviews || [], wishlist: res.data.wishlist || [] }))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user, authLoading]);

  if (authLoading || !user) return null;
  const isBusiness = user.role === 'business' || user.role === 'admin';

  return (
    <div className="bg-primary-light/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-sm text-gray-text mb-4">Profile</div>

        <div className="flex items-start justify-between gap-4 mb-8 flex-wrap">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-1">My profile</h1>
            <p className="text-sm text-gray-text">Manage your profile, reviews, and preferences</p>
          </div>
          <div className="flex gap-2">
            <Link href="/reviews/new"
              className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-lg text-sm font-medium transition">
              Add review <Plus size={16} />
            </Link>
            <Link href="/settings"
              className="flex items-center gap-2 bg-white border border-gray-border px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-bg transition">
              Settings <Settings size={16} />
            </Link>
          </div>
        </div>

        {/* Business banner — agar business role bo'lsa */}
        {isBusiness && (
          <Link href="/business/dashboard"
            className="block mb-6 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl p-5 hover:shadow-lg transition group">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Building2 size={24} />
                </div>
                <div>
                  <div className="font-bold text-lg">Business Dashboard</div>
                  <div className="text-sm text-white/90">Manage your business: leads, reviews, listings</div>
                </div>
              </div>
              <ArrowRight className="group-hover:translate-x-1 transition" size={22} />
            </div>
          </Link>
        )}

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Reviews */}
          <div className="lg:col-span-3 bg-white border border-gray-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg">Reviews</h2>
              <Link href="/reviews" className="text-sm text-primary hover:underline flex items-center gap-1">
                View all <ChevronRight size={14} />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-16 skeleton"></div>)}</div>
            ) : data.reviews.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-2">✍️</div>
                <p className="text-gray-text text-sm">Hali sharhlar yo'q</p>
                <Link href="/reviews/new" className="inline-block mt-3 text-primary hover:underline text-sm">
                  Birinchi sharhni yozish
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-border">
                {data.reviews.map((r) => {
                  const target = r.car || r.company || {};
                  const image = r.car?.mainImage || r.company?.logo;
                  const isCompany = !r.car;
                  return (
                    <Link key={r._id} href={r.car ? `/cars/${r.car.slug}` : `/companies/${r.company?.slug}`}
                      className="flex items-center gap-3 py-3 hover:bg-gray-bg/40 rounded-lg px-2 -mx-2 transition">
                      <div className="w-12 h-12 bg-gray-bg rounded-lg overflow-hidden flex-shrink-0">
                        {image && <img src={IMG(image)} alt="" className="w-full h-full object-cover" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 flex-wrap">
                          <span className="font-semibold text-sm truncate">{isCompany ? 'Company name' : 'Listing name'}</span>
                          {isCompany && r.company?.isVerified && <CheckCircle2 className="text-primary" size={14} />}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-text">
                          <span className="font-semibold text-dark">{target.rating?.toFixed(1) || '4.8'}</span>
                          <div className="flex text-primary">★★★★★</div>
                          <span>({target.reviewsCount || 106})</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-lg">{r.overallRating?.toFixed(1) || '0.0'}</span>
                        <Star className="text-primary fill-primary" size={16} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Wishlist */}
          <div className="lg:col-span-2 bg-white border border-gray-border rounded-xl p-5">
            <div className="mb-4">
              <h2 className="font-bold text-lg">Wishlist</h2>
              <p className="text-xs text-gray-text">{data.wishlist.length} saved</p>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 gap-2">{[1,2,3,4].map(i => <div key={i} className="aspect-square skeleton"></div>)}</div>
            ) : data.wishlist.length === 0 ? (
              <div className="text-center py-10">
                <Heart className="mx-auto text-gray-text mb-2" size={32} />
                <p className="text-sm text-gray-text">Wishlist bo'sh</p>
                <Link href="/cars" className="inline-block mt-2 text-primary hover:underline text-sm">
                  Avtomobil tanlash
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {data.wishlist.slice(0, 4).map((car) => (
                  <Link key={car._id} href={`/cars/${car.slug}`}
                    className="aspect-square bg-gray-bg rounded-lg overflow-hidden block relative group">
                    {car.mainImage ? (
                      <img src={IMG(car.mainImage)} alt={car.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-text">🚗</div>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
