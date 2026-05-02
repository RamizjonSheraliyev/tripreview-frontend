'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Clock } from 'lucide-react';
import api, { IMG } from '../../lib/api';

export default function TravelArticles() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/posts?limit=4')
      .then(res => setPosts(res.data.posts || []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (d) => {
    if (!d) return '';
    const date = new Date(d);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Travel Articles</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1,2,3,4].map(i => (
            <div key={i} className="bg-white rounded-xl border border-gray-border overflow-hidden">
              <div className="aspect-[16/10] skeleton"></div>
              <div className="p-4 space-y-2">
                <div className="h-3 w-20 skeleton"></div>
                <div className="h-4 w-full skeleton"></div>
                <div className="h-4 w-3/4 skeleton"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (posts.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl md:text-3xl font-bold">Travel Articles</h2>
        <Link href="/articles" className="flex items-center gap-1 text-sm text-primary hover:underline">
          Explore all <ChevronRight size={14} />
        </Link>
      </div>
      <p className="text-sm text-gray-text mb-6">
        Read expert tips, tutorials and other useful information about trip in Dubai
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {posts.map((p) => (
          <Link key={p._id} href={`/articles/${p.slug}`}
            className="group bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all">
            <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
              {p.coverImage ? (
                <img src={IMG(p.coverImage)} alt={p.title}
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              ) : null}
              <div style={{ display: p.coverImage ? 'none' : 'flex' }}
                className="w-full h-full bg-gradient-to-br from-primary-light to-primary/20 items-center justify-center text-4xl text-primary/40">📰</div>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 text-xs text-gray-text mb-2">
                <span>{formatDate(p.publishedAt || p.createdAt)}</span>
                {p.readTime && <><span>·</span><Clock size={11} /><span>{p.readTime} min</span></>}
              </div>
              <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-primary transition">
                {p.title}
              </h3>
              <p className="text-xs text-gray-text line-clamp-2 leading-relaxed">
                {p.excerpt}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
