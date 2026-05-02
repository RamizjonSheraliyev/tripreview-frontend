'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Gem, Stars, Search, Award, Edit3, UserPlus, TrendingUp,
  MessageSquare, Package, Mail, Phone
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AddCompanyModal from '../../components/ui/AddCompanyModal';

const benefits = [
  { icon: Gem, title: 'Increase Visibility', text: 'Reach UAE travelers seeking car rentals, yachts, hotels, transfers, and entertainment, drawing organic traffic effortlessly.' },
  { icon: Stars, title: 'Build Trust Through Reviews', text: 'Harness authentic reviews to establish credibility, reassuring prospects and resolving reliability issues in your business.' },
  { icon: Search, title: 'Receive Qualified Leads', text: 'Gain informed leads from users who\'ve compared options, simplifying sales and boosting conversions for your services.' },
  { icon: Award, title: 'Stand Out from Competitors', text: 'Display reviews, pricing, and tools to emphasize strengths, securing a competitive advantage in UAE yacht rentals, hotels, and more.' }
];

const mediaLogos = ['Emirates', 'Forbes', 'yahoo! news', 'Entrepreneur', 'DUBAI', 'Arabian Business', 'Gulf Business', 'CNN'];

const targetAudience = [
  'Tourists visiting Dubai and the UAE',
  'Residents and expats using local travel services',
  'Travelers who want to avoid scams and poor service',
  'Anyone who values honest reviews over ads'
];

const steps = [
  { icon: UserPlus, title: 'Register on TripReview', text: 'Create an account by providing essential business details, enabling immediate access to the platform for managing your profile.' },
  { icon: Edit3, title: 'List Your Offers', text: 'Add descriptions, photos, prices, and availability for your offerings, enabling reviews, inquiries, and bookings to enhance your visibility and growth.' },
  { icon: Award, title: 'Upgrade Profile', text: 'Choose paid options like featured placement, lead generation, or verified badges to increase visibility, without affecting reviews or ratings.' }
];

const dashboardFeatures = [
  { icon: TrendingUp, title: 'Powerful Analytics', text: 'Understand how users interact with your offers, improve your listings based on actual data.' },
  { icon: MessageSquare, title: 'Manage reviews', text: 'Keep track of your rating and success. You can easily respond to all customer reviews.' },
  { icon: Package, title: 'Order management', text: 'All applications from the built-in form will be sent to your dashboard with contact details and other information.' }
];

const cities = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Other UAE cities'];

