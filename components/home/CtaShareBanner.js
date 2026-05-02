'use client';
import Link from 'next/link';
import { LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function CtaShareBanner() {
  const { user } = useAuth();

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-6 md:p-8 overflow-hidden relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Chap: text */}
          <div className="text-white">
            <h2 className="text-xl md:text-2xl font-bold leading-tight mb-3">
              Share your experience. Help others make the choice.
            </h2>
            <p className="text-white/90 text-sm leading-relaxed mb-5">
              Help fellow travelers by sharing your honest feedback on Dubai's services at TripReview.
            </p>
            <Link
              href={user ? '/reviews/new' : '/login'}
              className="inline-flex items-center gap-2 bg-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-black transition"
            >
              <LogIn size={16} />
              {user ? 'Add review' : 'Login or Sign up'}
            </Link>
          </div>

          {/* O'ng: rasmlar */}
          <div className="grid grid-cols-3 gap-2">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
              alt="" className="w-full h-32 md:h-40 object-cover rounded-xl" />
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
              alt="" className="w-full h-32 md:h-40 object-cover rounded-xl" />
            <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80"
              alt="" className="w-full h-32 md:h-40 object-cover rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
