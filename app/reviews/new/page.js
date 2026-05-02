'use client';
import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import api from '../../../lib/api';
import { useAuth } from '../../../context/AuthContext';
import ReviewWizard from '../../../components/reviews/ReviewWizard';

function ReviewNewInner() {
  const router = useRouter();
  const params = useSearchParams();
  const { user, loading: authLoading } = useAuth();

  const carIdParam = params.get('car');
  const companySlugParam = params.get('company');

  const [prefilled, setPrefilled] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push(`/login?redirect=/reviews/new${carIdParam ? `?car=${carIdParam}` : companySlugParam ? `?company=${companySlugParam}` : ''}`);
      return;
    }

    const load = async () => {
      try {
        if (carIdParam) {
          const { data } = await api.get(`/cars/${carIdParam}`);
          // car id orqali so'ralgan bo'lsa, slug emas — try by id
          setPrefilled({ car: data.car || data });
        } else if (companySlugParam) {
          const { data } = await api.get(`/companies/${companySlugParam}`);
          setPrefilled({ company: data.company || data });
        }
        setOpen(true);
      } catch {
        setOpen(true);
      }
    };
    load();
  }, [user, authLoading, carIdParam, companySlugParam]);

  const handleClose = () => {
    setOpen(false);
    router.push('/');
  };

  if (authLoading || !user) return <div className="min-h-screen flex items-center justify-center text-gray-text">Yuklanmoqda...</div>;

  return (
    <div className="min-h-screen bg-gray-bg/30 flex items-center justify-center">
      <ReviewWizard open={open} onClose={handleClose} prefilled={prefilled} />
    </div>
  );
}

export default function ReviewNewPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Yuklanmoqda...</div>}>
      <ReviewNewInner />
    </Suspense>
  );
}
