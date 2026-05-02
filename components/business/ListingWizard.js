'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  X, Check, Car, Ship, Search, ArrowRightLeft, BedDouble,
  CloudUpload, Loader2, GripVertical, Upload, Edit2, Plus
} from 'lucide-react';
import api, { IMG } from '../../lib/api';

const listingTypes = [
  { key: 'car', label: 'Car rental', icon: Car },
  { key: 'yacht', label: 'Yacht rental', icon: Ship },
  { key: 'activity', label: 'Things to do', icon: Search },
  { key: 'transfer', label: 'Airport Transfer', icon: ArrowRightLeft },
  { key: 'stay', label: 'Stays', icon: BedDouble }
];

const carMakes = ['BMW', 'Mercedes-Benz', 'Audi', 'Toyota', 'Lexus', 'Range Rover', 'Porsche', 'Rolls-Royce', 'Ferrari', 'Lamborghini', 'Tesla', 'Nissan'];
const carModels = {
  'BMW': ['X5', 'X6', '7 Series', 'M4', '430i'],
  'Mercedes-Benz': ['S-Class', 'G-Wagon', 'GLE', 'C-Class'],
  'Rolls-Royce': ['Cullinan', 'Phantom', 'Ghost', 'Wraith'],
  'Toyota': ['Land Cruiser', 'Camry', 'Corolla'],
  'Lexus': ['LX 600', 'RX 350', 'ES 350'],
  'default': ['Model A', 'Model B', 'Model C']
};
const years = Array.from({ length: 10 }, (_, i) => 2026 - i);
const bodyTypes = ['Compact', 'Convertible', 'Coupe', 'Hatchback', 'Pickup', 'Sedan', 'SUV', 'Van'];
const transmissions = ['Automatic', 'Manual'];
const seats = [2, 4, 5, 7, 8, 9];

const getStepGroups = (listingType) => {
  if (listingType === 'things-to-do') return ['Main', 'Gallery', 'Features', 'Terms', 'Time & Price'];
  return ['Main', 'Gallery', 'Features', 'Terms', 'Price'];
};

