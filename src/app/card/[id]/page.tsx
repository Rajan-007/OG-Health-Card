// Card View Page

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/db';
import { HealthCard } from '@/lib/types';
import { CardDisplay } from '@/components/CardDisplay';

export default function CardPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  
  const [card, setCard] = useState<HealthCard | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (id) {
      db.cards.get(id).then((result) => {
        setCard(result || null);
        setLoading(false);
      });
    }
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this health card? This cannot be undone.')) {
      return;
    }

    setDeleting(true);
    try {
      await db.cards.delete(id);
      router.push('/cards');
    } catch (error) {
      console.error('Failed to delete card:', error);
      setDeleting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading card...</p>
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
          <p className="text-gray-600 mb-6">This health card doesn&apos;t exist or has been deleted.</p>
          <Link
            href="/cards"
            className="inline-block px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            View My Cards
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header - Hidden in print */}
      <div className="bg-white border-b print:hidden">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/cards" className="text-gray-600 hover:text-gray-900 flex items-center gap-2">
            <span>←</span> My Cards
          </Link>
          <h1 className="font-bold text-gray-900">Health Card</h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Card Display */}
        <div className="print-card mb-8">
          <CardDisplay card={card} />
        </div>

        {/* Actions - Hidden in print */}
        <div className="space-y-4 print:hidden">
          {/* Primary Actions */}
          <div className="grid grid-cols-2 gap-4">
            <Link
              href={`/card/${id}/qr`}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              <span className="text-xl">📱</span>
              Generate QR Code
            </Link>
            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-gray-600 text-white font-semibold rounded-xl hover:bg-gray-700 transition-colors"
            >
              <span className="text-xl">🖨️</span>
              Print Card
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="grid grid-cols-2 gap-4">
            <Link
              href={`/card/${id}/edit`}
              className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-xl hover:border-gray-400 transition-colors"
            >
              ✏️ Edit Card
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-red-300 text-red-600 font-medium rounded-xl hover:border-red-400 hover:bg-red-50 transition-colors disabled:opacity-50"
            >
              {deleting ? 'Deleting...' : '🗑️ Delete Card'}
            </button>
          </div>

          {/* Info */}
          <div className="bg-gray-100 rounded-lg p-4 text-sm text-gray-600">
            <p className="flex items-center gap-2 mb-2">
              <span>📅</span>
              Created: {new Date(card.createdAt).toLocaleString()}
            </p>
            <p className="flex items-center gap-2">
              <span>🔄</span>
              Updated: {new Date(card.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
