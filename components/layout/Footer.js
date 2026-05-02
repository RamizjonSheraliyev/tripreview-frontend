'use client';
import Link from 'next/link';
import { Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-border">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Logo + Social + © + Apps */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-1 mb-5">
            <img 
  src="/logo.png" 
  alt="TripReview logo" 
  className="h-8 w-auto"
/>
            </Link>

            {/* Social icons */}
            <div className="flex gap-4 mb-6">
              <a href="#" className="text-gray-400 hover:text-primary transition"><Twitter size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition"><Linkedin size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition"><Facebook size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition"><Instagram size={18} /></a>
            </div>

            <p className="text-xs text-gray-text mb-5">© 2026 TripReview. All rights reserved.</p>

            {/* App badges */}
            <div className="flex flex-col gap-2">
              <a href="#" className="inline-flex items-center gap-2 bg-black text-white px-3 py-2 rounded-lg w-fit">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                <div className="leading-tight">
                  <div className="text-[9px]">Download on the</div>
                  <div className="text-xs font-semibold">App Store</div>
                </div>
              </a>
              <a href="#" className="inline-flex items-center gap-2 bg-black text-white px-3 py-2 rounded-lg w-fit">
                <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#34A853" d="M3.609 1.814L13.792 12 3.609 22.186c-.359-.358-.609-.85-.609-1.474V3.288c0-.624.25-1.116.609-1.474z"/><path fill="#FBBC05" d="M3.609 1.814l10.183 10.186-10.183 10.186c-.36-.358-.609-.85-.609-1.474V3.288c0-.624.249-1.116.609-1.474z"/><path fill="#EA4335" d="M16.81 8.962L13.792 12 3.609 22.186c.36.358.85.529 1.391.529.391 0 .771-.094 1.117-.273l13.21-7.547-2.517-5.933z"/><path fill="#4285F4" d="M19.327 14.895L17.31 12l2.017-2.895c1.084.622 1.673 1.755 1.673 2.895 0 1.14-.589 2.273-1.673 2.895z"/></svg>
                <div className="leading-tight">
                  <div className="text-[9px]">GET IT ON</div>
                  <div className="text-xs font-semibold">Google Play</div>
                </div>
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4 text-sm">Company</h4>
            <ul className="space-y-3 text-sm text-gray-text">
              <li><Link href="/about-us" className="hover:text-primary">About us</Link></li>
              <li><Link href="/cars" className="hover:text-primary">Explore</Link></li>
              <li><Link href="/register" className="hover:text-primary">Sign up</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4 text-sm">Services</h4>
            <ul className="space-y-3 text-sm text-gray-text">
              <li><Link href="/cars" className="hover:text-primary">Car rental</Link></li>
              <li><Link href="/yachts" className="hover:text-primary">Yacht rental</Link></li>
              <li><Link href="/things-to-do" className="hover:text-primary">Things to do</Link></li>
              <li><Link href="/airport-transfer" className="hover:text-primary">Airport Transfer</Link></li>
              <li><Link href="/stays" className="hover:text-primary">Stays</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4 text-sm">Resources</h4>
            <ul className="space-y-3 text-sm text-gray-text">
              <li><Link href="/companies" className="hover:text-primary">Companies</Link></li>
              <li><Link href="/articles" className="hover:text-primary">Blog</Link></li>
              <li><Link href="/business" className="hover:text-primary">For business</Link></li>
              <li><Link href="/pricing" className="hover:text-primary">Pricing</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Help center</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold mb-4 text-sm">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-text">
              <li><Link href="/legal-pages/terms-of-use" className="hover:text-primary">Terms &amp; Conditions</Link></li>
              <li><Link href="/legal-pages/privacy-policy" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/legal-pages/cookie-policy" className="hover:text-primary">Cookies</Link></li>
              <li><Link href="/legal-pages/review-policy" className="hover:text-primary">Review Policy</Link></li>
              <li><Link href="/legal-pages/disclaimer" className="hover:text-primary">Disclaimer</Link></li>
              <li><Link href="/" className="hover:text-primary">How we verify reviews</Link></li>
              <li><Link href="/" className="hover:text-primary">Sitemap</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
