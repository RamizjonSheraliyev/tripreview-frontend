'use client';
import { useEffect, useState, Suspense } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import api, { IMG } from '../../../lib/api';
import { useCurrency } from '../../../context/CurrencyContext';

function BookingInner() {
  const { carSlug } = useParams();
  const router = useRouter();
  const params = useSearchParams();
  const { format } = useCurrency();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  // Booking parametrlari (Car detail'dan keladi)
  const pickUpDate = params.get('pickUp') || new Date().toISOString().slice(0, 10);
  const dropOffDate = params.get('dropOff') || new Date(Date.now() + 24*3600*1000).toISOString().slice(0, 10);
  const pickUpLocation = params.get('location') || 'Warehouse 4 - 5th Street - Al Qouz Third - Al Quoz - Dubai - United Arab Emirates';
  const rentalType = params.get('type') || 'daily';

  // Form
  const [form, setForm] = useState({ fullName: '', countryCode: '+1', phone: '', email: '' });
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!carSlug) return;
    api.get(`/cars/${carSlug}`)
      .then(res => setCar(res.data.car))
      .catch(() => setCar(null))
      .finally(() => setLoading(false));
  }, [carSlug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.email) return toast.error('Barcha maydonlarni to\'ldiring');

    setSubmitting(true);
    try {
      const { data } = await api.post('/bookings', {
        carId: car._id,
        fullName: form.fullName,
        phone: `${form.countryCode} ${form.phone}`,
        email: form.email,
        pickUpDate, dropOffDate, pickUpLocation,
        rentalType,
        paymentMethod
      });
      router.push(`/booking/success?id=${data.booking._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-text">Yuklanmoqda...</div>;
  if (!car) return <div className="text-center py-20">Avtomobil topilmadi</div>;

  // Total hisoblash
  const days = Math.max(1, Math.ceil((new Date(dropOffDate) - new Date(pickUpDate)) / (1000*60*60*24)));
  const pricePerDay = rentalType === 'monthly' ? (car.monthlyPrice / 30) : car.dailyPrice;
  const total = pricePerDay * days;

  return (
    <div className="bg-gray-bg/40 min-h-screen py-6">
      <div className="max-w-5xl mx-auto px-4">
        <button onClick={() => router.back()}
          className="flex items-center gap-1 text-sm text-gray-text hover:text-dark mb-4">
          <ArrowLeft size={16} /> Back
        </button>

        <div className="grid lg:grid-cols-2 gap-5">
          {/* Chap: Booking details form */}
          <div className="bg-white border border-gray-border rounded-xl p-5">
            {/* Company kartochka */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gray-bg rounded flex items-center justify-center overflow-hidden flex-shrink-0">
                {car.company?.logo ? (
                  <img src={IMG(car.company.logo)} alt="" className="max-w-full max-h-full object-contain" />
                ) : <span className="font-bold text-xs">{car.company?.name?.[0]}</span>}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1 flex-wrap">
                  <span className="font-bold text-sm">{car.company?.name || 'Company'}</span>
                  {car.company?.isVerified && <CheckCircle2 className="text-primary" size={14} />}
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <span className="font-semibold">{car.company?.rating?.toFixed(1) || '4.8'}</span>
                  <div className="flex text-primary">★★★★★</div>
                  <span className="text-gray-text">({car.company?.reviewsCount || 106})</span>
                </div>
              </div>
            </div>

            <h2 className="font-bold text-lg mb-1">Booking details</h2>
            <p className="text-sm text-gray-text mb-5">
              Please fill in the details so that the company can contact you. The invoice will only be issued after confirmation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Full name</label>
                <input required value={form.fullName} onChange={(e) => setForm({...form, fullName: e.target.value})}
                  placeholder="Enter name"
                  className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Contact phone number</label>
                <div className="flex">
                  <select value={form.countryCode} onChange={(e) => setForm({...form, countryCode: e.target.value})}
                    className="bg-white border border-gray-border rounded-l-lg px-2 py-2.5 text-sm border-r-0">
                    <option>+1</option><option>+971</option><option>+998</option>
                  </select>
                  <input required value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})}
                    placeholder="(555) 000-0000" className="flex-1 px-3 py-2.5 border border-gray-border rounded-r-lg outline-none focus:border-primary text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Email*</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
                  placeholder="Enter your email"
                  className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
              </div>
            </form>
          </div>

          {/* O'ng: Car summary + Confirm */}
          <div className="bg-white border border-gray-border rounded-xl p-5 h-fit lg:sticky lg:top-20">
            {/* Car summary */}
            <div className="flex gap-3 pb-4 border-b border-gray-border mb-4">
              <div className="w-24 h-16 bg-gray-bg rounded overflow-hidden flex-shrink-0">
                <img src={IMG(car.mainImage)} alt={car.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm line-clamp-2">{car.title}, {car.year}</div>
                <div className="flex items-center gap-1 text-xs mt-1">
                  <span className="font-semibold">{car.rating?.toFixed(1) || '4.8'}</span>
                  <div className="flex text-primary">★★★★★</div>
                  <span className="text-gray-text">({car.reviewsCount || 106})</span>
                </div>
              </div>
            </div>

            {/* Pick up / Drop off */}
            <SummaryRow label="Pick up date" value={`${new Date(pickUpDate).toLocaleDateString('en-US', {day:'2-digit', month:'short'})}, 10:00`} onChange={() => router.back()} />
            <SummaryRow label="Drop off date" value={`${new Date(dropOffDate).toLocaleDateString('en-US', {day:'2-digit', month:'short'})}, 10:00`} onChange={() => router.back()} />
            <SummaryRow label="Pick up location" value={pickUpLocation} multiline onChange={() => router.back()} />

            {/* Total */}
            <div className="border-t border-gray-border pt-4 mt-4">
              <div className="flex items-center justify-between mb-1">
                <div>
                  <div className="font-bold">Total <span className="text-xs font-normal text-gray-text">VAT incl.</span></div>
                  <div className="text-xs text-gray-text">Mileage limit ({days} day)</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">{format(total)}</div>
                  <div className="text-xs text-gray-text">{(car.mileageLimit || 250) * days} km</div>
                </div>
              </div>
              <div className="text-xs text-gray-text mt-2 text-center bg-primary-light/30 py-1.5 rounded">
                Free cancellation before {new Date(Date.now() + 7*24*3600*1000).toLocaleDateString('en-US', {day:'numeric', month:'long'})}
              </div>
            </div>

            {/* Payment methods */}
            <div className="mt-4">
              <div className="text-sm font-semibold mb-2">Payment methods</div>
              <div className="grid grid-cols-5 gap-2">
                {[
                  { id: 'cash', label: 'CASH', bg: 'bg-green-600' },
                  { id: 'visa', label: 'VISA', bg: 'bg-blue-600' },
                  { id: 'mastercard', label: 'MC', bg: 'bg-orange-500' },
                  { id: 'tether', label: 'USDT', bg: 'bg-teal-500' },
                  { id: 'bitcoin', label: 'BTC', bg: 'bg-yellow-600' }
                ].map(p => (
                  <button key={p.id} type="button" onClick={() => setPaymentMethod(p.id)}
                    className={`${p.bg} text-white text-xs font-bold rounded py-2 transition ${
                      paymentMethod === p.id ? 'ring-2 ring-primary ring-offset-1' : 'opacity-80 hover:opacity-100'
                    }`}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleSubmit} disabled={submitting}
              className="w-full mt-5 bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60">
              {submitting ? <Loader2 className="animate-spin" size={16} /> : <CheckCircle2 size={16} />}
              Confirm booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, multiline, onChange }) {
  return (
    <div className="flex items-start justify-between gap-3 py-2 text-sm">
      <div className="flex-1 min-w-0">
        <div className="text-xs text-gray-text">{label}</div>
        <div className={`font-medium ${multiline ? 'text-xs leading-relaxed' : ''}`}>{value}</div>
      </div>
      <button onClick={onChange} className="text-xs text-primary hover:underline flex-shrink-0">Change</button>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Yuklanmoqda...</div>}>
      <BookingInner />
    </Suspense>
  );
}
