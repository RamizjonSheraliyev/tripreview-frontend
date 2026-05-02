import { Search, CheckCircle2, Share2 } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Compare service providers',
    text: 'Browse verified customer reviews across car rentals, airport transfers, yachts, hotels, and activities.'
  },
  {
    icon: CheckCircle2,
    title: 'Choose with confidence',
    text: 'Select provider based on service quality, pricing transparency, reliability, and verified customer feedback.'
  },
  {
    icon: Share2,
    title: 'Share your experience',
    text: 'Every verified review makes travel services in the UAE more transparent and trustworthy.'
  }
];

export default function SimpleSteps() {
  return (
    <section className="bg-primary-light py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-3">
          Make Smarter Travel Choices in 3 Simple Steps
        </h2>
        <p className="text-center text-gray-text max-w-2xl mx-auto mb-12">
          Read real, verified reviews, compare service providers, and choose with confidence. TripReview helps travelers avoid bad experiences and book services they can trust.
        </p>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="text-center relative">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Icon size={28} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-gray-text">{step.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
