const locations = [
  'Abu Dhabi', 'Sharjah', 'Dubai Marina', 'Mall of the Emirates', 'Dubai Mall',
  'International City', 'Business Bay', 'JLT', 'Al Barsha', 'Deira', 'Al Karama',
  'Bur Dubai', 'Ras Al Khaimah', 'Ajman', 'Al Quoz', 'Al Qusais', 'Al Nahda',
  'Discovery Gardens', 'Silicon Oasis', 'Abu Hail', 'Sheikh Zayed Road', 'JBR',
  'Palm Jumeirah', 'Satwa', 'Fujairah', 'Umm Al Quwain', 'Al Ain', 'Dubai Airport'
];

export default function MostCarRentalLocations() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Most car rental locations in Dubai and UAE</h2>
      <div className="flex flex-wrap gap-2">
        {locations.map((loc, i) => (
          <span key={i}
            className="bg-white border border-gray-border rounded-lg px-3 py-1.5 text-sm hover:border-primary hover:text-primary transition cursor-pointer">
            {loc}
          </span>
        ))}
      </div>
    </section>
  );
}
