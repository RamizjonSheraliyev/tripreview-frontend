const tips = [
  {
    title: 'Always Check Reviews',
    items: ['Identify reliable providers', 'Spot recurring complaints', 'Avoid scams or hidden fees']
  },
  {
    title: 'Compare Pricing Transparently',
    items: ['Look beyond the base price', 'Check for hidden costs (VAT, fuel, insurance, overtime charges)']
  },
  {
    title: 'Insurance & Liability',
    items: ['Confirm what is covered', 'Ask about excess fees', 'Check accident policies']
  },
  {
    title: 'Inspect Before You Book',
    items: ['Request real photos or videos', 'Check condition, cleanliness, and specifications']
  },
  {
    title: 'Verify the Provider',
    items: ['Ensure the company is licensed in the UAE', 'Avoid deals that seem "too cheap"']
  },
  {
    title: 'Book in Advance',
    items: ['Prices increase significantly during peak tourist seasons', 'Availability becomes limited']
  }
];

export default function TipsBeforeRenting() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Tips Before Renting a Car, Yacht, or Activities in Dubai & UAE</h2>
        <p className="text-sm text-gray-text">Making the right choice in the UAE travel market can save you money, time, and frustration.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tips.map((tip, i) => (
          <div key={i} className="bg-white border border-gray-border rounded-xl p-5 hover:shadow-card transition">
            <h3 className="font-semibold text-sm mb-3">{tip.title}</h3>
            <ul className="space-y-2">
              {tip.items.map((item, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-gray-text">
                  <span className="text-primary mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
