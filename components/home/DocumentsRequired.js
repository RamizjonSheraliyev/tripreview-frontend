export default function DocumentsRequired() {
  const tourist = [
    'Valid passport',
    'Visit visa or entry stamp',
    'Valid driving license',
    'International Driving Permit (IDP)',
    'Credit card (for security deposit, if applicable)'
  ];

  const resident = [
    'Emirates ID',
    'Valid UAE driving license',
    'Credit card (for security deposit, if applicable)'
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-xl md:text-2xl font-bold mb-3">Documents Required for Car Rental in Dubai & UAE</h2>
      <p className="text-sm text-gray-text mb-6 leading-relaxed">
        Renting a car in the UAE is straightforward, but requirements vary depending on whether you are a resident or a tourist.
      </p>

      {/* Tourists */}
      <div className="mb-6">
        <h3 className="font-semibold mb-3">Documents Required For Tourists:</h3>
        <div className="flex flex-wrap gap-2">
          {tourist.map((d, i) => (
            <span key={i} className="bg-white border border-gray-border rounded-lg px-3 py-1.5 text-sm">
              {d}
            </span>
          ))}
        </div>
      </div>

      {/* Residents */}
      <div>
        <h3 className="font-semibold mb-3">Documents Required For UAE Residents:</h3>
        <div className="flex flex-wrap gap-2">
          {resident.map((d, i) => (
            <span key={i} className="bg-white border border-gray-border rounded-lg px-3 py-1.5 text-sm">
              {d}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
