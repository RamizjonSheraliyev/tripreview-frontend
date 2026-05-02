'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'What is TripReview?', a: 'TripReview is a platform for discovering, reading, and writing reliable reviews of travel services in the UAE.' },
  { q: 'Is TripReview a booking website?', a: 'No. TripReview is a review and comparison platform. We help you find trusted providers, but bookings are made on provider websites.' },
  { q: 'Which countries does TripReview cover?', a: 'Currently we focus on the UAE — Dubai, Abu Dhabi, Sharjah and other emirates.' },
  { q: 'What services can I review on TripReview?', a: 'Car rentals, yacht rentals, activities, airport transfers, hotels, apartments and more.' },
  { q: 'Are the reviews on TripReview real and verified?', a: 'Yes. We manually verify reviews and use anti-fraud systems to keep content authentic.' },
  { q: 'How does TripReview verify reviews?', a: 'We verify user accounts, check for suspicious patterns and require proof of service when needed.' },
  { q: 'Can companies remove negative reviews?', a: 'No. Companies cannot remove reviews. They can only respond to them publicly.' },
  { q: 'Is TripReview.ae free to use?', a: 'Yes, reading and writing reviews is completely free for travelers.' },
  { q: 'Do I need an account to read reviews?', a: 'No, reading is free and anonymous. An account is only required to write a review.' },
  { q: 'How do I contact car rental or activity providers?', a: 'Each listing shows the provider\'s website, phone and WhatsApp. Click through to contact them directly.' },
  { q: 'Does TripReview show car rental or activity prices?', a: 'Yes, we display up-to-date prices from the providers.' },
  { q: 'Does TripReview earn money from companies?', a: 'We use affiliate partnerships with some providers, but this never affects review authenticity or placement.' },
  { q: 'Who can write a review on TripReview.ae?', a: 'Any verified user who has used the service can write an honest review.' },
  { q: 'Can I review a bad experience?', a: 'Absolutely. Honest negative reviews help other travelers avoid bad experiences.' },
  { q: 'Is TripReview only for tourists?', a: 'No, it\'s also for UAE residents looking for reliable local services.' },
  { q: 'Is TripReview responsible for service quality?', a: 'We are a review platform and are not responsible for the quality of services provided by third-party companies.' }
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-8">Frequently Asked Questions</h2>

      <div className="grid md:grid-cols-2 gap-x-8 gap-y-0">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="border-b border-gray-border">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full py-4 flex items-center justify-between gap-3 text-left hover:text-primary transition"
              >
                <span className="text-sm font-medium">{faq.q}</span>
                <ChevronDown size={18}
                  className={`text-gray-text flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="pb-4 text-sm text-gray-text leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
