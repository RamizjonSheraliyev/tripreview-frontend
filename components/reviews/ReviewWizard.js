'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  X, Search, Star, ArrowLeft, Loader2, CloudUpload, GripVertical, CheckCircle2, Home
} from 'lucide-react';
import api, { IMG } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

const emojiOptions = [
  { key: 5, emoji: '🤩', label: 'Very satisfied' },
  { key: 4, emoji: '🙂', label: 'Satisfied' },
  { key: 3, emoji: '😐', label: 'Neutral' },
  { key: 2, emoji: '☹️', label: 'Unsatisfied' },
  { key: 1, emoji: '😞', label: 'Very unsatisfied' }
];

const ratingOptions = [
  { key: 5, emoji: '🤩', label: 'Excellent' },
  { key: 4, emoji: '🙂', label: 'Good' },
  { key: 3, emoji: '😐', label: 'Fair' },
  { key: 2, emoji: '☹️', label: 'Poor' },
  { key: 1, emoji: '😞', label: 'Very poor' }
];

export default function ReviewWizard({ open, onClose, prefilled }) {
  const router = useRouter();
  const { user } = useAuth();

  // Phase: select | listing_rate | company_rate | detailed | describe | media | preview | thank_you
  const [phase, setPhase] = useState('select');

  // Selected target
  const [target, setTarget] = useState(null); // {type, id, slug, name, image, company, rating, reviewsCount}

  // Search
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);

  // Ratings
  const [listingRating, setListingRating] = useState(null);
  const [companyRating, setCompanyRating] = useState(null);
  const [valueForMoney, setValueForMoney] = useState(null);
  const [communication, setCommunication] = useState(null);
  const [serviceQuality, setServiceQuality] = useState(null);

  // Content
  const [body, setBody] = useState('');
  const [title, setTitle] = useState('');
  const [media, setMedia] = useState([]);

  const [submitting, setSubmitting] = useState(false);
  const [submittedReview, setSubmittedReview] = useState(null);

  // Pre-filled (URL parametri orqali)
  useEffect(() => {
    if (prefilled?.car) {
      setTarget({
        type: 'car',
        id: prefilled.car._id,
        slug: prefilled.car.slug,
        name: prefilled.car.title,
        image: prefilled.car.mainImage,
        company: prefilled.car.company,
        rating: prefilled.car.rating,
        reviewsCount: prefilled.car.reviewsCount
      });
      setPhase('listing_rate');
    } else if (prefilled?.company) {
      setTarget({
        type: 'company',
        id: prefilled.company._id,
        slug: prefilled.company.slug,
        name: prefilled.company.name,
        image: prefilled.company.logo,
        rating: prefilled.company.rating,
        reviewsCount: prefilled.company.reviewsCount
      });
      setPhase('company_rate');
    }
  }, [prefilled, open]);

  // Reset state when modal closes
  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setPhase('select');
        setTarget(null);
        setSearchQuery('');
        setSearchResults([]);
        setListingRating(null);
        setCompanyRating(null);
        setValueForMoney(null);
        setCommunication(null);
        setServiceQuality(null);
        setBody('');
        setTitle('');
        setMedia([]);
        setSubmittedReview(null);
      }, 300);
    }
  }, [open]);

  if (!open) return null;

  // Search
  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;
    setSearching(true);
    try {
      const [carsRes, companiesRes] = await Promise.all([
        api.get(`/cars?search=${encodeURIComponent(searchQuery)}&limit=5`).catch(() => ({ data: { cars: [] } })),
        api.get(`/companies?search=${encodeURIComponent(searchQuery)}&limit=5`).catch(() => ({ data: { companies: [] } }))
      ]);
      const results = [
        ...(companiesRes.data.companies || []).map(c => ({
          type: 'company', id: c._id, slug: c.slug, name: c.name, image: c.logo,
          isVerified: c.isVerified, rating: c.rating, reviewsCount: c.reviewsCount
        })),
        ...(carsRes.data.cars || []).map(c => ({
          type: 'car', id: c._id, slug: c.slug, name: c.title, image: c.mainImage,
          company: c.company, rating: c.rating, reviewsCount: c.reviewsCount
        }))
      ];
      setSearchResults(results);
    } catch { toast.error('Qidiruv xatosi'); }
    finally { setSearching(false); }
  };

  // Media upload
  const uploadMedia = async (file) => {
    if (!user) return toast.error('Iltimos, login qiling');
    if (media.length >= 5) return toast.error('Maks 5 ta fayl');
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('type', 'reviews');
      const { data } = await api.post('/upload/single?type=reviews', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMedia([...media, { url: data.url, name: file.name, size: file.size }]);
    } catch { toast.error('Yuklanmadi'); }
  };

  // Navigation
  const next = () => {
    if (phase === 'select') {
      if (!target) return toast.error('Avval tanlang');
      // Agar car tanlasa: listing_rate → company_rate
      // Agar company tanlasa: company_rate (listingni o'tkazib yuboramiz)
      setPhase(target.type === 'car' ? 'listing_rate' : 'company_rate');
    } else if (phase === 'listing_rate') {
      if (!listingRating) return toast.error('Bahoni tanlang');
      setPhase('company_rate');
    } else if (phase === 'company_rate') {
      if (!companyRating) return toast.error('Bahoni tanlang');
      setPhase('detailed');
    } else if (phase === 'detailed') {
      if (!valueForMoney || !communication || !serviceQuality) return toast.error('Barcha bahoni qo\'ying');
      setPhase('describe');
    } else if (phase === 'describe') {
      if (body.trim().length < 50) return toast.error('Kamida 50 ta belgi yozing');
      setPhase('media');
    } else if (phase === 'media') {
      setPhase('preview');
    }
  };

  const back = () => {
    if (phase === 'listing_rate') setPhase('select');
    else if (phase === 'company_rate') setPhase(target?.type === 'car' ? 'listing_rate' : 'select');
    else if (phase === 'detailed') setPhase('company_rate');
    else if (phase === 'describe') setPhase('detailed');
    else if (phase === 'media') setPhase('describe');
    else if (phase === 'preview') setPhase('media');
  };

  // Submit
  const handleSubmit = async () => {
    if (!user) {
      toast.error('Login qiling');
      onClose();
      router.push('/login?redirect=/');
      return;
    }

    setSubmitting(true);
    try {
      const overallRating = target.type === 'car' ? listingRating : companyRating;
      const payload = {
        overallRating,
        valueForMoney: valueForMoney || overallRating,
        communication: communication || overallRating,
        serviceQuality: serviceQuality || overallRating,
        title,
        body,
        images: media.map(m => m.url)
      };
      if (target.type === 'car') {
        payload.car = target.id;
      } else {
        payload.company = target.id;
      }

      const { data } = await api.post('/reviews', payload);
      setSubmittedReview(data);
      setPhase('thank_you');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        {phase !== 'thank_you' && (
          <div className="flex items-center justify-end px-5 py-3 border-b border-gray-border">
            <button onClick={onClose} className="p-1 hover:bg-gray-bg rounded-lg">
              <X size={18} />
            </button>
          </div>
        )}

        {/* Target header (rating phaselarda) */}
        {target && ['listing_rate', 'company_rate', 'detailed', 'describe', 'media', 'preview'].includes(phase) && (
          <div className="flex items-center gap-3 px-5 py-3 border-b border-gray-border bg-gray-bg/30">
            <div className="w-10 h-10 bg-white rounded overflow-hidden flex-shrink-0 border border-gray-border">
              {target.image ? <img src={IMG(target.image)} alt="" className="w-full h-full object-contain" /> : <div className="w-full h-full bg-gray-bg"></div>}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className="font-bold text-sm truncate">{target.name}</span>
                {target.isVerified && <CheckCircle2 className="text-primary flex-shrink-0" size={12} />}
              </div>
              <div className="flex items-center gap-1 text-xs">
                <span className="font-semibold">{target.rating?.toFixed(1) || '4.8'}</span>
                <div className="flex text-primary">★★★★★</div>
                <span className="text-gray-text">({target.reviewsCount || 106})</span>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">

          {/* Step: Select */}
          {phase === 'select' && (
            <div>
              <h2 className="text-lg font-bold mb-1">Review company or service</h2>
              <p className="text-sm text-gray-text mb-5">Search by name to find what you want to review.</p>

              <form onSubmit={handleSearch} className="flex items-center bg-white border border-gray-border rounded-lg overflow-hidden mb-3">
                <Search className="ml-3 text-gray-text" size={18} />
                <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search company or service" className="flex-1 px-3 py-2.5 text-sm outline-none" />
                <button type="submit" className="text-primary px-4 py-2.5 text-sm">
                  {searching ? <Loader2 className="animate-spin" size={14} /> : '🔍'}
                </button>
              </form>

              {searchResults.length > 0 && (
                <div className="border border-gray-border rounded-lg divide-y divide-gray-border max-h-72 overflow-y-auto">
                  {searchResults.map((r, i) => (
                    <button key={i} onClick={() => setTarget(r)}
                      className={`w-full flex items-center gap-3 p-3 text-left transition ${
                        target?.id === r.id ? 'bg-primary-light/30' : 'hover:bg-gray-bg/40'
                      }`}>
                      <div className="w-10 h-10 bg-gray-bg rounded overflow-hidden flex-shrink-0">
                        {r.image ? <img src={IMG(r.image)} alt="" className="w-full h-full object-cover" /> : <span className="flex items-center justify-center w-full h-full text-xs">?</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium flex items-center gap-1 truncate">
                          {r.name}
                          {r.isVerified && <CheckCircle2 className="text-primary flex-shrink-0" size={12} />}
                        </div>
                        <div className="text-xs text-gray-text">{r.type === 'company' ? '🏢 Company' : '🚗 Car'}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step: Listing rate */}
          {phase === 'listing_rate' && (
            <EmojiRatingStep
              title={`Rate your experience with "${target.name}"`}
              subtitle="Select the option that best describes your experience"
              options={emojiOptions}
              value={listingRating}
              onChange={setListingRating} />
          )}

          {/* Step: Company rate */}
          {phase === 'company_rate' && (
            <EmojiRatingStep
              title={`Rate your experience with "${target.type === 'company' ? target.name : (target.company?.name || 'Company')}"`}
              subtitle="Select the option that best describes your experience"
              options={emojiOptions}
              value={companyRating}
              onChange={setCompanyRating} />
          )}

          {/* Step: Detailed */}
          {phase === 'detailed' && (
            <div>
              <h2 className="text-lg font-bold mb-1">How would you rate?</h2>
              <p className="text-sm text-gray-text mb-5">Detailed feedback for each aspect</p>

              <DetailedRatingBlock
                title="Value for money"
                subtitle="Select the option that best describes price-product ratio"
                options={ratingOptions} value={valueForMoney} onChange={setValueForMoney} />

              <DetailedRatingBlock
                title="How would you communication?"
                subtitle="Select the option that best describes car condition"
                options={ratingOptions} value={communication} onChange={setCommunication} />

              <DetailedRatingBlock
                title="Service quality"
                subtitle="Select the option that best describes Staff service"
                options={ratingOptions} value={serviceQuality} onChange={setServiceQuality} />
            </div>
          )}

          {/* Step: Describe */}
          {phase === 'describe' && (
            <div>
              <h2 className="text-lg font-bold mb-1">Describe your experience</h2>
              <p className="text-sm text-gray-text mb-5">Please describe your experience with "{target.name}" in detail</p>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1.5">Write your review</label>
                <textarea rows={6} value={body} onChange={(e) => setBody(e.target.value)}
                  placeholder="Enter a description..."
                  className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm resize-none" />
                <div className="text-xs text-gray-text mt-1">min 100</div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Title your review</label>
                <input maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)}
                  placeholder="Briefly about your experience"
                  className="w-full px-3 py-2.5 border border-gray-border rounded-lg outline-none focus:border-primary text-sm" />
                <div className="text-xs text-gray-text mt-1 text-right">{title.length}/120</div>
              </div>
            </div>
          )}

          {/* Step: Media */}
          {phase === 'media' && (
            <div>
              <h2 className="text-lg font-bold mb-1">Add images and videos</h2>
              <p className="text-sm text-gray-text mb-5">Attach media content to help others better understand your experience</p>

              <label className="block border-2 border-dashed border-gray-border rounded-xl p-8 text-center cursor-pointer hover:border-primary transition">
                <CloudUpload className="mx-auto text-gray-text" size={28} />
                <div className="mt-2 text-sm font-semibold">Choose a file or drag & drop it here.</div>
                <div className="text-xs text-gray-text">pdf, jpeg — Up to 50MB</div>
                <div className="inline-block mt-3 border border-gray-border rounded-lg px-4 py-1.5 text-sm hover:bg-gray-bg">
                  Browse files
                </div>
                <input type="file" accept="image/*,video/*" className="hidden"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadMedia(f); }} />
              </label>

              {media.length > 0 && (
                <div className="space-y-2 mt-3">
                  {media.map((m, i) => {
                    const isVideo = /\.(mp4|mov|webm)$/i.test(m.name);
                    return (
                      <div key={i} className="flex items-center gap-3 border border-gray-border rounded-lg p-2">
                        <GripVertical size={14} className="text-gray-text" />
                        {isVideo ? (
                          <video src={IMG(m.url)} className="w-12 h-10 rounded object-cover bg-black" muted />
                        ) : (
                          <img src={IMG(m.url)} alt="" className="w-10 h-10 rounded object-cover" />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="text-sm truncate">{m.name}</div>
                          <div className="text-xs text-gray-text">{Math.round((m.size || 0) / 1024)} kb</div>
                        </div>
                        <button onClick={() => setMedia(media.filter((_, idx) => idx !== i))}
                          className="p-1 hover:bg-gray-bg rounded text-gray-text">
                          <X size={14} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Step: Preview */}
          {phase === 'preview' && (
            <div>
              <h2 className="text-lg font-bold mb-1 text-center">Congratulations</h2>
              <p className="text-sm text-gray-text mb-5 text-center">Your review is ready for publication.</p>

              <div className="bg-gray-bg/30 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-full bg-primary-light text-primary flex items-center justify-center font-bold text-sm">
                    {user?.firstName?.[0] || 'U'}
                  </div>
                  <div className="font-semibold text-sm">{user?.firstName} {user?.lastName}</div>
                </div>

                <div className="flex text-primary text-sm mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < (target.type === 'car' ? listingRating : companyRating) ? 'fill-primary' : ''} />
                  ))}
                </div>

                {title && <h3 className="font-bold text-sm mb-1">{title}</h3>}
                <p className="text-sm text-gray-text leading-relaxed mb-3">{body}</p>

                {media.length > 0 && (
                  <div className="flex gap-2 mb-3 flex-wrap">
                    {media.map((m, i) => (
                      <div key={i} className="w-20 h-16 rounded overflow-hidden bg-gray-bg">
                        <img src={IMG(m.url)} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                <div className="text-xs text-gray-text">
                  Written {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>
            </div>
          )}

          {/* Step: Thank you */}
          {phase === 'thank_you' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-primary-light text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={36} />
              </div>
              <h2 className="text-2xl font-bold mb-2">Thank you</h2>
              <p className="text-sm text-gray-text mb-6 max-w-md mx-auto">
                Your review has been successfully submitted for confirmation. It will be available within 48 hours.
              </p>
              <button onClick={() => {
                onClose();
                router.push('/');
              }} className="bg-dark hover:bg-gray-800 text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 mx-auto transition">
                <Home size={16} /> Home
              </button>
            </div>
          )}

        </div>

        {/* Footer */}
        {phase !== 'thank_you' && (
          <div className="flex items-center justify-between px-5 py-4 border-t border-gray-border">
            {phase === 'select' ? (
              <div></div>
            ) : (
              <button onClick={back}
                className="flex items-center gap-1 px-4 py-2 bg-gray-bg hover:bg-gray-200 rounded-lg text-sm font-medium">
                <ArrowLeft size={14} /> Back
              </button>
            )}
            {phase === 'preview' ? (
              <button onClick={handleSubmit} disabled={submitting}
                className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-60">
                {submitting && <Loader2 className="animate-spin" size={14} />}
                Submit for review
              </button>
            ) : (
              <button onClick={next}
                className="bg-dark hover:bg-gray-800 text-white px-5 py-2 rounded-lg text-sm font-medium">
                Next
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// =========== Sub-componentlar ===========
function EmojiRatingStep({ title, subtitle, options, value, onChange }) {
  return (
    <div>
      <h2 className="text-lg font-bold mb-1">{title}</h2>
      <p className="text-sm text-gray-text mb-5">{subtitle}</p>
      <div className="space-y-2">
        {options.map(opt => (
          <button key={opt.key} onClick={() => onChange(opt.key)}
            className={`w-full flex items-center gap-3 p-3 rounded-lg border transition ${
              value === opt.key
                ? 'border-primary bg-primary-light/30'
                : 'border-gray-border hover:border-gray-400'
            }`}>
            <span className="text-2xl">{opt.emoji}</span>
            <span className="flex-1 text-left font-medium text-sm">{opt.label}</span>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
              value === opt.key ? 'border-primary bg-primary' : 'border-gray-300'
            }`}>
              {value === opt.key && <CheckCircle2 className="text-white" size={14} />}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function DetailedRatingBlock({ title, subtitle, options, value, onChange }) {
  return (
    <div className="mb-6">
      <h3 className="font-semibold text-sm mb-1">{title}</h3>
      <p className="text-xs text-gray-text mb-3">{subtitle}</p>
      <div className="grid grid-cols-5 gap-2">
        {options.map(opt => (
          <button key={opt.key} onClick={() => onChange(opt.key)}
            className={`relative flex flex-col items-center gap-1 p-3 rounded-lg border transition ${
              value === opt.key ? 'border-primary bg-primary-light/30' : 'border-gray-border hover:border-gray-400'
            }`}>
            <span className="text-xl">{opt.emoji}</span>
            <span className="text-[10px] font-medium">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
