'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronRight, ChevronLeft, Heart, Star, CheckCircle2, Home, Car, Ship, MapPin, Plane, Hotel } from 'lucide-react';
import api, { IMG } from '../../lib/api';

// ============ Activities in Dubai (shared card layout) ============
export function ActivitiesSection() {
  const items = Array.from({ length: 4 }).map((_, i) => ({
    _id: `a${i}`,
    slug: `#`,
    mainImage: `https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80`,
    title: 'Learn to bake French macarons in a kitchen',
    rating: 4.8, reviewsCount: 106,
    dailyPrice: 352, currency: 'AED',
    isBestPrice: true, isFeatured: true
  }));

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Activities in Dubai</h2>
          <p className="text-sm text-gray-text">More things to do in Dubai</p>
        </div>
        <Link href="#" className="flex items-center gap-1 text-sm text-primary hover:underline">
          Explore all <ChevronRight size={16} />
        </Link>
      </div>
      <HorizontalScroller items={items} renderItem={(item) => <MiniCard item={item} label="per day" button="Book Now" />} />
    </section>
  );
}

// ============ Where to Stay ============
export function WhereToStay() {
  const items = Array.from({ length: 4 }).map((_, i) => ({
    _id: `s${i}`,
    slug: '#',
    mainImage: `https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80`,
    title: '1 bedroom - 1 bed\nEntire rental unit in Dubai, United Arab Emirates',
    rating: 4.8, reviewsCount: 106,
    dailyPrice: 352, currency: 'AED',
    isBestPrice: true, isFeatured: true
  }));

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Where to Stay in Dubai</h2>
          <p className="text-sm text-gray-text">More things to do in Dubai</p>
        </div>
        <Link href="#" className="flex items-center gap-1 text-sm text-primary hover:underline">
          Explore all <ChevronRight size={16} />
        </Link>
      </div>
      <HorizontalScroller items={items} renderItem={(item) => <MiniCard item={item} label="for 5 nights" button="Book Now" />} />
    </section>
  );
}

function MiniCard({ item, label, button }) {
  const lines = (item.title || '').split('\n');
  return (
    <div className="bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-card-hover transition group">
      <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
        {item.isBestPrice && (
          <span className="absolute top-3 left-3 bg-primary text-white text-xs font-medium px-3 py-1 rounded-full z-10">📦 Best price</span>
        )}
        <button className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center z-10 hover:scale-110 transition">
          <Heart size={18} className="text-gray-400" />
        </button>
        <img src={item.mainImage} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-4">
        {lines.length > 1 && <div className="text-xs text-gray-text mb-1">{lines[0]}</div>}
        <h3 className="font-semibold text-sm line-clamp-2 mb-2">{lines[lines.length - 1]}</h3>
        <div className="flex items-center gap-1 mb-3 text-xs">
          <span className="font-semibold">{item.rating}</span>
          <div className="flex text-primary">★★★★★</div>
          <span className="text-gray-text">({item.reviewsCount})</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="font-bold">{item.currency} {item.dailyPrice}</span>
            <span className="text-xs text-gray-text"> {label}</span>
          </div>
          {item.isFeatured && <span className="text-xs text-primary">🏆 Featured</span>}
        </div>
        <div className="bg-primary hover:bg-primary-dark text-white text-center py-2 rounded-lg text-sm font-medium cursor-pointer">{button}</div>
      </div>
    </div>
  );
}

function HorizontalScroller({ items, renderItem }) {
  return (
    <div className="relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((item, i) => <div key={item._id || i}>{renderItem(item)}</div>)}
      </div>
    </div>
  );
}

