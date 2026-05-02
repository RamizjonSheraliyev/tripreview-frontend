import Link from 'next/link';

const cars = [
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

export default function MostRentedCars() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Most rented cars in Dubai 2026</h2>

      <div className="bg-white border border-gray-border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-bg border-b border-gray-border">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-text">Model</th>
              <th className="text-right px-4 py-3 text-xs font-semibold uppercase text-gray-text">Daily</th>
              <th className="text-right px-4 py-3 text-xs font-semibold uppercase text-gray-text">Monthly</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((c, i) => (
              <tr key={i} className="border-b border-gray-border last:border-0 hover:bg-gray-bg/40">
                <td className="px-4 py-3 text-sm">
                  <Link href="/cars" className="text-dark hover:text-primary hover:underline">
                    {c.model}
                  </Link>
                </td>
                <td className="px-4 py-3 text-sm text-right font-medium">AED {c.daily.toLocaleString()}</td>
                <td className="px-4 py-3 text-sm text-right font-medium">AED {c.monthly.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
