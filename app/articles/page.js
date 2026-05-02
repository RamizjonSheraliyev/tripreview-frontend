'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Clock, Search } from 'lucide-react';
import api, { IMG } from '../../lib/api';

export default function ArticlesPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: 50 });
      if (search) params.append('search', search);
      const { data } = await api.get(`/posts?${params}`);
      setPosts(data.posts || []);
    } catch {
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Travel Articles</h1>
        <p className="text-gray-text">Expert tips and insights about Dubai & UAE</p>
      </div>

      <div className="mb-6 max-w-xl">
        <form onSubmit={(e) => { e.preventDefault(); fetchPosts(); }}
          className="flex items-center bg-white border border-gray-border rounded-lg overflow-hidden">
          <Search className="ml-3 text-gray-text" size={18} />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Qidirish..." className="flex-1 px-3 py-3 text-sm outline-none" />
          <button type="submit" className="bg-primary text-white px-5 py-3 text-sm hover:bg-primary-dark">
            Qidirish
          </button>
        </form>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="bg-white rounded-xl border border-gray-border overflow-hidden">
              <div className="aspect-[16/10] skeleton"></div>
              <div className="p-4 space-y-2">
                <div className="h-4 w-full skeleton"></div>
                <div className="h-4 w-3/4 skeleton"></div>
              </div>
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-3">📰</div>
          <p className="text-gray-text">Maqolalar topilmadi</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map(p => (
            <Link key={p._id} href={`/articles/${p.slug}`}
              className="group bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all">
              <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                {p.coverImage ? (
                  <img src={IMG(p.coverImage)} alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl text-gray-300">📰</div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-gray-text mb-2">
                  <span>{formatDate(p.publishedAt || p.createdAt)}</span>
                  {p.readTime && <><span>·</span><Clock size={11} /><span>{p.readTime} min read</span></>}
                </div>
                <h3 className="font-semibold line-clamp-2 mb-2 group-hover:text-primary transition">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-text line-clamp-3 leading-relaxed">
                  {p.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