export default function ListingWizard({ open, onClose, onSuccess }) {
  // Wizard state
  const [phase, setPhase] = useState('type'); // type → location → main → gallery → features → terms → price
  const [listingType, setListingType] = useState('car');
  const [location, setLocation] = useState('');
  const [completedGroups, setCompletedGroups] = useState([]);

  // Form data
  const [data, setData] = useState({
    // Main
    make: '', model: '', year: '',
    description: '',
    bookingType: 'phone', // 'integrated' | 'phone'
    contactPhone: '', contactWhatsapp: '',
    // Gallery
    coverImage: '', images: [], videos: [],
    // Features
    bodyType: '', transmission: '', seats: '', engine: '', horsePower: '',
    // Terms (har biri toggle bilan)
    minDriverAge: { enabled: true, value: '21' },
    deposit: { enabled: true, value: '1000' },
    cancellationFee: { enabled: true, value: '1000' },
    freeCancellationDays: { enabled: true, value: '1' },
    minRentalPeriod: { enabled: true, value: '1' },
    mileageLimitPeriod: { enabled: true, value: '1' },
    mileageLimit: '250',
    mileageOverlimit: '10',
    // Price
    dailyPrice: { enabled: true, value: '1000' },
    monthlyPrice: { enabled: true, value: '20000' }
  });

  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const update = (key, val) => setData({ ...data, [key]: val });
  const updateNested = (key, sub, val) => setData({ ...data, [key]: { ...data[key], [sub]: val } });

  const goToPhase = (p) => setPhase(p);

  // Phase tartibi
  const phaseFlow = ['type', 'location', 'main_1', 'main_2', 'main_3', 'gallery_1', 'gallery_2', 'gallery_3', 'features_1', 'features_2', 'terms', 'price'];

  // Joriy phase indeksi
  const currentIdx = phaseFlow.indexOf(phase);

  const next = () => {
    // Validatsiya
    if (phase === 'main_1') {
      if (listingType === 'car') {
        if (!data.make || !data.model || !data.year) return toast.error('Iltimos, barcha maydonlarni to\'ldiring');
      } else {
        if (!data.title) return toast.error('Sarlavhani kiriting');
      }
    }
    if (phase === 'main_3' && data.bookingType === 'phone' && !data.contactPhone) {
      return toast.error('Telefon raqam majburiy');
    }
    if (phase === 'gallery_1' && !data.coverImage) {
      return toast.error('Cover image majburiy');
    }
    if (phase === 'gallery_2' && data.images.length < 5) {
      return toast.error('Kamida 5 ta rasm yuklang');
    }
    if (phase === 'features_1' && listingType === 'car' && !data.bodyType) return toast.error('Body type tanlang');

    // Group completed bo'lsa, sidebar'ga belgilash
    if (phase === 'main_3' && !completedGroups.includes('Main')) setCompletedGroups([...completedGroups, 'Main']);
    if (phase === 'gallery_3' && !completedGroups.includes('Gallery')) setCompletedGroups([...completedGroups, 'Gallery']);
    if (phase === 'features_2' && !completedGroups.includes('Features')) setCompletedGroups([...completedGroups, 'Features']);
    if (phase === 'terms' && !completedGroups.includes('Terms')) setCompletedGroups([...completedGroups, 'Terms']);

    if (currentIdx < phaseFlow.length - 1) {
      setPhase(phaseFlow[currentIdx + 1]);
    }
  };

  const back = () => {
    if (currentIdx > 0) setPhase(phaseFlow[currentIdx - 1]);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const title = data.title || `${data.make || ''} ${data.model || ''}, ${data.year || ''}`.trim();
      const type = listingType || 'car';

      // Car uchun eski endpoint - to'liq schema bilan
      if (type === 'car') {
        const payload = {
          title,
          brand: data.make,
          model: data.model,
          year: parseInt(data.year),
          mainImage: data.coverImage,
          images: data.images || [],
          videos: data.videos || [],
          dailyPrice: data.dailyPrice?.enabled ? parseFloat(data.dailyPrice.value) : 0,
          monthlyPrice: data.monthlyPrice?.enabled ? parseFloat(data.monthlyPrice.value) : 0,
          currency: 'AED',
          bodyType: data.bodyType,
          transmission: data.transmission || 'Automatic',
          engine: data.engine || '',
          horsePower: parseInt(data.horsePower) || 0,
          seats: parseInt(data.seats) || 5,
          detailedDescription: data.description || '',
          shortDescription: data.description?.slice(0, 200) || '',
          noDeposit: !data.deposit?.enabled,
          deposit: data.deposit?.enabled ? parseFloat(data.deposit.value) : 0,
          cancellationFee: data.cancellationFee?.enabled ? parseFloat(data.cancellationFee.value) : 0,
          freeCancellation: data.freeCancellationDays?.enabled,
          freeCancellationDays: parseInt(data.freeCancellationDays?.value) || 1,
          minimumRentalDays: parseInt(data.minRentalPeriod?.value) || 1,
          mileageLimit: parseInt(data.mileageLimit) || 0,
          minDriverAge: parseInt(data.minDriverAge?.value) || 21,
          overlimitCharge: parseFloat(data.mileageOverlimit) || 0,
          address: location || 'Dubai',
          city: 'Dubai',
          isActive: true,
          bookingProcess: data.bookingType || 'integrated',
          contactPhone: data.contactPhone || '',
          contactWhatsapp: data.contactWhatsapp || ''
        };
        await api.post('/cars', payload);
        // Car ham Listing'da ko'rinishi uchun parallelно
        api.post('/listings', { ...payload, type: 'car', pricePerDay: payload.dailyPrice, address: location || 'Dubai' }).catch(() => {});
      } else {
        // Boshqa 4 tip — Listing modeliga yozamiz
        const payload = {
          type,
          title,
          mainImage: data.coverImage,
          images: data.images || [],
          videos: data.videos || [],
          shortDescription: data.description?.slice(0, 200) || '',
          detailedDescription: data.description || '',
          city: 'Dubai',
          address: location || 'Dubai',
          currency: 'AED',
          isActive: true,
          details: {
            ...data,
            // butun forma data'sini saqlab qo'yamiz
          }
        };

        // Tipga qarab narxlash
        if (type === 'yacht') {
          payload.pricePerHour = data.pricePerHour?.enabled ? parseFloat(data.pricePerHour.value) : 0;
          payload.pricePerDay = data.pricePerDay?.enabled ? parseFloat(data.pricePerDay.value) : 0;
        } else if (type === 'stay') {
          payload.pricePerNight = data.pricePerNight?.enabled ? parseFloat(data.pricePerNight.value) : 0;
          payload.weeklyPrice = data.weeklyPrice?.enabled ? parseFloat(data.weeklyPrice.value) : 0;
          payload.monthlyPrice = data.monthlyPrice?.enabled ? parseFloat(data.monthlyPrice.value) : 0;
        } else if (type === 'airport-transfer') {
          payload.pricePerTrip = data.pricePerTrip?.enabled ? parseFloat(data.pricePerTrip.value) : 0;
          payload.pricePerHour = data.pricePerHour?.enabled ? parseFloat(data.pricePerHour.value) : 0;
        } else if (type === 'things-to-do') {
          // Schedule'dan birinchi narxni olish
          const sched = data.schedule || {};
          let firstPrice = 0;
          for (const day of ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']) {
            if (sched[day]?.enabled && sched[day]?.options?.[0]?.adult) {
              firstPrice = parseFloat(sched[day].options[0].adult);
              break;
            }
          }
          payload.pricePerHour = firstPrice;
          payload.price = firstPrice;
          payload.details.schedule = sched;
        }

        await api.post('/listings', payload);
      }

      toast.success('Listing qo\'shildi!');
      onSuccess?.();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Xatolik';
      toast.error(msg);
      console.error('Listing submit error:', err.response?.data || err);
    } finally {
      setSubmitting(false);
    }
  };

  // ============ Modal qatlami ============
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-5xl shadow-xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}>

        {/* Type tanlash */}
        {phase === 'type' && (
          <SimpleModal title="Listing type" onClose={onClose} onNext={next}>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
              {listingTypes.map(t => {
                const Icon = t.icon;
                const active = listingType === t.key;
                return (
                  <button key={t.key} onClick={() => setListingType(t.key)}
                    className={`relative border rounded-xl p-5 flex flex-col items-center gap-2 transition ${
                      active ? 'border-primary bg-white' : 'border-gray-border hover:border-gray-400'
                    }`}>
                    {active && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                        <Check size={12} className="text-white" />
                      </div>
                    )}
                    <Icon size={24} className={active ? 'text-primary' : 'text-dark'} />
                    <span className="text-xs font-medium text-center">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </SimpleModal>
        )}

        {/* Location */}
        {phase === 'location' && (
          <SimpleModal title="(Location)" onClose={onClose} onBack={back} onNext={next}>
            <div className="py-12">
              <h3 className="font-bold text-lg mb-4">Select location.</h3>
              <input value={location} onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter location"
                className="w-full px-4 py-3 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
            </div>
          </SimpleModal>
        )}

        {/* Sidebar steps phase */}
        {currentIdx >= 2 && (
          <StepModal
            phase={phase}
            completedGroups={completedGroups}
            listingType={listingType}
            onClose={onClose}
            onBack={back}
            onNext={next}
            onSubmit={handleSubmit}
            submitting={submitting}
            isLast={phase === 'price'}
          >
            {/* MAIN */}
            {phase === 'main_1' && (
              <div>
                <h3 className="font-bold text-lg mb-5">Listing title</h3>

                {listingType === 'car' && (
                  <>
                    <Field label="Vehicle Make">
                      <select value={data.make} onChange={(e) => update('make', e.target.value)} className="select">
                        <option value="">Select</option>
                        {carMakes.map(m => <option key={m}>{m}</option>)}
                      </select>
                    </Field>
                    <Field label="Vehicle Model">
                      <select value={data.model} onChange={(e) => update('model', e.target.value)} className="select" disabled={!data.make}>
                        <option value="">Select</option>
                        {(carModels[data.make] || carModels.default).map(m => <option key={m}>{m}</option>)}
                      </select>
                    </Field>
                    <Field label="Vehicle Year">
                      <select value={data.year} onChange={(e) => update('year', e.target.value)} className="select">
                        <option value="">Select</option>
                        {years.map(y => <option key={y}>{y}</option>)}
                      </select>
                    </Field>
                  </>
                )}

                {listingType === 'yacht' && (
                  <>
                    <Field label="Yacht name">
                      <input value={data.title || ''} onChange={(e) => update('title', e.target.value)}
                        className="select" placeholder="e.g. Princess 78" />
                    </Field>
                    <Field label="Yacht type">
                      <select value={data.yachtType || ''} onChange={(e) => update('yachtType', e.target.value)} className="select">
                        <option value="">Select</option>
                        <option>Motor yacht</option>
                        <option>Sailing yacht</option>
                        <option>Catamaran</option>
                        <option>Speedboat</option>
                        <option>Mega yacht</option>
                      </select>
                    </Field>
                    <Field label="Length (ft)">
                      <select value={data.length || ''} onChange={(e) => update('length', e.target.value)} className="select">
                        <option value="">Select</option>
                        {[20, 30, 40, 50, 60, 70, 80, 90, 100, 120, 150, 200].map(l => <option key={l}>{l}</option>)}
                      </select>
                    </Field>
                    <Field label="Capacity (guests)">
                      <select value={data.capacity || ''} onChange={(e) => update('capacity', e.target.value)} className="select">
                        <option value="">Select</option>
                        {[2, 4, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </Field>
                  </>
                )}

                {listingType === 'things-to-do' && (
                  <>
                    <h3 className="font-bold text-lg mb-1">Listing title</h3>
                    <p className="text-sm text-gray-text mb-5">Give your activity a clear, descriptive name.</p>
                    <input
                      value={data.title || ''}
                      onChange={(e) => update('title', e.target.value.slice(0, 75))}
                      className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm"
                      placeholder="Type here..."
                      maxLength={75}
                    />
                    <div className="text-xs text-gray-text mt-1">{(data.title || '').length}/75</div>
                  </>
                )}

                {listingType === 'airport-transfer' && (
                  <>
                    <h3 className="font-bold text-lg mb-1">Listing title</h3>
                    <p className="text-sm text-gray-text mb-5">Give your service a clear, descriptive name.</p>
                    <input
                      value={data.title || ''}
                      onChange={(e) => update('title', e.target.value.slice(0, 75))}
                      className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm"
                      placeholder="Type here..."
                      maxLength={75}
                    />
                    <div className="text-xs text-gray-text mt-1">{(data.title || '').length}/75</div>
                  </>
                )}

                {listingType === 'stay' && (
                  <>
                    <h3 className="font-bold text-lg mb-1">Listing title</h3>
                    <p className="text-sm text-gray-text mb-5">Give your property a clear, descriptive name.</p>
                    <input
                      value={data.title || ''}
                      onChange={(e) => update('title', e.target.value.slice(0, 75))}
                      className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm"
                      placeholder="Type here..."
                      maxLength={75}
                    />
                    <div className="text-xs text-gray-text mt-1">{(data.title || '').length}/75</div>
                  </>
                )}

                {listingType === 'stay' && false && (
                  <></>
                )}
              </div>
            )}

            {phase === 'main_2' && (
              <div>
                <h3 className="font-bold text-lg mb-5">Listing description</h3>
                <textarea rows={6} maxLength={800} value={data.description}
                  onChange={(e) => update('description', e.target.value)}
                  placeholder="Enter a description..."
                  className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm resize-none" />
                <div className="text-xs text-gray-text mt-1">{data.description.length}/800</div>
              </div>
            )}

            {phase === 'main_3' && (
              <div>
                <h3 className="font-bold text-lg mb-5">Booking process</h3>
                <div className="space-y-3 mb-5">
                  <BookingOption
                    selected={data.bookingType === 'integrated'}
                    onClick={() => update('bookingType', 'integrated')}
                    title="Integrated booking"
                    desc="You will be able to see the booking data on your dashboard." />
                  <BookingOption
                    selected={data.bookingType === 'phone'}
                    onClick={() => update('bookingType', 'phone')}
                    title="Phone number & WhatsApp"
                    desc="Users will call and message you directly." />
                </div>

                {data.bookingType === 'phone' && (
                  <div className="border-t border-gray-border pt-5">
                    <h4 className="font-semibold mb-3">Contact details</h4>
                    <Field label="Contact phone number">
                      <PhoneInput value={data.contactPhone} onChange={(v) => update('contactPhone', v)} />
                    </Field>
                    <Field label="Contact WhatsApp">
                      <PhoneInput value={data.contactWhatsapp} onChange={(v) => update('contactWhatsapp', v)} />
                    </Field>
                  </div>
                )}
              </div>
            )}

            {/* GALLERY */}
            {phase === 'gallery_1' && (
              <div>
                <h3 className="font-bold text-lg mb-5">Add cover image</h3>
                <FileUploader
                  value={data.coverImage}
                  onChange={(url) => update('coverImage', url)}
                  type="cars"
                  single />
              </div>
            )}

            {phase === 'gallery_2' && (
              <div>
                <h3 className="font-bold text-lg">Add other images</h3>
                <p className="text-sm text-gray-text mb-4">At least 5 images</p>
                <FileUploader
                  multi
                  files={data.images}
                  onAdd={(url) => update('images', [...data.images, url])}
                  onRemove={(i) => update('images', data.images.filter((_, idx) => idx !== i))}
                  onReorder={(arr) => update('images', arr)}
                  type="cars" />
              </div>
            )}

            {phase === 'gallery_3' && (
              <div>
                <h3 className="font-bold text-lg">Add videos</h3>
                <p className="text-sm text-gray-text mb-4">Maximum 3 videos</p>
                <FileUploader
                  multi
                  files={data.videos}
                  onAdd={(url) => data.videos.length < 3 && update('videos', [...data.videos, url])}
                  onRemove={(i) => update('videos', data.videos.filter((_, idx) => idx !== i))}
                  type="cars"
                  accept="video/*" />
              </div>
            )}

            {/* FEATURES */}
            {phase === 'features_1' && (
              <div>
                {listingType === 'car' && (
                  <>
                    <h3 className="font-bold text-lg mb-5">Select body type</h3>
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                      {bodyTypes.map(b => {
                        const active = data.bodyType === b;
                        return (
                          <button key={b} onClick={() => update('bodyType', b)}
                            className={`relative border rounded-xl p-4 text-sm transition ${
                              active ? 'border-primary' : 'border-gray-border hover:border-gray-400'
                            }`}>
                            {active && (
                              <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                                <Check size={12} className="text-white" />
                              </div>
                            )}
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {listingType === 'yacht' && (
                  <>
                    <h3 className="font-bold text-lg mb-5">Yacht features</h3>
                    <Field label="Cabins">
                      <select value={data.cabins || ''} onChange={(e) => update('cabins', e.target.value)} className="select">
                        <option value="">Select</option>
                        {[1, 2, 3, 4, 5, 6, 8].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </Field>
                    <Field label="Crew included">
                      <select value={data.crew || ''} onChange={(e) => update('crew', e.target.value)} className="select">
                        <option value="">Select</option>
                        <option>Yes — captain & crew</option>
                        <option>Captain only</option>
                        <option>No (bareboat)</option>
                      </select>
                    </Field>
                    <Field label="Amenities">
                      <select multiple value={data.yachtAmenities || []}
                        onChange={(e) => update('yachtAmenities', Array.from(e.target.selectedOptions).map(o => o.value))}
                        className="select h-32">
                        <option>WiFi</option><option>Air conditioning</option><option>Bar</option>
                        <option>Sound system</option><option>Snorkeling gear</option>
                        <option>Water toys</option><option>BBQ</option>
                      </select>
                    </Field>
                  </>
                )}

                {listingType === 'things-to-do' && (
                  <>
                    <h3 className="font-bold text-lg mb-2">Describe the activities</h3>
                    <p className="text-sm text-gray-text mb-4">Add up to 10 activity options so users know what to expect.</p>

                    {/* Activity items list */}
                    <div className="space-y-2 mb-3">
                      {(data.activities || []).map((act, idx) => (
                        <div key={idx} className="flex items-start gap-3 bg-gray-bg rounded-xl p-3">
                          <div className="w-7 h-7 bg-primary text-white rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0">
                            {idx + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-sm">{act.name}</div>
                            <div className="text-xs text-gray-text line-clamp-1">{act.description}</div>
                          </div>
                          <button onClick={() => {
                            const name = prompt('Activity name:', act.name);
                            if (name === null) return;
                            const description = prompt('Description:', act.description);
                            if (description === null) return;
                            const newActivities = [...(data.activities || [])];
                            newActivities[idx] = { name, description };
                            update('activities', newActivities);
                          }} className="text-gray-text hover:text-primary p-1">✏️</button>
                          <button onClick={() => {
                            update('activities', (data.activities || []).filter((_, i) => i !== idx));
                          }} className="text-red-500 hover:text-red-700 p-1">🗑</button>
                        </div>
                      ))}
                    </div>

                    {/* Add activity */}
                    {(data.activities || []).length < 10 && (
                      <button onClick={() => {
                        const name = prompt('Activity name (max 75):');
                        if (!name) return;
                        const description = prompt('Description (max 120):');
                        if (description === null) return;
                        update('activities', [...(data.activities || []), { name, description }]);
                      }} className="w-full bg-gray-bg hover:bg-gray-100 border border-dashed border-gray-border rounded-xl p-4 text-sm flex items-center justify-center gap-2 text-gray-text">
                        + Add activity
                      </button>
                    )}
                  </>
                )}

                {listingType === 'airport-transfer' && (
                  <>
                    <h3 className="font-bold text-lg mb-5">Service features</h3>
                    <Field label="Service type">
                      <select value={data.serviceType || ''} onChange={(e) => update('serviceType', e.target.value)} className="select">
                        <option value="">Select</option>
                        <option>One-way airport pickup</option>
                        <option>One-way airport drop-off</option>
                        <option>Round trip</option>
                        <option>Hourly chauffeur</option>
                      </select>
                    </Field>
                    <Field label="Vehicle class">
                      <select value={data.vehicleClass || ''} onChange={(e) => update('vehicleClass', e.target.value)} className="select">
                        <option value="">Select</option>
                        <option>Economy</option><option>Business</option>
                        <option>Luxury (Mercedes S-Class, BMW 7)</option>
                        <option>SUV (Cadillac Escalade, Range Rover)</option>
                        <option>Van (6-8 pax)</option>
                        <option>Bus (10+ pax)</option>
                      </select>
                    </Field>
                    <Field label="Max passengers">
                      <select value={data.maxPassengers || ''} onChange={(e) => update('maxPassengers', e.target.value)} className="select">
                        <option value="">Select</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20].map(p => <option key={p}>{p}</option>)}
                      </select>
                    </Field>
                    <Field label="Airport">
                      <select value={data.airport || ''} onChange={(e) => update('airport', e.target.value)} className="select">
                        <option value="">Select</option>
                        <option>Dubai International (DXB)</option>
                        <option>Al Maktoum (DWC)</option>
                        <option>Abu Dhabi International (AUH)</option>
                        <option>Sharjah International (SHJ)</option>
                      </select>
                    </Field>
                    <Field label="Luggage allowance">
                      <select value={data.luggage || ''} onChange={(e) => update('luggage', e.target.value)} className="select">
                        <option value="">Select</option>
                        <option>1 small bag</option><option>2 standard bags</option>
                        <option>3-4 bags</option><option>5+ bags</option>
                      </select>
                    </Field>
                    <Field label="Meet & greet">
                      <select value={data.meetGreet || ''} onChange={(e) => update('meetGreet', e.target.value)} className="select">
                        <option value="">Select</option>
                        <option>Standard pickup</option>
                        <option>Meet & greet at arrival hall</option>
                        <option>VIP fast-track + meet & greet</option>
                      </select>
                    </Field>
                  </>
                )}

                {listingType === 'stay' && (
                  <>
                    <h3 className="font-bold text-lg mb-5">Property details</h3>
                    <Field label="Property type">
                      <select value={data.propertyType || ''} onChange={(e) => update('propertyType', e.target.value)} className="select">
                        <option value="">Select</option>
                        <option>Apartment</option>
                        <option>Villa</option>
                        <option>Hotel room</option>
                        <option>Hotel apartment</option>
                        <option>Studio</option>
                        <option>Penthouse</option>
                        <option>Townhouse</option>
                      </select>
                    </Field>
                    <Field label="Bedrooms">
                      <select value={data.bedrooms || ''} onChange={(e) => update('bedrooms', e.target.value)} className="select">
                        <option value="">Select</option>
                        <option>Studio</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(b => <option key={b}>{b}</option>)}
                      </select>
                    </Field>
                    <Field label="Beds">
                      <select value={data.beds || ''} onChange={(e) => update('beds', e.target.value)} className="select">
                        <option value="">Select</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10].map(b => <option key={b}>{b}</option>)}
                      </select>
                    </Field>
                    <Field label="Bathrooms">
                      <select value={data.bathrooms || ''} onChange={(e) => update('bathrooms', e.target.value)} className="select">
                        <option value="">Select</option>
                        {[1, 2, 3, 4, 5, 6].map(b => <option key={b}>{b}</option>)}
                      </select>
                    </Field>
                    <Field label="Max guests">
                      <select value={data.maxGuests || ''} onChange={(e) => update('maxGuests', e.target.value)} className="select">
                        <option value="">Select</option>
                        {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map(g => <option key={g}>{g}</option>)}
                      </select>
                    </Field>
                  </>
                )}
              </div>
            )}

            {phase === 'features_2' && (
              <div>
                {listingType === 'car' && (
                  <>
                    <h3 className="font-bold text-lg mb-5">Other features</h3>
                    <Field label="Transmission">
                      <select value={data.transmission} onChange={(e) => update('transmission', e.target.value)} className="select">
                        <option value="">Select</option>
                        {transmissions.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </Field>
                    <Field label="Number of seats">
                      <select value={data.seats} onChange={(e) => update('seats', e.target.value)} className="select">
                        <option value="">Select</option>
                        {seats.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </Field>
                    <Field label="Engine">
                      <input value={data.engine} onChange={(e) => update('engine', e.target.value)}
                        placeholder="Petrol, 2.0L" className="input" />
                    </Field>
                    <Field label="Horse powers">
                      <input type="number" value={data.horsePower} onChange={(e) => update('horsePower', e.target.value)}
                        placeholder="256" className="input" />
                    </Field>
                  </>
                )}

                {listingType !== 'car' && (
                  <>
                    <h3 className="font-bold text-lg mb-2">What's included</h3>
                    <p className="text-sm text-gray-text mb-4">Add items that are included in your service.</p>

                    {/* Chip list */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {(data.includedItems || []).map((item, idx) => (
                        <div key={idx} className="bg-gray-bg border border-gray-border rounded-lg px-3 py-2 text-sm flex items-center gap-2">
                          <span>🔘 {item}</span>
                          <button onClick={() => {
                            update('includedItems', (data.includedItems || []).filter((_, i) => i !== idx));
                          }} className="text-gray-text hover:text-red-500">×</button>
                        </div>
                      ))}
                    </div>

                    {/* Add item input */}
                    <Field label="Add item">
                      <div className="flex gap-2">
                        <input
                          value={data.newIncludedItem || ''}
                          onChange={(e) => update('newIncludedItem', e.target.value)}
                          placeholder="e.g. 220V socket"
                          maxLength={75}
                          className="select flex-1"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && data.newIncludedItem?.trim()) {
                              e.preventDefault();
                              update('includedItems', [...(data.includedItems || []), data.newIncludedItem.trim()]);
                              update('newIncludedItem', '');
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!data.newIncludedItem?.trim()) return;
                            update('includedItems', [...(data.includedItems || []), data.newIncludedItem.trim()]);
                            update('newIncludedItem', '');
                          }}
                          className="bg-primary hover:bg-primary-dark text-white w-11 h-11 rounded-lg flex items-center justify-center text-xl"
                        >+</button>
                      </div>
                      <div className="text-xs text-gray-text mt-1">{(data.newIncludedItem || '').length}/75</div>
                    </Field>
                  </>
                )}
              </div>
            )}

            {/* TERMS */}
            {phase === 'terms' && (
              <div>
                <h3 className="font-bold text-lg mb-5">
                  {listingType === 'car' ? 'Set rental terms' :
                   listingType === 'yacht' ? 'Charter terms' :
                   listingType === 'things-to-do' ? 'Activity terms' :
                   listingType === 'airport-transfer' ? 'Service terms' :
                   listingType === 'stay' ? 'Booking terms' : 'Terms'}
                </h3>
                <div className="space-y-4">
                  {listingType === 'car' && (
                    <>
                      <ToggleField label="Minimum driver's age" value={data.minDriverAge}
                        onChange={(v) => update('minDriverAge', v)} type="select"
                        options={['18', '21', '25', '30']} />
                      <ToggleField label="Deposit amount" value={data.deposit}
                        onChange={(v) => update('deposit', v)} type="aed" />
                      <ToggleField label="Cancellation fee" value={data.cancellationFee}
                        onChange={(v) => update('cancellationFee', v)} type="aed" />
                      <ToggleField label="Free cancellation (days before booking)" value={data.freeCancellationDays}
                        onChange={(v) => update('freeCancellationDays', v)} type="select"
                        options={['1 day', '2 days', '3 days', '7 days']} />
                      <ToggleField label="Minimum rental period" value={data.minRentalPeriod}
                        onChange={(v) => update('minRentalPeriod', v)} type="select"
                        options={['1 day', '2 days', '3 days', '7 days']} />
                      <ToggleField label="Mileage limit period" value={data.mileageLimitPeriod}
                        onChange={(v) => update('mileageLimitPeriod', v)} type="select"
                        options={['1 day', '1 week', '1 month']} />

                      <div className="grid grid-cols-2 gap-3">
                        <Field label="Mileage limit (km)">
                          <input type="number" value={data.mileageLimit} onChange={(e) => update('mileageLimit', e.target.value)}
                            placeholder="Example: 250" className="input" />
                        </Field>
                        <Field label="Mileage overlimit charge">
                          <div className="flex">
                            <span className="bg-gray-bg border border-gray-border rounded-l-lg px-3 py-2.5 text-sm">AED</span>
                            <input type="number" value={data.mileageOverlimit} onChange={(e) => update('mileageOverlimit', e.target.value)}
                              placeholder="1,000.00" className="input rounded-l-none border-l-0 flex-1" />
                          </div>
                        </Field>
                      </div>
                    </>
                  )}

                  {listingType === 'yacht' && (
                    <>
                      <ToggleField label="Deposit amount" value={data.deposit}
                        onChange={(v) => update('deposit', v)} type="aed" />
                      <ToggleField label="Cancellation fee" value={data.cancellationFee}
                        onChange={(v) => update('cancellationFee', v)} type="aed" />
                      <ToggleField label="Free cancellation (days before)" value={data.freeCancellationDays}
                        onChange={(v) => update('freeCancellationDays', v)} type="select"
                        options={['1 day', '2 days', '3 days', '7 days']} />
                      <ToggleField label="Minimum charter duration" value={data.minDuration}
                        onChange={(v) => update('minDuration', v)} type="select"
                        options={['1 hour', '2 hours', '3 hours', '4 hours', '8 hours', 'Full day']} />
                      <ToggleField label="Maximum guests" value={data.maxGuests}
                        onChange={(v) => update('maxGuests', v)} type="select"
                        options={['4', '6', '8', '10', '12', '15', '20', '25', '30+']} />
                      <ToggleField label="Captain & crew included" value={data.crewIncluded}
                        onChange={(v) => update('crewIncluded', v)} type="select"
                        options={['Yes', 'No (extra fee)', 'Captain only']} />
                    </>
                  )}

                  {listingType === 'things-to-do' && (
                    <>
                      <ToggleField label="Category" value={data.category}
                        onChange={(v) => update('category', v)} type="select"
                        options={['Adventure', 'Tour & sightseeing', 'Water sports', 'Desert experience', 'Cultural', 'Theme parks', 'Spa & wellness', 'Food & dining']} />
                      <ToggleField label="Duration" value={data.duration}
                        onChange={(v) => update('duration', v)} type="select"
                        options={['1 hour', '2 hours', '3 hours', 'Half day (4-5 hours)', 'Full day (6-8 hours)', '2 days', '3+ days']} />
                      <ToggleField label="Group size" value={data.groupSize}
                        onChange={(v) => update('groupSize', v)} type="select"
                        options={['Private (1-4)', 'Small group (5-10)', 'Medium group (11-25)', 'Large group (26+)']} />
                      <ToggleField label="Deposit amount" value={data.deposit}
                        onChange={(v) => update('deposit', v)} type="aed" />
                      <ToggleField label="Cancellation fee" value={data.cancellationFee}
                        onChange={(v) => update('cancellationFee', v)} type="aed" />
                      <ToggleField label="Free cancellation (days before booking)" value={data.freeCancellationDays}
                        onChange={(v) => update('freeCancellationDays', v)} type="select"
                        options={['1 day', '2 days', '3 days', '7 days']} />
                      <ToggleField label="Activity level" value={data.activityLevel}
                        onChange={(v) => update('activityLevel', v)} type="select"
                        options={['Light activity', 'Moderate activity', 'Challenging', 'Extreme']} />
                      <ToggleField label="Maximum guests" value={data.maxGuests}
                        onChange={(v) => update('maxGuests', v)} type="select"
                        options={['1', '2', '4', '6', '7', '10', '15', '20', '25+']} />
                      <ToggleField label="Minimum guest age (y.o)" value={data.minAge}
                        onChange={(v) => update('minAge', v)} type="select"
                        options={['1', '5', '8', '12', '16', '18', '21']} />
                    </>
                  )}

                  {listingType === 'airport-transfer' && (
                    <>
                      <ToggleField label="Cancellation fee" value={data.cancellationFee}
                        onChange={(v) => update('cancellationFee', v)} type="aed" />
                      <ToggleField label="Free cancellation (hours before pickup)" value={data.freeCancellationHours}
                        onChange={(v) => update('freeCancellationHours', v)} type="select"
                        options={['1 hour', '3 hours', '6 hours', '12 hours', '24 hours', '48 hours']} />
                      <ToggleField label="Free wait time (minutes)" value={data.freeWaitTime}
                        onChange={(v) => update('freeWaitTime', v)} type="select"
                        options={['15 min', '30 min', '45 min', '60 min', '90 min']} />
                      <ToggleField label="Extra wait charge per hour" value={data.extraWaitCharge}
                        onChange={(v) => update('extraWaitCharge', v)} type="aed" />
                      <ToggleField label="Child seat available" value={data.childSeat}
                        onChange={(v) => update('childSeat', v)} type="select"
                        options={['Free of charge', 'On request', 'Not available']} />
                    </>
                  )}

                  {listingType === 'stay' && (
                    <>
                      <ToggleField label="Deposit amount" value={data.deposit}
                        onChange={(v) => update('deposit', v)} type="aed" />
                      <ToggleField label="Cleaning fee" value={data.cleaningFee}
                        onChange={(v) => update('cleaningFee', v)} type="aed" />
                      <ToggleField label="Free cancellation (days before check-in)" value={data.freeCancellationDays}
                        onChange={(v) => update('freeCancellationDays', v)} type="select"
                        options={['1 day', '2 days', '3 days', '7 days', '14 days', '30 days']} />
                      <ToggleField label="Minimum stay" value={data.minStay}
                        onChange={(v) => update('minStay', v)} type="select"
                        options={['1 night', '2 nights', '3 nights', '7 nights', '30 nights']} />
                      <ToggleField label="Check-in time" value={data.checkInTime}
                        onChange={(v) => update('checkInTime', v)} type="select"
                        options={['12:00', '14:00', '15:00', '16:00']} />
                      <ToggleField label="Check-out time" value={data.checkOutTime}
                        onChange={(v) => update('checkOutTime', v)} type="select"
                        options={['10:00', '11:00', '12:00']} />
                      <ToggleField label="Smoking allowed" value={data.smoking}
                        onChange={(v) => update('smoking', v)} type="select"
                        options={['No', 'Yes', 'Outdoor only']} />
                      <ToggleField label="Pets allowed" value={data.pets}
                        onChange={(v) => update('pets', v)} type="select"
                        options={['No', 'Yes', 'On request']} />

                      {/* Amenities multi-chip */}
                      <div className="border-t border-gray-border pt-4 mt-4">
                        <label className="block text-sm font-medium mb-2">Property amenities</label>
                        <div className="flex flex-wrap gap-2">
                          {['WiFi', 'Pool', 'Gym', 'Parking', 'Kitchen', 'Air conditioning', 'Washing machine', 'Sea view', 'Balcony', 'Pet friendly'].map(a => {
                            const selected = (data.amenities || []).includes(a);
                            return (
                              <button key={a} type="button"
                                onClick={() => {
                                  const cur = data.amenities || [];
                                  update('amenities', selected ? cur.filter(x => x !== a) : [...cur, a]);
                                }}
                                className={`px-3 py-1.5 rounded-full text-sm border ${
                                  selected ? 'bg-primary text-white border-primary' : 'bg-white border-gray-border text-gray-700'
                                }`}>
                                {a}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* PRICE */}
            {phase === 'price' && (
              <div>
                <h3 className="font-bold text-lg mb-1">
                  {listingType === 'things-to-do' ? 'Set the schedule and price' : 'Price'}
                </h3>
                <p className="text-sm text-gray-text mb-5">
                  {listingType === 'car' && 'You can set daily and monthly payments for a single listing.'}
                  {listingType === 'yacht' && 'Set hourly and daily charter rates.'}
                  {listingType === 'things-to-do' && 'Add availability and pricing for each day of the week.'}
                  {listingType === 'airport-transfer' && 'Set fixed price per trip or hourly rate.'}
                  {listingType === 'stay' && 'Set nightly and monthly rates for your property.'}
                </p>
                <div className="space-y-4">
                  {listingType === 'car' && (
                    <>
                      <ToggleField label="Daily price" value={data.dailyPrice}
                        onChange={(v) => update('dailyPrice', v)} type="aed" />
                      <ToggleField label="Monthly price" value={data.monthlyPrice}
                        onChange={(v) => update('monthlyPrice', v)} type="aed" />
                    </>
                  )}
                  {listingType === 'yacht' && (
                    <>
                      <ToggleField label="Price per hour" value={data.pricePerHour}
                        onChange={(v) => update('pricePerHour', v)} type="aed" />
                      <ToggleField label="Price per day (8 hours)" value={data.pricePerDay}
                        onChange={(v) => update('pricePerDay', v)} type="aed" />
                      <ToggleField label="Sunset cruise (3 hrs)" value={data.sunsetPrice}
                        onChange={(v) => update('sunsetPrice', v)} type="aed" />
                    </>
                  )}
                  {listingType === 'things-to-do' && (
                    <ScheduleTable schedule={data.schedule || {}}
                      onChange={(s) => update('schedule', s)} />
                  )}
                  {listingType === 'airport-transfer' && (
                    <>
                      <ToggleField label="Price per trip" value={data.pricePerTrip}
                        onChange={(v) => update('pricePerTrip', v)} type="aed" />
                      <ToggleField label="Price per hour" value={data.pricePerHour}
                        onChange={(v) => update('pricePerHour', v)} type="aed" />
                      <ToggleField label="Round trip discount (%)" value={data.roundTripDiscount}
                        onChange={(v) => update('roundTripDiscount', v)} type="select"
                        options={['0%', '5%', '10%', '15%', '20%']} />
                    </>
                  )}
                  {listingType === 'stay' && (
                    <>
                      <ToggleField label="Price per night" value={data.pricePerNight}
                        onChange={(v) => update('pricePerNight', v)} type="aed" />
                      <ToggleField label="Weekly price" value={data.weeklyPrice}
                        onChange={(v) => update('weeklyPrice', v)} type="aed" />
                      <ToggleField label="Monthly price" value={data.monthlyPrice}
                        onChange={(v) => update('monthlyPrice', v)} type="aed" />
                    </>
                  )}
                </div>
              </div>
            )}
          </StepModal>
        )}
      </div>
      <Styles />
    </div>
  );
}

// =========== Wrappers ===========
function SimpleModal({ title, children, onClose, onBack, onNext }) {
  return (
    <>
      <div className="flex items-center justify-end px-5 py-4 border-b border-gray-border">
        <button onClick={onClose} className="p-1 hover:bg-gray-bg rounded-lg"><X size={18} /></button>
      </div>
      <div className="flex-1 overflow-y-auto p-8">{children}</div>
      <div className="flex items-center justify-between px-5 py-4 border-t border-gray-border">
        {onBack ? (
          <button onClick={onBack}
            className="px-4 py-2 bg-gray-bg hover:bg-gray-200 rounded-lg text-sm font-medium">
            Back
          </button>
        ) : <div></div>}
        <button onClick={onNext}
          className="bg-dark hover:bg-gray-800 text-white px-5 py-2 rounded-lg text-sm font-medium">
          Next
        </button>
      </div>
    </>
  );
}

function StepModal({ phase, completedGroups, listingType, children, onClose, onBack, onNext, onSubmit, submitting, isLast }) {
  // Group nomi va step indeksi (sub-step)
  const groupMap = {
    'main_1': { group: 'Main', step: 1, total: 3 },
    'main_2': { group: 'Main', step: 2, total: 3 },
    'main_3': { group: 'Main', step: 3, total: 3 },
    'gallery_1': { group: 'Gallery', step: 1, total: 3 },
    'gallery_2': { group: 'Gallery', step: 2, total: 3 },
    'gallery_3': { group: 'Gallery', step: 3, total: 3 },
    'features_1': { group: 'Features', step: 1, total: 2 },
    'features_2': { group: 'Features', step: 2, total: 2 },
    'terms': { group: 'Terms', step: 1, total: 1 },
    'price': { group: listingType === 'things-to-do' ? 'Time & Price' : 'Price', step: 1, total: 1 }
  };
  const info = groupMap[phase] || { group: 'Main', step: 1, total: 3 };
  const stepGroups = getStepGroups(listingType);

  return (
    <>
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-border">
        <div className="text-sm text-gray-text">
          <strong className="text-dark">{info.group}</strong> step {info.step} of {info.total}
        </div>
        <button onClick={onClose} className="p-1 hover:bg-gray-bg rounded-lg"><X size={18} /></button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar steps */}
        <aside className="w-48 border-r border-gray-border p-4 hidden md:block">
          <div className="text-xs text-gray-text mb-3">Steps</div>
          <nav className="space-y-1">
            {stepGroups.map(g => {
              const isActive = info.group === g;
              const isComplete = completedGroups.includes(g);
              return (
                <div key={g}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm ${
                    isActive ? 'bg-gray-bg font-medium' : 'text-gray-text'
                  }`}>
                  <span>{g}</span>
                  {isComplete && (
                    <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                      <Check size={10} className="text-white" />
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">{children}</div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-5 py-4 border-t border-gray-border">
        <button onClick={onBack}
          className="px-4 py-2 bg-gray-bg hover:bg-gray-200 rounded-lg text-sm font-medium">
          Back
        </button>
        {isLast ? (
          <button onClick={onSubmit} disabled={submitting}
            className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-60">
            {submitting && <Loader2 className="animate-spin" size={14} />}
            Submit listing
          </button>
        ) : (
          <button onClick={onNext}
            className="bg-dark hover:bg-gray-800 text-white px-5 py-2 rounded-lg text-sm font-medium">
            Next
          </button>
        )}
      </div>
    </>
  );
}

// =========== Helpers ===========
function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label className="block text-sm text-gray-text mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function BookingOption({ selected, onClick, title, desc }) {
  return (
    <button onClick={onClick} type="button"
      className={`relative w-full text-left border rounded-xl p-4 transition ${
        selected ? 'border-primary' : 'border-gray-border hover:border-gray-400'
      }`}>
      {selected && (
        <div className="absolute top-3 right-3 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
          <Check size={12} className="text-white" />
        </div>
      )}
      <div className="font-semibold text-sm mb-1">{title}</div>
      <p className="text-xs text-gray-text">{desc}</p>
    </button>
  );
}

function PhoneInput({ value, onChange }) {
  return (
    <div className="flex">
      <select className="bg-white border border-gray-border rounded-l-lg px-2 py-2.5 text-sm border-r-0">
        <option>US</option><option>AE</option><option>UZ</option>
      </select>
      <input value={value || ''} onChange={(e) => onChange(e.target.value)}
        placeholder="+1 (555) 000-0000" className="input rounded-l-none flex-1" />
    </div>
  );
}

function ToggleField({ label, value, onChange, type, options }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-1">
        <label className="block text-sm text-gray-text mb-1.5">{label}</label>
        {type === 'select' ? (
          <select value={value.value} onChange={(e) => onChange({ ...value, value: e.target.value })}
            disabled={!value.enabled} className="select">
            {(options || []).map(o => <option key={o}>{o}</option>)}
          </select>
        ) : type === 'aed' ? (
          <div className="flex">
            <span className="bg-white border border-gray-border rounded-l-lg px-3 py-2.5 text-sm">AED</span>
            <input type="number" value={value.value} onChange={(e) => onChange({ ...value, value: e.target.value })}
              disabled={!value.enabled}
              placeholder="1,000.00" className="input rounded-l-none border-l-0 flex-1" />
          </div>
        ) : null}
      </div>
      <div className="pt-7">
        <Toggle on={value.enabled} onChange={() => onChange({ ...value, enabled: !value.enabled })} />
      </div>
    </div>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button onClick={onChange} type="button"
      className={`relative w-11 h-6 rounded-full transition flex-shrink-0 ${on ? 'bg-primary' : 'bg-gray-300'}`}>
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition ${on ? 'translate-x-5' : ''}`}></span>
    </button>
  );
}

function FileUploader({ value, onChange, multi, files, onAdd, onRemove, onReorder, type, accept = 'image/*', single }) {
  const [uploading, setUploading] = useState(false);
  const [drag, setDrag] = useState(false);

  const upload = async (file) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('type', type || 'cars');
      const { data } = await api.post(`/upload/single?type=${type || 'cars'}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (multi) onAdd(data.url);
      else onChange(data.url);
    } catch { toast.error('Yuklanmadi'); }
    finally { setUploading(false); }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files?.[0];
    if (file) upload(file);
  };

  return (
    <div className="space-y-3">
      <label
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={handleDrop}
        className={`block border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${
          drag ? 'border-primary bg-primary-light/20' : 'border-gray-border hover:border-primary'
        }`}>
        {uploading ? (
          <Loader2 className="animate-spin mx-auto text-primary" size={24} />
        ) : (
          <CloudUpload className="mx-auto text-gray-text" size={28} />
        )}
        <div className="mt-2 text-sm font-semibold">Choose a file or drag & drop it here.</div>
        <div className="text-xs text-gray-text">txt, docx, pdf, jpeg, xlsx — Up to 50MB</div>
        <div className="inline-block mt-3 border border-gray-border rounded-lg px-4 py-1.5 text-sm hover:bg-gray-bg">
          Browse files
        </div>
        <input type="file" accept={accept} className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }} />
      </label>

      {/* Single image preview */}
      {single && value && (
        <div className="flex items-center gap-3 border border-gray-border rounded-lg p-2 max-w-md">
          <img src={IMG(value)} alt="" className="w-16 h-16 rounded object-cover" />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">{value.split('/').pop()}</div>
          </div>
          <button onClick={() => onChange('')} className="p-1 hover:bg-gray-bg rounded">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Multi files list */}
      {multi && files?.length > 0 && (
        <div className="space-y-2">
          {files.map((f, i) => {
            const isVideo = /\.(mp4|mov|webm|avi|mkv)$/i.test(f);
            return (
              <div key={i} className="flex items-center gap-3 border border-gray-border rounded-lg p-2">
                <GripVertical size={14} className="text-gray-text cursor-grab" />
                {isVideo ? (
                  <video src={IMG(f)} className="w-12 h-10 rounded object-cover bg-black"
                    muted playsInline />
                ) : (
                  <img src={IMG(f)} alt="" className="w-10 h-10 rounded object-cover" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-sm truncate flex items-center gap-1">
                    {isVideo && '🎬'} {f.split('/').pop()}
                  </div>
                  <div className="text-xs text-gray-text">{isVideo ? 'Video' : 'Image'}</div>
                </div>
                <button onClick={() => onRemove(i)} className="p-1 hover:bg-gray-bg rounded text-gray-text">
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Styles() {
  return (
    <style jsx global>{`
      .input, .select {
        width: 100%;
        padding: 0.625rem 0.75rem;
        border: 1px solid #E5E7EB;
        border-radius: 0.5rem;
        font-size: 0.875rem;
        outline: none;
        transition: border-color 0.2s;
        background: white;
      }
      .input:focus, .select:focus { border-color: #1ABC7B; }
      .select { padding-right: 2rem; }
    `}</style>
  );
}

// =========== Schedule Table (Things to do) ===========
function ScheduleTable({ schedule, onChange }) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const [editDay, setEditDay] = useState(null);

  const toggleDay = (day) => {
    const current = schedule[day];
    if (current?.enabled) {
      onChange({ ...schedule, [day]: { ...current, enabled: false } });
    } else {
      setEditDay(day);
    }
  };

  const saveDay = (day, options) => {
    onChange({ ...schedule, [day]: { enabled: true, options } });
    setEditDay(null);
  };

  return (
    <>
      <div className="space-y-2">
        {days.map(day => {
          const d = schedule[day];
          const enabled = d?.enabled;
          const optionsCount = d?.options?.length || 0;
          return (
            <div key={day} className="border border-gray-border rounded-lg p-3 flex items-center gap-3">
              <div className="flex-1">
                <div className="font-medium text-sm">{day}</div>
                {enabled && optionsCount > 0 && (
                  <button onClick={() => setEditDay(day)} type="button"
                    className="text-xs text-primary hover:underline mt-0.5">
                    {optionsCount} option{optionsCount > 1 ? 's' : ''}
                  </button>
                )}
              </div>
              {enabled && (
                <button onClick={() => setEditDay(day)} type="button"
                  className="p-1.5 hover:bg-gray-bg rounded-lg">
                  <Edit2 size={14} className="text-gray-text" />
                </button>
              )}
              {enabled ? (
                <button onClick={() => toggleDay(day)} type="button"
                  className="w-10 h-6 bg-primary rounded-full relative transition">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full"></div>
                </button>
              ) : (
                <button onClick={() => toggleDay(day)} type="button"
                  className="w-7 h-7 border border-gray-border rounded-full flex items-center justify-center hover:bg-gray-bg">
                  <Plus size={14} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {editDay && (
        <ScheduleModal day={editDay} initial={schedule[editDay]?.options}
          onSave={(opts) => saveDay(editDay, opts)} onClose={() => setEditDay(null)} />
      )}
    </>
  );
}

function ScheduleModal({ day, initial, onSave, onClose }) {
  const [options, setOptions] = useState(
    initial && initial.length > 0 ? initial : [{ start: '07:00', end: '20:00', adult: '', child: '' }]
  );

  const updateOpt = (i, field, val) => {
    const next = [...options];
    next[i] = { ...next[i], [field]: val };
    setOptions(next);
  };
  const removeOpt = (i) => setOptions(options.filter((_, idx) => idx !== i));
  const addOpt = () => setOptions([...options, { start: '07:00', end: '20:00', adult: '', child: '' }]);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[60] p-4" onClick={onClose}>
      <div className="bg-white rounded-xl w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
        <div className="p-5">
          <div className="font-bold mb-1">{day}</div>
          <p className="text-xs text-gray-text mb-4">Set options and price.</p>

          <div className="space-y-4">
            {options.map((opt, i) => (
              <div key={i} className="border border-gray-border rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium">⋮⋮ Option {i + 1}</div>
                  {options.length > 1 && (
                    <button onClick={() => removeOpt(i)} className="p-1 hover:bg-gray-bg rounded">
                      <X size={14} />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <input type="time" value={opt.start} onChange={(e) => updateOpt(i, 'start', e.target.value)}
                    className="border border-gray-border rounded px-2 py-1.5 text-xs" />
                  <input type="time" value={opt.end} onChange={(e) => updateOpt(i, 'end', e.target.value)}
                    className="border border-gray-border rounded px-2 py-1.5 text-xs" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 border border-gray-border rounded px-2 py-1.5">
                    <span className="text-xs text-gray-text w-10">Adult</span>
                    <input type="number" placeholder="0" value={opt.adult}
                      onChange={(e) => updateOpt(i, 'adult', e.target.value)}
                      className="flex-1 text-xs outline-none" />
                    <span className="text-xs text-gray-text">AED</span>
                  </div>
                  <div className="flex items-center gap-2 border border-gray-border rounded px-2 py-1.5">
                    <span className="text-xs text-gray-text w-10">Child</span>
                    <input type="number" placeholder="0" value={opt.child}
                      onChange={(e) => updateOpt(i, 'child', e.target.value)}
                      className="flex-1 text-xs outline-none" />
                    <span className="text-xs text-gray-text">AED</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={addOpt} type="button"
            className="text-sm text-gray-text hover:text-dark mt-3 flex items-center gap-1">
            <Plus size={14} /> Add option
          </button>
        </div>

        <div className="border-t border-gray-border p-4 flex gap-2 justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-lg hover:bg-gray-bg">Cancel</button>
          <button onClick={() => onSave(options)} className="px-4 py-2 bg-primary text-white text-sm rounded-lg">Save</button>
        </div>
      </div>
    </div>
  );
}