// ============ Recent Reviews ============
export function RecentReviews() {
  const reviews = Array.from({ length: 8 }).map((_, i) => ({
    _id: `r${i}`,
    user: { firstName: 'Olivia', lastName: 'Rhye', avatar: 'https://i.pravatar.cc/40?img=1' },
    rating: 5,
    text: '"Brian at safeeds was helpful in finding me a carrier to ship my car from Massachusetts to New York. Driver was very nice and although the pickup/delivery was 2 days..."',
    company: 'Dollar Car Rental',
    domain: 'dollar.com'
  }));

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-2xl md:text-3xl font-bold">Recent reviews</h2>
        <Link href="#" className="flex items-center gap-1 text-sm text-primary hover:underline">
          Read more <ChevronRight size={16} />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reviews.map((r) => (
          <div key={r._id} className="bg-white border border-gray-border rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <img src={r.user.avatar} alt="" className="w-8 h-8 rounded-full" />
              <div>
                <div className="font-semibold text-xs">{r.user.firstName} {r.user.lastName}</div>
                <div className="flex text-primary text-xs">★★★★★</div>
              </div>
            </div>
            <p className="text-xs text-gray-text line-clamp-4 mb-3 leading-relaxed">{r.text}</p>
            <div className="flex items-center gap-2 pt-2 border-t border-gray-border">
              <div className="w-8 h-8 bg-red-50 text-red-500 rounded flex items-center justify-center text-[10px] font-bold">dollar.</div>
              <div>
                <div className="text-xs font-semibold">{r.company}</div>
                <div className="text-[10px] text-gray-text">{r.domain}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============ Top Rated Companies (tabs) ============
export function TopRatedCompanies() {
  const tabs = [
    { key: 'all', label: 'View All', icon: HomeIcon },
    { key: 'cars', label: 'Car rent', icon: Car },
    { key: 'yachts', label: 'Yacht rent', icon: Ship },
    { key: 'activities', label: 'Things to do', icon: SearchIcon },
    { key: 'transfer', label: 'Airport Transfer', icon: Plane },
    { key: 'stays', label: 'Stays', icon: Hotel }
  ];
  const [active, setActive] = useState('all');
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useState(null);

  useEffect(() => {
    const params = new URLSearchParams({ limit: 20, verified: 'true' });
    const areaMap = { cars: 'Car rental', yachts: 'Yacht rental', activities: 'Things to do',
      transfer: 'Airport Transfer', stays: 'Stays' };
    if (areaMap[active]) params.append('businessArea', areaMap[active]);

    setLoading(true);
    api.get(`/companies?${params}`)
      .then(res => setCompanies(res.data.companies || []))
      .catch(() => setCompanies([]))
      .finally(() => setLoading(false));
  }, [active]);

  // Hech qanday verified akkount yo'q bo'lsa - umuman ko'rsatmaslik
  if (!loading && companies.length === 0 && active === 'all') return null;

  const scroll = (dir) => {
    const el = document.getElementById('top-rated-scroll');
    if (el) el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Explore Top Rated Companies</h2>

      {/* Tabs - Figma pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-2">
        {tabs.map((t) => {
          const isActive = active === t.key;
          return (
            <button key={t.key} onClick={() => setActive(t.key)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition flex-shrink-0 ${
                isActive
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-dark border border-gray-border hover:bg-gray-bg'
              }`}>
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Companies - horizontal scroll */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[1,2,3,4,5].map(i => <div key={i} className="h-56 skeleton rounded-xl"></div>)}
        </div>
      ) : companies.length === 0 ? (
        <div className="text-center py-10 text-gray-text text-sm">
          Bu kategoriyada hozircha kompaniyalar yo'q
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {companies.slice(0, 5).map((c) => (
            <Link key={c._id} href={`/company/${c.slug}`}
              className="bg-white border border-gray-border rounded-xl p-4 hover:shadow-card transition">
              {/* Logo */}
              <div className="h-12 flex items-center justify-center mb-3">
                {c.logo ? (
                  <img src={IMG(c.logo)} alt={c.name}
                    onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
                    className="max-h-12 object-contain" />
                ) : null}
                <div style={{ display: c.logo ? 'none' : 'block' }}
                  className="text-xl font-bold text-gray-text">
                  {c.name?.[0]?.toUpperCase() || 'C'}
                </div>
              </div>

              <div className="font-bold text-sm mb-0.5 truncate">{c.name}</div>
              <div className="text-xs text-gray-text mb-2 truncate">
                {c.website?.replace(/^https?:\/\//, '').replace(/\/$/, '') || '—'}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 text-xs">
                <span className="font-bold">{(c.rating || 0).toFixed(1)}</span>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => {
                    const filled = (c.rating || 0) >= i;
                    return (
                      <div key={i} className={`w-3.5 h-3.5 flex items-center justify-center rounded-sm ${
                        filled ? 'bg-primary' : 'bg-gray-200'
                      }`}>
                        <Star size={9} className="text-white fill-white" />
                      </div>
                    );
                  })}
                </div>
                <span className="text-gray-text">({c.reviewsCount || 0})</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

// Helper iconlar
function HomeIcon(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}
function SearchIcon(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.3-4.3"/>
    </svg>
  );
}

// ============ CTA Share Banner ============
export function CtaShareBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="bg-primary-light rounded-3xl overflow-hidden grid md:grid-cols-2 items-center">
        <div className="p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">Share your experience. Help others make the choice.</h3>
          <p className="text-sm text-gray-text mb-5">
            Help fellow travelers by sharing your honest feedback on Dubai's services at TripReview.
          </p>
          <Link href="/login" className="inline-flex items-center gap-2 bg-dark text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-900 transition">
            <span>↗</span> Login or Sign up
          </Link>
        </div>
        <div className="grid grid-cols-3 h-full min-h-[240px]">
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" alt="" className="w-full h-full object-cover" />
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" alt="" className="w-full h-full object-cover" />
          <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80" alt="" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}

// ============ Travel Articles ============
export function TravelArticles() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/posts?limit=4')
      .then(res => setPosts(res.data.posts || []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  // Agar postlar yo'q bo'lsa, placeholder
  const display = posts.length > 0 ? posts : Array.from({ length: 4 }).map((_, i) => ({
    _id: `p${i}`,
    slug: `getting-from-dubai-airport-to-your-hotel-every-transport-option-compared-2026`,
    title: 'Vista Unveils Enhanced XO Marketplace To Meet Rising Regional',
    excerpt: 'Vista Unveils Enhanced XO Marketplace To Meet Rising Regional Demand For Flexible Private Travel',
    coverImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&q=80',
    createdAt: '2026-11-10'
  }));

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Travel Articles</h2>
          <p className="text-sm text-gray-text">Read expert tips, tutorials and other useful information about trip in Dubai</p>
        </div>
        <Link href="/articles" className="flex items-center gap-1 text-sm text-primary hover:underline">
          Explore all <ChevronRight size={16} />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {display.map((p) => (
          <Link key={p._id} href={`/articles/${p.slug}`} className="group">
            <div className="aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden mb-3">
              <img src={p.coverImage?.startsWith('http') ? p.coverImage : IMG(p.coverImage)} alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="text-xs text-gray-text mb-1">
              {new Date(p.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
            </div>
            <h3 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-primary transition">{p.title}</h3>
            <p className="text-xs text-gray-text line-clamp-3">{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