export default function ForBusinessPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);

  const handleCreateAccount = () => {
    if (user) {
      setModalOpen(true);
    } else {
      router.push('/login?redirect=/business');
    }
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-dark text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center relative z-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
              List Your Travel & Service Business in Dubai and the UAE
            </h1>
            <p className="text-sm md:text-base text-white/80 leading-relaxed mb-6">
              TripReview.ae is a UAE-focused travel reviews and comparison platform that helps car rental companies, airport transfer providers, yacht rental businesses, hotels, and activity operators connect with customers who are actively searching, comparing, and deciding.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={handleCreateAccount}
                className="bg-white text-dark px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-gray-100 transition">
                Create an account
              </button>
              <Link href="/contact"
                className="flex items-center gap-2 border border-white/30 text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-white/10 transition">
                <MessageSquare size={16} /> Contact us
              </Link>
            </div>
          </div>

          {/* Telefon mockup'lar */}
          <div className="relative h-[280px] md:h-[380px]">
            <div className="absolute top-0 right-0 w-48 md:w-56 rotate-6">
              <div className="bg-gradient-to-br from-orange-400 to-yellow-300 rounded-2xl p-3 shadow-2xl">
                <div className="bg-white rounded-xl p-3 text-dark">
                  <div className="text-[10px] font-semibold mb-1">Traffic source</div>
                  <div className="text-xl font-bold">850k <span className="text-green-500 text-xs">+11%</span></div>
                </div>
              </div>
            </div>
            <div className="absolute top-16 right-20 w-48 md:w-56 rotate-12">
              <div className="bg-gradient-to-br from-orange-400 to-yellow-300 rounded-2xl p-3 shadow-2xl">
                <div className="bg-white rounded-xl p-3 text-dark">
                  <div className="text-[10px] font-semibold mb-1">Reviews breakdown</div>
                  <div className="flex gap-0.5 items-end h-10 mt-2">
                    {[40, 55, 30, 70, 45, 60, 80].map((h, i) => (
                      <div key={i} className="bg-primary flex-1 rounded-t" style={{height: `${h}%`}}></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-primary-light/30 py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Benefits for Businesses</h2>
            <p className="text-sm text-gray-text max-w-2xl mx-auto">
              TripReview offers a platform to enhance operations and customer engagement through targeted features designed to foster growth and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <div key={i} className="bg-white border border-gray-border rounded-xl p-5 hover:shadow-card transition">
                  <div className="w-11 h-11 bg-primary-light text-primary rounded-lg flex items-center justify-center mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-semibold mb-2">{b.title}</h3>
                  <p className="text-sm text-gray-text leading-relaxed">{b.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured on */}
      <section className="py-10 border-y border-gray-border">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-sm text-gray-text mb-6">Featured on</p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 opacity-60">
            {mediaLogos.map((logo, i) => (
              <div key={i} className="text-lg md:text-xl font-bold text-gray-500 tracking-tight">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who should list */}
      <section className="bg-gradient-to-br from-primary-dark to-primary text-white py-14 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-5 leading-tight">
              Who should list their business on TripReview.ae?
            </h2>
            <ul className="space-y-2 mb-5">
              {targetAudience.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-white mt-1">•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-white/90 leading-relaxed">
              If customers search for your service online, your business should be visible on TripReview.ae.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
              alt="" className="w-full h-40 md:h-52 object-cover rounded-xl" />
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
              alt="" className="w-full h-40 md:h-52 object-cover rounded-xl" />
            <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80"
              alt="" className="w-full h-40 md:h-52 object-cover rounded-xl" />
          </div>
        </div>
      </section>

      {/* 3 Simple Steps */}
      <section className="py-14">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">List your offers on TripReview in 3 simple steps</h2>
            <p className="text-sm text-gray-text max-w-3xl mx-auto">
              We offer a simple process for UAE service providers to list and manage businesses, boosting visibility, engagement, and optional features while ensuring review transparency.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="text-center relative">
                  <div className="w-14 h-14 bg-dark text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-semibold mb-2">{s.title}</h3>
                  <p className="text-xs text-gray-text leading-relaxed">{s.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-primary-light/30 py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="font-semibold mb-3">To remain independent and trustworthy, TripReview.ae does not:</h3>
          <p className="text-sm text-gray-text leading-relaxed">
            Handle bookings or payments, set prices for services, mediate disputes, remove honest customer reviews. Our role is to provide information, transparency, and comparison, not sales pressure.
          </p>
        </div>
      </section>

      {/* Dashboard preview */}
      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white border border-gray-border rounded-2xl p-5 md:p-8 shadow-card mb-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 pb-6 border-b border-gray-border">
              {[
                { label: 'All impressions', value: '1654', change: '-8.2%', color: 'text-red-500' },
                { label: 'Leads', value: '850', change: '+5.2%', color: 'text-green-500' },
                { label: 'Company rating', value: '4.2', change: '-4.2%', color: 'text-red-500' },
                { label: 'Conversion rate', value: '4.55%', change: '-8.2%', color: 'text-red-500' }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-xs text-gray-text">{stat.label}</div>
                  <div className={`text-xs font-medium ${stat.color}`}>{stat.change}</div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm font-semibold mb-3">Conversion rate <span className="text-primary ml-3">4.55%</span></div>
                <div className="h-16 bg-gradient-to-t from-primary-light to-transparent rounded-lg"></div>
              </div>
              <div>
                <div className="text-sm font-semibold mb-3">Latest leads</div>
                <div className="space-y-1.5">
                  {['Sarah Johnson', 'Michael Smith', 'Emily Brown', 'David Garcia'].map((n, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span>{n}</span>
                      <span className="text-primary">Active</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-center">
            {dashboardFeatures.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i}>
                  <div className="w-11 h-11 bg-dark text-white rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-semibold text-sm mb-2">{f.title}</h3>
                  <p className="text-xs text-gray-text leading-relaxed max-w-xs mx-auto">{f.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Built for Dubai */}
      <section className="bg-gradient-to-br from-primary-dark to-primary text-white py-14">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Built specifically for Dubai and the UAE</h2>
            <p className="text-sm text-white/90 leading-relaxed">
              Our platform reflects local travel services, regional expectations, and real customer experiences in the UAE market.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {cities.map((c, i) => (
              <div key={i} className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 flex items-center gap-2 backdrop-blur-sm">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-sm font-medium">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to get started?</h2>
          <p className="text-sm text-gray-text mb-6">
            Join hundreds of businesses growing with TripReview.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={handleCreateAccount}
              className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold text-sm transition">
              Create an account
            </button>
            <Link href="/contact"
              className="flex items-center gap-2 border border-gray-border px-6 py-3 rounded-lg font-medium text-sm hover:bg-gray-bg transition">
              <MessageSquare size={16} /> Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AddCompanyModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
