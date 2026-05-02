'use client';
import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import Link from 'next/link';

// ============ FAQ ============
const faqs = [
  { q: 'What is TripReview?', a: 'TripReview is a trusted platform for finding and comparing verified reviews of travel services in the UAE.' },
  { q: 'Do I need an account to read reviews?', a: 'No, you can read all reviews without an account. An account is only needed to write reviews or save favorites.' },
  { q: 'Is TripReview a booking website?', a: 'TripReview helps you discover and compare services. Booking is done through the service providers directly.' },
  { q: 'How do I contact car rental or activity providers?', a: 'Every listing has direct contact information — phone, WhatsApp, and website links.' },
  { q: 'Which countries does TripReview cover?', a: 'Currently we focus on the United Arab Emirates (UAE), with plans to expand to other Gulf countries.' },
  { q: 'Does TripReview show car rental or activity prices?', a: 'Yes, all listings display up-to-date pricing provided by the service companies.' },
  { q: 'What services can I review on TripReview?', a: 'Car rentals, yacht rentals, airport transfers, hotels & stays, and tourist activities.' },
  { q: 'Does TripReview earn money from companies?', a: 'We operate on a transparent commission and featured-listing model. Reviews are never paid or influenced.' },
  { q: 'Are the reviews on TripReview real and verified?', a: 'Yes — every review goes through our verification process to ensure authenticity.' },
  { q: 'Who can write a review on TripReview.ae?', a: 'Any registered user who has used the service can write a review.' },
  { q: 'How does TripReview verify reviews?', a: 'We check booking confirmations and moderate content to filter out fake or spammy reviews.' },
  { q: 'Can I review a bad experience?', a: 'Absolutely. Honest reviews — both positive and negative — help other travelers make informed decisions.' },
  { q: 'Can companies remove negative reviews?', a: 'No. Companies can respond to reviews but cannot delete them, unless they violate our content policy.' },
  { q: 'Is TripReview only for tourists?', a: 'No, residents and business travelers use TripReview just as much as tourists.' },
  { q: 'Is TripReview.ae free to use?', a: 'Yes, using TripReview as a traveler is completely free.' },
  { q: 'Is TripReview responsible for service quality?', a: 'We facilitate reviews and comparisons but the service itself is provided by third-party companies.' }
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  const leftFaqs = faqs.filter((_, i) => i % 2 === 0);
  const rightFaqs = faqs.filter((_, i) => i % 2 === 1);

  const FaqItem = ({ item, index }) => {
    const isOpen = openIdx === index;
    return (
      <div className="border-b border-gray-border py-3">
        <button
          onClick={() => setOpenIdx(isOpen ? null : index)}
          className="w-full flex items-center justify-between gap-2 text-left"
        >
          <span className="text-sm font-medium">{item.q}</span>
          <ChevronDown size={16} className={`flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && <div className="mt-2 text-sm text-gray-text leading-relaxed">{item.a}</div>}
      </div>
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Frequently Asked Questions</h2>
      <div className="grid md:grid-cols-2 gap-x-8">
        <div>{leftFaqs.map((f, i) => <FaqItem key={i} item={f} index={i * 2} />)}</div>
        <div>{rightFaqs.map((f, i) => <FaqItem key={i} item={f} index={i * 2 + 1} />)}</div>
      </div>
    </section>
  );
}

// ============ Popular Companies by District (chip lists) ============
const districts = ['Silicon Oasis', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay', 'Al Quoz', 'Al Quoz', 'Al Quoz', 'Al Quoz', 'Al Quoz'];

function ChipRow({ chips, href = '#' }) {
  return (
    <div className="flex flex-wrap gap-2 mb-3">
      {chips.map((chip, i) => (
        <Link key={i} href={href}
          className="bg-white border border-gray-border px-3 py-1.5 rounded-full text-xs hover:border-primary hover:text-primary transition">
          {chip}
        </Link>
      ))}
      <Link href="#" className="flex items-center gap-1 text-xs text-primary px-3 py-1.5 hover:underline">
        Explore all <ChevronRight size={12} />
      </Link>
    </div>
  );
}

export function PopularCompanies() {
  const sections = [
    { title: 'Popular Car Rent Companies in Dubai', chips: districts },
    { title: 'Popular Yacht Rent Companies in Dubai', chips: districts.slice(0, 7) },
    { title: 'Popular Events in Dubai', chips: [...districts.slice(0, 7), 'Al Barsha'] },
    { title: 'Popular Stays in Dubai', chips: districts },
    { title: 'Popular Airport Transfer Companies in Dubai', chips: districts.slice(0, 10) }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {sections.map((s, i) => (
        <div key={i}>
          <h3 className="font-semibold text-base mb-3">{s.title}</h3>
          <ChipRow chips={s.chips} />
        </div>
      ))}
    </section>
  );
}

// ============ Most Car Rental Locations ============
export function MostCarRentalLocations() {
  const locations = [
    'Abu Dhabi', 'Sharjah', 'Dubai Marina', 'Mall of the Emirates', 'Dubai Mall',
    'International City', 'Business Bay', 'JLT', 'Al Barsha', 'Deira', 'Al Karama',
    'Bur Dubai', 'Ras Al Khaimah', 'Ajman', 'Al Quoz', 'Al Qusais', 'Al Nahda',
    'Discovery Gardens', 'Silicon Oasis', 'Abu Hail', 'Sheikh Zayed Road', 'JBR',
    'Palm Jumeirah', 'Satwa', 'Fujairah', 'Umm Al Quwain', 'Al Ain', 'Dubai Airport'
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-xl md:text-2xl font-bold mb-5">Most car rental locations in Dubai and UAE</h2>
      <div className="flex flex-wrap gap-2">
        {locations.map((loc, i) => (
          <Link key={i} href="#" className="bg-white border border-gray-border px-3 py-1.5 rounded-full text-xs hover:border-primary hover:text-primary transition">
            {loc}
          </Link>
        ))}
      </div>
    </section>
  );
}

// ============ Things to Do Categories ============
export function ThingsToDo() {
  const categories = [
    { title: 'City & Lifestyle Experiences', items: ['Burj Khalifa', 'Dubai Mall', 'Dubai Fountain', 'Dubai Marina', 'JBR Beach', 'Al Fahidi Historical District', 'Gold Souk', 'Spice Souk'] },
    { title: 'Desert Adventures', items: ['Desert Safari', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay'] },
    { title: 'Water & Yacht Experiences', items: ['Silicon Oasis', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay', 'Al Quoz', 'Al Barsha'] },
    { title: 'Beaches & Relaxation', items: ['Silicon Oasis', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay', 'Al Quoz', 'Al Barsha'] },
    { title: 'Theme Parks & Attractions', items: ['Silicon Oasis', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay', 'Al Quoz', 'Al Barsha'] },
    { title: 'Cultural & Sightseeing', items: ['Silicon Oasis', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay', 'Al Quoz', 'Al Barsha'] }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl md:text-3xl font-bold mb-2">Things to Do in Dubai & UAE</h2>
      <p className="text-sm text-gray-text mb-6">Dubai and the UAE offer a wide range of experiences — from luxury to adventure.</p>

      <div className="space-y-5">
        {categories.map((cat, i) => (
          <div key={i}>
            <h3 className="font-semibold text-base mb-2.5">{cat.title}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((item, j) => (
                <Link key={j} href="#" className="bg-white border border-gray-border px-3 py-1.5 rounded-full text-xs hover:border-primary hover:text-primary transition">
                  {item}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
