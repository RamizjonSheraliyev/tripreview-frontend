'use client';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function LegalLayout({ title, lastUpdated, breadcrumb, children }) {
  return (
    <div className="bg-white">
      {/* Breadcrumb + Title */}
      <div className="max-w-4xl mx-auto px-4 pt-8 pb-4">
        <div className="flex items-center gap-2 text-sm text-gray-text mb-6">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={14} />
          <span className="text-dark">{breadcrumb || title}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-2">{title}</h1>
        {lastUpdated && (
          <p className="text-sm text-gray-text">Last updated: [{lastUpdated}]</p>
        )}
      </div>

      {/* Content */}
      <div className="border-t border-gray-100">
        <article className="max-w-3xl mx-auto px-4 py-10 legal-content">
          {children}
        </article>
      </div>

      <style jsx global>{`
        .legal-content h2 {
          font-size: 1.125rem;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        .legal-content h3 {
          font-size: 1rem;
          font-weight: 600;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .legal-content p {
          font-size: 0.875rem;
          line-height: 1.7;
          color: #374151;
          margin-bottom: 1rem;
        }
        .legal-content ul {
          margin-bottom: 1rem;
          padding-left: 1.25rem;
        }
        .legal-content ul li {
          font-size: 0.875rem;
          line-height: 1.7;
          color: #374151;
          margin-bottom: 0.25rem;
          position: relative;
          list-style: none;
          padding-left: 1rem;
        }
        .legal-content ul li::before {
          content: "•";
          position: absolute;
          left: 0;
          color: #374151;
        }
        .legal-content strong {
          font-weight: 600;
          color: #111827;
        }
      `}</style>
    </div>
  );
}
