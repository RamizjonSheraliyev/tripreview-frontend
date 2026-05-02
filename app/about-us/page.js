'use client';
import Link from 'next/link';
import { CheckCircle2, Pencil, Shield, Award } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="bg-white">
      {/* Hero - About us */}
      <section className="max-w-7xl mx-auto px-4 pt-12 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-sm text-gray-text uppercase tracking-wider mb-3">ABOUT US</div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Making travel services in the UAE more transparent
            </h1>
          </div>
          <div className="text-gray-text text-base leading-relaxed">
            We believe travelers deserve real information, honest reviews, and clear expectations — not misleading ads or fake ratings.
          </div>
        </div>
      </section>

      {/* Featured on - logos */}
      <section className="border-y border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center text-xs text-gray-text uppercase tracking-wider mb-5">Featured on</div>
          <div className="flex items-center justify-around flex-wrap gap-6 opacity-60">
            <span className="font-serif italic text-base">Emirates</span>
            <span className="font-bold text-lg" style={{ fontFamily: 'serif' }}>Forbes</span>
            <span className="font-bold text-base text-purple-700">yahoo<span className="text-gray-text">!news</span></span>
            <span className="font-bold text-sm uppercase tracking-wider">Entrepreneur</span>
            <span className="font-bold italic text-base">DUBAI</span>
            <span className="text-sm font-semibold leading-tight text-center">Arabian<br/>Business</span>
            <span className="font-bold text-sm uppercase">Gulf Business</span>
            <span className="font-bold text-base">CNN</span>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-sm text-gray-text uppercase tracking-wider mb-3">WHAT WE DO</div>
            <h2 className="text-2xl md:text-3xl font-bold mb-5 leading-tight">
              Empowering Informed Travel<br/>Choices in the UAE
            </h2>
            <p className="text-sm text-gray-text mb-3 leading-relaxed">
              TripReview.ae is a dedicated aggregator platform that enhances transparency in UAE travel services by compiling authentic user reviews and facilitating informed decision-making.
            </p>
            <p className="text-sm text-gray-text mb-5 leading-relaxed">
              We specialize in key areas such as car rentals, airport transfers, yacht rentals, hotels, and activities, with the objective of promoting fairness and reliability in the sector.
            </p>

            <ul className="space-y-2.5">
              {[
                'Read real customer reviews',
                'Compare travel and service providers',
                'Understand pricing, service quality, and reliability',
                'Avoid bad experiences and hidden surprises'
              ].map((t, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 size={18} className="text-primary fill-primary text-white flex-shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-center">
            <div className="bg-primary-light rounded-3xl p-10 w-full max-w-md aspect-square flex items-center justify-center relative">
              <div className="text-9xl">🏆</div>
              <div className="absolute top-8 right-8 bg-white rounded-2xl px-3 py-2 shadow-lg flex gap-1 text-xl">
                ★★★★★
              </div>
              <div className="absolute bottom-8 left-8 bg-white rounded-full px-4 py-2 shadow-lg text-sm font-medium">
                💬 Great service!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TripReview is not a booking */}
      <section className="max-w-7xl mx-auto px-4 pb-14">
        <div className="bg-gray-bg rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-2">TripReview is not a booking or payment platform.</h3>
            <p className="text-sm text-gray-text leading-relaxed">
              We do not sell tickets, handle payments, or manage reservations. Instead, we help users research, compare, and contact service providers directly, using real reviews and shared experiences.
            </p>
          </div>
          <Link href="/cars" className="bg-primary hover:bg-primary-dark text-white text-sm font-medium px-5 py-2.5 rounded-lg flex-shrink-0">
            Explore offers
          </Link>
        </div>
      </section>

      {/* How Our Review Process Works */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">How Our Review Process Works</h2>
          <p className="text-sm text-gray-text max-w-2xl mx-auto">
            At TripReview.ae, reviews are submitted by genuine users sharing their personal experiences with UAE travel services. We maintain quality and trust through a structured process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-7 left-[16%] right-[16%] h-px border-t-2 border-dashed border-gray-border"></div>

          {[
            { icon: Pencil, title: 'Submit Your Experience', desc: 'Users provide honest reviews based on their interactions with services, ensuring authenticity from real travelers.' },
            { icon: Shield, title: 'Moderation and Verification', desc: 'Each review undergoes thorough moderation to eliminate spam, promotional, and fake, upholding the platform\'s standards.' },
            { icon: CheckCircle2, title: 'Publication and Protection', desc: 'Approved reviews are published transparently, with no option for service providers to alter or remove them.' }
          ].map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="text-center relative">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                  <Icon size={22} className="text-white" />
                </div>
                <h4 className="font-bold mb-2 text-sm">{step.title}</h4>
                <p className="text-xs text-gray-text leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Who is TripReview made for */}
      <section className="max-w-7xl mx-auto px-4 pb-14">
        <div className="bg-gradient-to-br from-primary to-green-600 rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Who TripReview is made for?</h2>
            <p className="text-sm text-white/90 mb-5 leading-relaxed">
              Whether you're renting a car, booking an activity, or choosing a service provider, TripReview.ae helps you choose with confidence.
            </p>
            <ul className="space-y-2">
              {[
                'Tourists visiting Dubai and the UAE',
                'Residents and expats using local travel services',
                'Travellers who want to avoid scams and poor service',
                'Anyone who values honest reviews over ads'
              ].map((t, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 size={18} className="text-white flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300&q=80" alt="" className="w-full h-48 object-cover rounded-xl" />
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" alt="" className="w-full h-48 object-cover rounded-xl" />
            <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&q=80" alt="" className="w-full h-48 object-cover rounded-xl" />
          </div>
        </div>
      </section>

      {/* Why choose TripReview */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Why choose TripReview</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {[
            { icon: '🌟', title: 'Community-Driven Insights', desc: 'Access verified reviews and actual pricing, avoiding hidden fees and poor quality to match your expectations.' },
            { icon: '📅', title: 'Integrated Booking', desc: 'Enjoy an integrated bookings, saving time by eliminating switches between multiple websites.' },
            { icon: '🎯', title: 'Memorable experiences', desc: 'Browse and book cars, hotels, activities and many more so incredible, you\'ll want to tell your friends.' },
            { icon: '🏆', title: 'Award-winning support', desc: 'New price? New plan? No problem. We\'re here to help, 24/7.' }
          ].map((card, i) => (
            <div key={i} className="bg-white border border-gray-border rounded-xl p-5">
              <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center mb-3 text-xl">
                {card.icon}
              </div>
              <h4 className="font-bold text-sm mb-2">{card.title}</h4>
              <p className="text-xs text-gray-text leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core principles - Dubai background */}
      <section className="max-w-7xl mx-auto px-4 pb-14">
        <div className="relative rounded-3xl overflow-hidden h-[420px]"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1400&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">TripReview.ae is built on a few core principles</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl w-full mb-6">
              {[
                'Honesty over advertising',
                'Real experiences over marketing claims',
                'Transparency over hidden fees',
                'Choice based on information, not pressure'
              ].map((p, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-left">
                  <CheckCircle2 size={16} className="text-primary mb-2" />
                  <p className="text-sm font-medium leading-snug">{p}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-white/80 max-w-2xl">
              Some businesses may pay for featured visibility or lead generation, but this never affects reviews, ratings, or rankings. Sponsored placements are clearly labeled.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
