// QR Generation Page for a specific card

'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/db';
import { HealthCard } from '@/lib/types';
import { QRGenerator } from '@/components/QRGenerator';

export default function CardQRPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [card, setCard] = useState<HealthCard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      db.cards.get(id).then((result) => {
        setCard(result || null);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </main>
    );
  }

  if (!card) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Card Not Found</h1>
          <Link href="/cards" className="text-blue-600 hover:underline">
            Go to My Cards
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b print:hidden">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href={`/card/${id}`} className="text-gray-600 hover:text-gray-900 flex items-center gap-2">
            <span>←</span> Back to Card
          </Link>
          <h1 className="font-bold text-gray-900">QR Code</h1>
          <div className="w-24"></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <QRGenerator card={card} />

        {/* Instructions */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-4">📋 How to Use</h3>
          <ol className="space-y-3 text-gray-600">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-sm font-bold">1</span>
              <span>Download or screenshot the QR code</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-sm font-bold">2</span>
              <span>Set it as your phone lock screen or print and keep in wallet</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-sm font-bold">3</span>
              <span>Emergency responders can scan to view your health info</span>
            </li>
          </ol>
        </div>
      </div>
    </main>
  );
}
