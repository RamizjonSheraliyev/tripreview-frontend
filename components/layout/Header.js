'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import {
  MapPin, ChevronDown, LogIn, User, Menu, X, Heart, Settings, LogOut, LayoutDashboard
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCurrency } from '../../context/CurrencyContext';
import { IMG } from '../../lib/api';
import ReviewWizard from '../reviews/ReviewWizard';

export default function Header() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { currency, setCurrency } = useCurrency();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);

  const openReview = () => {
    if (!user) {
      router.push('/login?redirect=/');
      return;
    }
    setReviewOpen(true);
  };
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const dropdownRef = useRef(null);
  const currencyRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setUserMenuOpen(false);
      if (currencyRef.current && !currencyRef.current.contains(e.target)) setCurrencyOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const isBusiness = user?.role === 'business' || user?.role === 'admin';

  return (
    <header className="bg-white border-b border-gray-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
        <img 
  src="/logo.png" 
  alt="TripReview logo" 
  className="h-8 w-auto"
/>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          <Link href="/cars" className="text-sm font-medium hover:text-primary">Explore</Link>
          <button onClick={openReview} className="text-sm font-medium hover:text-primary">Write a review</button>
          <Link href="/business" className="text-sm font-medium hover:text-primary">For business</Link>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button className="flex items-center gap-1 text-sm text-gray-text">
            <MapPin size={16} /> Dubai <ChevronDown size={14} />
          </button>
          <span className="text-sm text-gray-text">🌐 EN</span>

          {/* Currency select */}
          <div className="relative" ref={currencyRef}>
            <button onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center gap-1 text-sm text-gray-text hover:text-dark transition">
              | {currency} <ChevronDown size={12} />
            </button>
            {currencyOpen && (
              <div className="absolute right-0 top-full mt-2 w-32 bg-white border border-gray-border rounded-lg shadow-lg overflow-hidden z-50">
                {['AED', 'USD'].map((c) => (
                  <button key={c}
                    onClick={() => { setCurrency(c); setCurrencyOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-bg transition ${currency === c ? 'text-primary font-medium' : ''}`}>
                    {c === 'AED' ? '🇦🇪 AED — Dirham' : '🇺🇸 USD — Dollar'}
                  </button>
                ))}
              </div>
            )}
          </div>

          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="w-10 h-10 rounded-full overflow-hidden bg-primary-light text-primary flex items-center justify-center font-semibold border-2 border-transparent hover:border-primary transition">
                {user.avatar ? (
                  <img src={IMG(user.avatar)} alt="" className="w-full h-full object-cover" />
                ) : (
                  user.firstName?.[0]?.toUpperCase() || 'U'
                )}
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-border rounded-xl shadow-lg py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-border">
                    <div className="font-semibold text-sm truncate">{user.firstName} {user.lastName}</div>
                    <div className="text-xs text-gray-text truncate">{user.email}</div>
                    {isBusiness && (
                      <span className="inline-block mt-1.5 text-[10px] bg-primary-light text-primary font-medium px-2 py-0.5 rounded-full">
                        🏢 Business
                      </span>
                    )}
                  </div>
                  <Link href="/profile" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-bg transition">
                    <User size={16} className="text-gray-text" /> My profile
                  </Link>
                  {isBusiness && (
                    <Link href="/business/dashboard" onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-bg transition text-primary font-medium">
                      <LayoutDashboard size={16} /> Business Dashboard
                    </Link>
                  )}
                  <Link href="/profile" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-bg transition">
                    <Heart size={16} className="text-gray-text" /> Wishlist
                  </Link>
                  <Link href="/settings" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-bg transition">
                    <Settings size={16} className="text-gray-text" /> Settings
                  </Link>
                  <div className="border-t border-gray-border mt-1">
                    <button onClick={() => { logout(); setUserMenuOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition">
                      <LogOut size={16} /> Chiqish
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login"
              className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition">
              <LogIn size={16} /> Log in
            </Link>
          )}
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-border px-4 py-4 space-y-3">
          <Link href="/cars" className="block text-sm font-medium">Explore</Link>
          <button onClick={openReview} className="block text-sm font-medium">Write a review</button>
          <Link href="/business" className="block text-sm font-medium">For business</Link>
          {user ? (
            <>
              <Link href="/profile" className="block text-sm font-medium">My profile</Link>
              {isBusiness && <Link href="/business/dashboard" className="block text-sm font-medium text-primary">Business Dashboard</Link>}
              <Link href="/settings" className="block text-sm font-medium">Settings</Link>
              <button onClick={logout} className="block text-sm text-red-600">Chiqish</button>
            </>
          ) : (
            <Link href="/login" className="block bg-primary text-white px-4 py-2 rounded-lg text-center">
              Log in
            </Link>
          )}
        </div>
      )}

      {/* Review Wizard Modal */}
      <ReviewWizard open={reviewOpen} onClose={() => setReviewOpen(false)} />
    </header>
  );
}
