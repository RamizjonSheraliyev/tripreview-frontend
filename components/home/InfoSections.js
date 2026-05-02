import {
  Sparkles, Link2, Star, HeadphonesIcon,
  ShieldCheck, DollarSign, Car, Eye, UserCheck, Clock,
  FileCheck, CreditCard
} from 'lucide-react';

// ============ Why Choose TripReview ============
export function WhyChooseUs() {
  const items = [
    {
      icon: Sparkles,
      title: 'Community-Driven Insights',
      text: 'Access verified reviews and actual pricing, avoiding hidden fees and poor quality to match your expectations.'
    },
    {
      icon: Link2,
      title: 'Integrated Booking',
      text: 'Enjoy an integrated bookings, saving time by eliminating switches between multiple websites.'
    },
    {
      icon: Star,
      title: 'Memorable experiences',
      text: 'Browse and book cars, hotels, activities and many more so incredible, you\'ll want to tell your friends.'
    },
    {
      icon: HeadphonesIcon,
      title: 'Award-winning support',
      text: 'New price? New plan? No problem. We\'re here to help, 24/7.'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Why choose TripReview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="bg-white border border-gray-border rounded-xl p-5 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
              <div className="w-11 h-11 bg-primary-light text-primary rounded-lg flex items-center justify-center mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-text leading-relaxed">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ============ Tips Before Renting ============
export function TipsBeforeRenting() {
  const tips = [
    { title: 'Always Check Reviews', items: ['Identify reliable providers', 'Spot recurring complaints', 'Avoid scams or hidden fees'] },
    { title: 'Compare Pricing Transparently', items: ['Look beyond the base price', 'Check for hidden costs (VAT, fuel, insurance, overtime charges)'] },
    { title: 'Insurance & Liability', items: ['Confirm what is covered', 'Ask about excess fees', 'Check accident policies'] },
    { title: '4. Inspect Before You Book', items: ['Request real photos or videos', 'Check condition, cleanliness, and specifications'] },
    { title: 'Verify the Provider', items: ['Ensure the company is licensed in the UAE', 'Avoid deals that seem "too cheap"'] },
    { title: 'Book in Advance', items: ['Prices increase significantly during peak tourist seasons', 'Availability becomes limited'] }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-2">Tips Before Renting a Car, Yacht, or Activities in Dubai & UAE</h2>
      <p className="text-sm text-gray-text mb-8">Making the right choice in the UAE travel market can save you money, time, and frustration.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tips.map((tip, i) => (
          <div key={i} className="bg-white border border-gray-border rounded-xl p-5">
            <h3 className="font-semibold text-sm mb-3">{tip.title}</h3>
            <ul className="space-y-1.5">
              {tip.items.map((t, j) => (
                <li key={j} className="text-xs text-gray-text flex gap-1.5">
                  <span className="text-primary flex-shrink-0">•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============ Car Rental Without Deposit ============
export function CarRentalWithoutDeposit() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Car Rental in Dubai Without Deposit</h2>
      <p className="text-sm text-gray-text mb-4">Car rental without a deposit is becoming increasingly popular in Dubai, especially among tourists looking for convenience and financial flexibility.</p>
      <p className="text-sm text-gray-text mb-6">Traditionally, rental companies block a security deposit (AED 1,000–5,000) on your credit card. With no-deposit rentals:</p>

      <ul className="space-y-1.5 text-sm text-gray-text mb-8">
        <li className="flex gap-2"><span className="text-primary">•</span> No large upfront hold is required</li>
        <li className="flex gap-2"><span className="text-primary">•</span> You avoid waiting weeks for deposit refunds</li>
        <li className="flex gap-2"><span className="text-primary">•</span> Payment is usually made upfront or via debit card</li>
      </ul>

      <div className="grid md:grid-cols-2 gap-8 mb-6">
        <div>
          <h3 className="font-semibold mb-3">Key Considerations:</h3>
          <ul className="space-y-1.5 text-sm text-gray-text">
            <li className="flex gap-2"><span className="text-primary">•</span> No large upfront hold is required</li>
            <li className="flex gap-2"><span className="text-primary">•</span> You avoid waiting weeks for deposit refunds</li>
            <li className="flex gap-2"><span className="text-primary">•</span> Payment is usually made upfront or via debit card</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">When It Makes Sense:</h3>
          <ul className="space-y-1.5 text-sm text-gray-text">
            <li className="flex gap-2"><span className="text-primary">•</span> Short-term visitors</li>
            <li className="flex gap-2"><span className="text-primary">•</span> Travelers without credit cards</li>
            <li className="flex gap-2"><span className="text-primary">•</span> Users prioritizing simplicity and speed</li>
          </ul>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3 text-sm">
        <span className="text-blue-500">ⓘ</span>
        <span className="text-blue-900"><strong>Tip:</strong> Always review terms carefully — "no deposit" doesn't mean "no responsibility."</span>
      </div>
    </section>
  );
}

// ============ Most Rented Cars Table ============
export function MostRentedCars() {
  const rows = [
    { model: 'Mercedes G63 AMG (Black), 2020', daily: 1040, monthly: 832 },
    { model: 'Lamborghini Huracan Spyder (Yellow), 2021', daily: 1040, monthly: 832 },
    { model: 'Lamborghini Huracan Spyder (Yellow), 2021', daily: 1040, monthly: 832 },
    { model: 'Lamborghini Huracan Spyder (Yellow), 2021', daily: 1040, monthly: 832 },
    { model: 'Lamborghini Huracan Spyder (Yellow), 2021', daily: 1040, monthly: 832 },
    { model: 'Lamborghini Huracan Spyder (Yellow), 2021', daily: 1040, monthly: 832 },
    { model: 'Lamborghini Huracan Spyder (Yellow), 2021', daily: 1040, monthly: 832 },
    { model: 'Lamborghini Huracan Spyder (Yellow), 2021', daily: 1040, monthly: 832 },
    { model: 'Lamborghini Huracan Spyder (Yellow), 2021', daily: 1040, monthly: 832 },
    { model: 'Lamborghini Huracan Spyder (Yellow), 2021', daily: 1040, monthly: 832 }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Most rented cars in Dubai 2026</h2>
      <div className="bg-white border border-gray-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-border">
              <tr>
                <th className="text-left px-5 py-3 text-sm font-semibold">Model</th>
                <th className="text-right px-5 py-3 text-sm font-semibold">Daily</th>
                <th className="text-right px-5 py-3 text-sm font-semibold">Monthly</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-gray-border last:border-0 hover:bg-gray-bg/50">
                  <td className="px-5 py-3 text-sm underline text-dark cursor-pointer">{r.model}</td>
                  <td className="px-5 py-3 text-sm text-right">AED {r.daily.toLocaleString()}</td>
                  <td className="px-5 py-3 text-sm text-right">AED {r.monthly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// ============ Documents Required ============
export function DocumentsRequired() {
  const touristDocs = ['Valid passport', 'Visit visa or entry stamp', 'Valid driving license', 'International Driving Permit (IDP)', 'Credit card (for security deposit, if applicable)'];
  const residentDocs = ['Emirates ID', 'Valid UAE driving license', 'Credit card (for security deposit, if applicable)'];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Documents Required for Car Rental in Dubai & UAE</h2>
      <p className="text-sm text-gray-text mb-8">Renting a car in the UAE is straightforward, but requirements vary depending on whether you are a resident or a tourist.</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2"><UserCheck className="text-primary" size={18} /> Documents Required For Tourists:</h3>
          <div className="flex flex-wrap gap-2">
            {touristDocs.map((doc, i) => (
              <span key={i} className="bg-white border border-gray-border px-3 py-1.5 rounded-full text-xs">{doc}</span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2"><FileCheck className="text-primary" size={18} /> Documents Required For UAE Residents:</h3>
          <div className="flex flex-wrap gap-2">
            {residentDocs.map((doc, i) => (
              <span key={i} className="bg-white border border-gray-border px-3 py-1.5 rounded-full text-xs">{doc}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
