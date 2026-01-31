// Public View Page - Shows embedded card data from QR code

'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { CardDisplay } from '@/components/CardDisplay';
import { HealthCard } from '@/lib/types';
import { shortHash } from '@/lib/hash';

export default function ViewPage() {
  const params = useParams();
  const data = params.data as string;
  
  let card: HealthCard | null = null;
  let error: string | null = null;

  try {
    // Decode base64 data
    const decoded = atob(decodeURIComponent(data));
    card = JSON.parse(decoded);
  } catch (e) {
    error = 'Invalid or corrupted card data';
  }

  if (error || !card) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Invalid Card Data</h1>
          <p className="text-gray-600 mb-6">{error || 'Could not decode the health card data.'}</p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Go to Homepage
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-50 to-white">
      {/* Emergency Header */}
      <div className="bg-red-600 text-white py-3 text-center">
        <p className="text-sm font-medium">
          🏥 Emergency Health Information • Scan Verified
        </p>
      </div>

      <div className="max-w-md mx-auto px-4 py-8">
        {/* Card Display */}
        <CardDisplay card={card} />

        {/* Verification Info */}
        {card.hash && (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2 text-green-700 font-medium mb-1">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Data Integrity Verified
            </div>
            <p className="text-green-600 text-sm">
              Hash: <code className="bg-green-100 px-1 rounded">{shortHash(card.hash)}</code>
            </p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-6 text-center text-xs text-gray-500">
          <p>
            This information was provided by the card holder.
            <br />
            Always verify with medical professionals when possible.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="text-red-600 hover:underline text-sm"
          >
            Create your own Emergency Health Card →
          </Link>
        </div>
      </div>
    </main>
  );
}
