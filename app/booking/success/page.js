'use client';
import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Home, CheckCircle2 } from 'lucide-react';
import api, { IMG } from '../../../lib/api';
import { useCurrency } from '../../../context/CurrencyContext';

function SuccessInner() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get('id');
  const { format } = useCurrency();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) { setLoading(false); return; }
    api.get(`/bookings/${id}`)
      .then(res => setBooking(res.data))
      .catch(() => setBooking(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-20 text-gray-text">Yuklanmoqda...</div>;

  return (
    <div className="bg-gray-bg/40 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white border border-gray-border rounded-xl p-8 text-center mb-5">
          <div className="w-16 h-16 bg-primary-light text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={36} />
          </div>
          <h1 className="text-2xl font-bold mb-2">Congratulations</h1>
          <p className="text-sm text-gray-text mb-5 max-w-md mx-auto">
            You have successfully submitted your application. The company will contact you shortly to clarify the details and payment.
          </p>
          <Link href="/" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition">
            <Home size={16} /> Home
          </Link>
        </div>

        {/* Booking summary */}
        {booking && (
          <div className="bg-white border border-gray-border rounded-xl p-5">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-border mb-4">
              <div className="w-10 h-10 bg-gray-bg rounded flex items-center justify-center overflow-hidden flex-shrink-0">
                {booking.company?.logo ? (
                  <img src={IMG(booking.company.logo)} alt="" className="max-w-full max-h-full object-contain" />
                ) : <span className="font-bold text-xs">{booking.company?.name?.[0]}</span>}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-sm">{booking.company?.name}</span>
                  <CheckCircle2 className="text-primary" size={14} />
                </div>
                <div className="text-xs text-gray-text">Order: {booking.orderId}</div>
              </div>
            </div>

            <div className="flex gap-3 mb-4">
              <div className="w-24 h-16 bg-gray-bg rounded overflow-hidden flex-shrink-0">
                {booking.car?.mainImage && <img src={IMG(booking.car.mainImage)} alt="" className="w-full h-full object-cover" />}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm">{booking.car?.title}</div>
                <div className="text-xs text-gray-text mt-1">Order #{booking.orderId}</div>
              </div>
            </div>

            <div className="space-y-2 text-sm border-t border-gray-border pt-4">
              <Row label="Pick up date & time" value={new Date(booking.pickUpDate).toLocaleString()} />
              <Row label="Drop off date & time" value={new Date(booking.dropOffDate).toLocaleString()} />
              <Row label="Pick up location" value={booking.pickUpLocation} small />
            </div>

            <div className="border-t border-gray-border pt-4 mt-4 flex items-center justify-between">
              <div>
                <div className="font-bold">Total <span className="text-xs font-normal text-gray-text">VAT incl.</span></div>
                <div className="text-xs text-gray-text">Mileage limit ({booking.days} day)</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-lg">{format(booking.total)}</div>
                <div className="text-xs text-gray-text">{booking.mileageLimit} km</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ label, value, small }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-xs text-gray-text flex-shrink-0">{label}</span>
      <span className={`text-right font-medium ${small ? 'text-xs' : 'text-sm'}`}>{value}</span>
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Yuklanmoqda...</div>}>
      <SuccessInner />
    </Suspense>
  );
}
