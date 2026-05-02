import { Info } from 'lucide-react';

export default function WithoutDeposit() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Car Rental in Dubai Without Deposit</h2>
      <p className="text-sm text-gray-text mb-4 leading-relaxed">
        Car rental without a deposit is becoming increasingly popular in Dubai, especially among tourists looking for convenience and financial flexibility.
      </p>
      <p className="text-sm text-gray-text mb-2 leading-relaxed">
        Traditionally, rental companies block a security deposit (AED 1,000–5,000) on your credit card. With no-deposit rentals:
      </p>
      <ul className="space-y-1 mb-6 text-sm text-gray-text">
        <li className="flex gap-2"><span className="text-primary">•</span>No large upfront hold is required</li>
        <li className="flex gap-2"><span className="text-primary">•</span>You avoid waiting weeks for deposit refunds</li>
        <li className="flex gap-2"><span className="text-primary">•</span>Payment is usually made upfront or via debit card</li>
      </ul>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <h3 className="font-semibold text-sm mb-3">Key Considerations:</h3>
          <ul className="space-y-1 text-sm text-gray-text">
            <li className="flex gap-2"><span className="text-primary">•</span>No large upfront hold is required</li>
            <li className="flex gap-2"><span className="text-primary">•</span>You avoid waiting weeks for deposit refunds</li>
            <li className="flex gap-2"><span className="text-primary">•</span>Payment is usually made upfront or via debit card</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-sm mb-3">When It Makes Sense:</h3>
          <ul className="space-y-1 text-sm text-gray-text">
            <li className="flex gap-2"><span className="text-primary">•</span>Short-term visitors</li>
            <li className="flex gap-2"><span className="text-primary">•</span>Travelers without credit cards</li>
            <li className="flex gap-2"><span className="text-primary">•</span>Users prioritizing simplicity and speed</li>
          </ul>
        </div>
      </div>

      <div className="bg-primary-light border border-primary/20 rounded-lg p-3 flex items-start gap-2">
        <Info className="text-primary flex-shrink-0 mt-0.5" size={16} />
        <p className="text-sm">
          <span className="font-medium">Tip:</span> Always review terms carefully — "no deposit" doesn't mean "no responsibility."
        </p>
      </div>
    </section>
  );
}
