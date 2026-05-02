import { redirect } from 'next/navigation';

export default function CompaniesSlugRedirect({ params }) {
  redirect(`/company/${params.slug}`);
}
