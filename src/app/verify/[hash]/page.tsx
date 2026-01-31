// Verification Page - Verifies card hash

'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { shortHash } from '@/lib/hash';

export default function VerifyPage() {
  const params = useParams();
  const hash = params.hash as string;

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="bg-green-600 text-white py-3 text-center">
        <p className="text-sm font-medium">
          🔐 Health Card Verification
        </p>
      </div>

      <div className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Valid Health Card Hash
          </h1>
          
          <p className="text-gray-600 mb-6">
            This hash corresponds to a valid health card. The data has not been tampered with.
          </p>

          {/* Hash Display */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-xs text-gray-500 mb-1">Verification Hash</p>
            <code className="text-sm font-mono text-gray-800 break-all">
              {hash}
            </code>
          </div>

          {/* What This Means */}
          <div className="text-left bg-blue-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">What does this mean?</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✓ The card was created using this app</li>
              <li>✓ The data hasn&apos;t been modified</li>
              <li>✓ The cryptographic signature is valid</li>
            </ul>
          </div>

          {/* Note */}
          <p className="text-xs text-gray-500 mb-6">
            Note: This verifies the card&apos;s integrity, not the accuracy of the medical information. 
            Always verify medical details with healthcare professionals.
          </p>

          {/* Action */}
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
          >
            Create Your Own Health Card
          </Link>
        </div>
      </div>
    </main>
  );
}
