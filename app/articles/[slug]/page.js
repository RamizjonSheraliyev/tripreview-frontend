'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Link2, Twitter, Facebook, Linkedin, Clock, MessageCircle } from 'lucide-react';
import api, { IMG } from '../../../lib/api';

export default function ArticleDetail() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    if (!slug) return;
    api.get(`/posts/${slug}`)
      .then(res => {
        setData(res.data);
        if (res.data.post?.sections?.[0]) setActiveSection(res.data.post.sections[0].id);
      })
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [slug]);

  // Scroll'da faol bo'limni kuzatish
  useEffect(() => {
    if (!data?.post?.sections) return;

    const handleScroll = () => {
      const sections = data.post.sections;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.getBoundingClientRect().top < 150) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [data]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Havola nusxalandi');
  };

  const shareOn = (network) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(data?.post?.title || '');
    const links = {
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
    };
    window.open(links[network], '_blank', 'width=600,height=500');
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="aspect-[21/9] skeleton rounded-2xl"></div>
        <div className="h-6 w-3/4 skeleton"></div>
        <div className="space-y-2">
          <div className="h-4 w-full skeleton"></div>
          <div className="h-4 w-full skeleton"></div>
        </div>
      </div>
    );
  }

  if (!data?.post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-2">Maqola topilmadi</h2>
        <Link href="/articles" className="text-primary hover:underline">← Orqaga</Link>
      </div>
    );
  }

  const { post, relatedPosts } = data;

  return (
    <div>
      {/* Hero rasm */}
      <div className="relative h-[320px] md:h-[420px] overflow-hidden">
        <img src={IMG(post.coverImage)} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />

        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="max-w-4xl text-center text-white">
            <div className="text-xs md:text-sm mb-2 opacity-90">{formatDate(post.publishedAt || post.createdAt)}</div>
            <h1 className="text-2xl md:text-4xl font-bold mb-4 leading-tight">{post.title}</h1>
            <p className="text-sm md:text-base opacity-90 max-w-3xl mx-auto leading-relaxed">{post.excerpt}</p>
          </div>
        </div>
      </div>

      {/* Asosiy content */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Chap sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-20">
              <div className="bg-white border border-gray-border rounded-xl p-4 mb-4">
                <div className="text-xs font-semibold text-gray-text uppercase mb-3 flex items-center gap-1">
                  <span>≡ In this article</span>
                </div>
                <nav className="space-y-1">
                  {post.sections?.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => scrollTo(s.id)}
                      className={`block w-full text-left text-sm px-2 py-1.5 rounded-lg transition ${
                        activeSection === s.id
                          ? 'text-primary font-medium bg-primary-light/50'
                          : 'text-gray-text hover:text-dark hover:bg-gray-bg'
                      }`}
                    >
                      {s.title}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Share */}
              <div className="bg-white border border-gray-border rounded-xl p-4">
                <div className="text-xs font-semibold text-gray-text uppercase mb-3">Share</div>
                <div className="flex gap-2">
                  <button onClick={copyLink}
                    className="w-9 h-9 rounded-lg bg-gray-bg hover:bg-primary-light text-gray-text hover:text-primary flex items-center justify-center transition">
                    <Link2 size={16} />
                  </button>
                  <button onClick={() => shareOn('twitter')}
                    className="w-9 h-9 rounded-lg bg-gray-bg hover:bg-primary-light text-gray-text hover:text-primary flex items-center justify-center transition">
                    <Twitter size={16} />
                  </button>
                  <button onClick={() => shareOn('facebook')}
                    className="w-9 h-9 rounded-lg bg-gray-bg hover:bg-primary-light text-gray-text hover:text-primary flex items-center justify-center transition">
                    <Facebook size={16} />
                  </button>
                  <button onClick={() => shareOn('linkedin')}
                    className="w-9 h-9 rounded-lg bg-gray-bg hover:bg-primary-light text-gray-text hover:text-primary flex items-center justify-center transition">
                    <Linkedin size={16} />
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* O'ng content */}
          <article className="lg:col-span-3 prose max-w-none">
            {/* Quick Answer */}
            {post.quickAnswer?.items?.length > 0 && (
              <div className="mb-10">
                <h3 className="font-semibold text-base mb-3 text-gray-text">{post.quickAnswer.title}</h3>
                <div className="grid md:grid-cols-2 gap-0 border border-gray-border rounded-xl overflow-hidden">
                  {post.quickAnswer.items.map((item, i) => (
                    <div key={i} className={`p-4 bg-white ${i % 2 === 0 ? 'md:border-r' : ''} ${i < post.quickAnswer.items.length - 2 ? 'border-b' : ''} border-gray-border`}>
                      <div className="text-xs text-gray-text mb-2 leading-relaxed">{item.situation}</div>
                      <div className="font-semibold text-sm mb-1">{item.solution}</div>
                      <div className="text-xs text-gray-text leading-relaxed">{item.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sections */}
            {post.sections?.map((section) => (
              <section key={section.id} id={section.id} className="mb-10 scroll-mt-24">
                <h2 className="text-xl md:text-2xl font-bold mb-4">{section.title}</h2>
                <div
                  className="prose-content text-sm md:text-base text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: section.content }}
                />
              </section>
            ))}

            {/* Meta */}
            <div className="border-t border-gray-border pt-6 mt-10 flex items-center gap-4 text-sm text-gray-text">
              <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime} min read</span>
              <span>· {post.viewsCount} views</span>
              {post.category && <span className="bg-primary-light text-primary px-2 py-0.5 rounded text-xs">{post.category}</span>}
            </div>
          </article>
        </div>

        {/* Related posts */}
        {relatedPosts?.length > 0 && (
          <section className="mt-16 border-t border-gray-border pt-10">
            <h2 className="text-2xl font-bold mb-6">You may also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedPosts.map(p => (
                <Link key={p._id} href={`/articles/${p.slug}`}
                  className="group bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-card-hover transition">
                  <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                    {p.coverImage && <img src={IMG(p.coverImage)} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />}
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-gray-text mb-2">{formatDate(p.publishedAt)}</div>
                    <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* WhatsApp FAB */}
      <a href="https://wa.me/971500100000" target="_blank" rel="noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg transition z-40">
        <MessageCircle size={24} />
      </a>

      <style jsx global>{`
        .prose-content p { margin-bottom: 1rem; }
        .prose-content ul { list-style: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
        .prose-content ul li { margin-bottom: 0.5rem; }
        .prose-content strong { font-weight: 600; color: #1A1A1A; }
        .prose-content a { color: #1ABC7B; text-decoration: underline; }
      `}</style>
    </div>
  );
}
