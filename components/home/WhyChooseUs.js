import { Award, Zap, Sparkles, LifeBuoy } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Community-Driven Insights',
    text: 'Access verified reviews and actual pricing, avoiding hidden fees and poor quality to match your expectations.'
  },
  {
    icon: Zap,
    title: 'Integrated Booking',
    text: 'Enjoy an integrated booking, saving time by eliminating switches between multiple websites.'
  },
  {
    icon: Sparkles,
    title: 'Memorable experiences',
    text: 'Browse and book cars, hotels, activities and many more so incredible, you\'ll want to tell your friends.'
  },
  {
    icon: LifeBuoy,
    title: 'Award-winning support',
    text: 'New price? New plan? No problem. We\'re here to help, 24/7.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Why choose TripReview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <div key={i} className="bg-white border border-gray-border rounded-xl p-5 hover:shadow-card transition">
              <div className="w-11 h-11 bg-primary-light text-primary rounded-lg flex items-center justify-center mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-gray-text leading-relaxed">{f.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
