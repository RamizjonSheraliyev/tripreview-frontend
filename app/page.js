'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import api from '../lib/api';
import Hero from '../components/home/Hero';
import CarCard from '../components/cars/CarCard';
import { CarGridSkeleton } from '../components/ui/Skeleton';

// Yangi bo'limlar
import WhyChooseUs from '../components/home/WhyChooseUs';
import SimpleSteps from '../components/home/SimpleSteps';
import RecentReviews from '../components/home/RecentReviews';
import CtaShareBanner from '../components/home/CtaShareBanner';
import TravelArticles from '../components/home/TravelArticles';
import FAQ from '../components/home/FAQ';
import TipsBeforeRenting from '../components/home/TipsBeforeRenting';
import WithoutDeposit from '../components/home/WithoutDeposit';
import MostRentedCars from '../components/home/MostRentedCars';
import DocumentsRequired from '../components/home/DocumentsRequired';
import PopularCompanies from '../components/home/PopularCompanies';
import MostCarRentalLocations from '../components/home/MostCarRentalLocations';
import ThingsToDoInDubai from '../components/home/ThingsToDoInDubai';
import { TopRatedCompanies } from '../components/home/DynamicSections';

export default function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/cars/featured/list')
      .then(res => setCars(res.data))
      .catch(() => setCars([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Hero />

      {/* Car Rental */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Car Rental in Dubai</h2>
          <Link href="/cars" className="flex items-center gap-1 text-sm text-primary hover:underline">
            More offers <ChevronRight size={16} />
          </Link>
        </div>
        {loading ? <CarGridSkeleton count={4} /> : cars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {cars.slice(0, 4).map(car => <CarCard key={car._id} car={car} />)}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-text">Avtomobillar topilmadi</div>
        )}
      </section>

      <SimpleSteps />
      <WhyChooseUs />

      {/* Yacht Rent - keyingi rental blok */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Popular choice in Yacht Rent</h2>
          <Link href="/yachts" className="flex items-center gap-1 text-sm text-primary hover:underline">
            Explore all <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {loading ? <CarGridSkeleton count={4} /> :
            cars.slice(0, 4).map(car => <CarCard key={car._id + 'y'} car={car} />)}
        </div>
      </section>

      {/* Activities */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Activities in Dubai</h2>
            <p className="text-sm text-gray-text mt-1">More things to do in Dubai</p>
          </div>
          <Link href="/activities" className="flex items-center gap-1 text-sm text-primary hover:underline">
            Explore all <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {loading ? <CarGridSkeleton count={4} /> :
            cars.slice(0, 4).map(car => <CarCard key={car._id + 'a'} car={car} />)}
        </div>
      </section>

      <RecentReviews />

      {/* Where to Stay */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Where to Stay in Dubai</h2>
            <p className="text-sm text-gray-text mt-1">More things to do in Dubai</p>
          </div>
          <Link href="/stays" className="flex items-center gap-1 text-sm text-primary hover:underline">
            Explore all <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {loading ? <CarGridSkeleton count={4} /> :
            cars.slice(0, 4).map(car => <CarCard key={car._id + 's'} car={car} />)}
        </div>
      </section>

      {/* Top Rated Companies - real backend ma'lumotlari */}
      <TopRatedCompanies />

      <CtaShareBanner />
      <TravelArticles />
      <FAQ />
      <TipsBeforeRenting />
      <WithoutDeposit />
      <MostRentedCars />
      <DocumentsRequired />
      <PopularCompanies />
      <MostCarRentalLocations />
      <ThingsToDoInDubai />
    </div>
  );
}
