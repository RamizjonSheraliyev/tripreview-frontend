import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const locations = ['Silicon Oasis', 'JVC', 'International City', 'Dubai Marina', 'Dubai Mall', 'Deira', 'Business Bay', 'Al Quoz', 'Al Quoz', 'Al Quoz', 'Al Quoz', 'Al Quoz'];

const groups = [
  { title: 'Popular Car Rent Companies in Dubai', href: '/cars' },
  { title: 'Popular Yacht Rent Companies in Dubai', href: '/yachts', locations: locations.slice(0, 7) },
  { title: 'Popular Events in Dubai', href: '/activities', locations: [...locations.slice(0, 7), 'Al Barsha'] },
  { title: 'Popular Stays in Dubai', href: '/stays' },
  { title: 'Popular Airport Transfer Companies in Dubai', href: '/transfer' }
];

function Chip({ children }) {
  return (
    <span className="bg-white border border-gray-border rounded-lg px-3 py-1.5 text-sm hover:border-primary hover:text-primary transition cursor-pointer">
      {children}
    </span>
  );
}

export default function PopularCompanies() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      {groups.map((g, i) => (
        <div key={i}>
          <h3 className="font-semibold mb-3">{g.title}</h3>
          <div className="flex flex-wrap gap-2 items-center">
            {(g.locations || locations).map((loc, j) => (
              <Chip key={j}>{loc}</Chip>
            ))}
            <Link href={g.href} className="flex items-center gap-1 text-sm text-primary hover:underline ml-1">
              Explore all <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}
