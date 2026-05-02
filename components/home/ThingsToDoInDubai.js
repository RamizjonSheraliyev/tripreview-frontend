const categories = [
  {
    title: 'City & Lifestyle Experiences',
    items: ['Burj Khalifa', 'Dubai Mall', 'Dubai Fountain', 'Dubai Marina', 'JBR Beach', 'Al Fahidi Historical District', 'Gold Souk', 'Spice Souk']
  },
  {
    title: 'Desert Adventures',
    items: ['Desert Safari', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay']
  },
  {
    title: 'Water & Yacht Experiences',
    items: ['Silicon Oasis', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay', 'Al Quoz', 'Al Barsha']
  },
  {
    title: 'Beaches & Relaxation',
    items: ['Silicon Oasis', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay', 'Al Quoz', 'Al Barsha']
  },
  {
    title: 'Theme Parks & Attractions',
    items: ['Silicon Oasis', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay', 'Al Quoz', 'Al Barsha']
  },
  {
    title: 'Cultural & Sightseeing',
    items: ['Silicon Oasis', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay', 'Al Quoz', 'Al Barsha']
  }
];

export default function ThingsToDoInDubai() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-2">Things to Do in Dubai & UAE</h2>
      <p className="text-sm text-gray-text mb-8">
        Dubai and the UAE offer a wide range of experiences — from luxury to adventure.
      </p>

      <div className="space-y-7">
        {categories.map((cat, i) => (
          <div key={i}>
            <h3 className="font-semibold mb-3">{cat.title}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((item, j) => (
                <span key={j}
                  className="bg-white border border-gray-border rounded-lg px-3 py-1.5 text-sm hover:border-primary hover:text-primary transition cursor-pointer">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
