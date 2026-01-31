// Cards List Page

'use client';

import Link from 'next/link';
import { useCards } from '@/hooks/useCards';

export default function CardsPage() {
  const { cards, isLoading } = useCards();

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading cards...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-gray-600 hover:text-gray-900 flex items-center gap-2">
            <span>←</span> Home
          </Link>
          <h1 className="font-bold text-gray-900">My Health Cards</h1>
          <Link
            href="/create"
            className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700"
          >
            + New
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {!cards || cards.length === 0 ? (
          // Empty State
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🏥</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Health Cards Yet</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Create your first emergency health card to have your critical medical information ready when you need it.
            </p>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors"
            >
              <span className="text-xl">➕</span>
              Create Your First Card
            </Link>
          </div>
        ) : (
          // Cards List
          <div className="space-y-4">
            {cards.map((card) => (
              <Link
                key={card.id}
                href={`/card/${card.id}`}
                className="block bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {/* Blood Group Badge */}
                      {card.bloodGroup && (
                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg font-bold text-lg">
                          {card.bloodGroup}
                        </span>
                      )}
                      {/* Allergies Count */}
                      {card.allergies.length > 0 && (
                        <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-sm font-medium">
                          ⚠️ {card.allergies.length} allerg{card.allergies.length === 1 ? 'y' : 'ies'}
                        </span>
                      )}
                    </div>

                    {/* Preview Info */}
                    <div className="space-y-1 text-sm text-gray-600">
                      {card.allergies.length > 0 && (
                        <p className="truncate">
                          <span className="font-medium text-gray-700">Allergies:</span>{' '}
                          {card.allergies.slice(0, 3).join(', ')}
                          {card.allergies.length > 3 && ` +${card.allergies.length - 3} more`}
                        </p>
                      )}
                      {card.conditions.length > 0 && (
                        <p className="truncate">
                          <span className="font-medium text-gray-700">Conditions:</span>{' '}
                          {card.conditions.slice(0, 2).join(', ')}
                          {card.conditions.length > 2 && ` +${card.conditions.length - 2} more`}
                        </p>
                      )}
                      {card.medications.length > 0 && (
                        <p className="truncate">
                          <span className="font-medium text-gray-700">Medications:</span>{' '}
                          {card.medications.slice(0, 2).map(m => m.name).join(', ')}
                          {card.medications.length > 2 && ` +${card.medications.length - 2} more`}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="text-gray-400 text-xl ml-4">→</div>
                </div>

                {/* Footer */}
                <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                  <span>Updated {new Date(card.updatedAt).toLocaleDateString()}</span>
                  {card.hash && (
                    <span className="flex items-center gap-1 text-green-600">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  )}
                </div>
              </Link>
            ))}

            {/* Add More CTA */}
            <Link
              href="/create"
              className="block text-center py-6 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-red-300 hover:text-red-600 transition-colors"
            >
              + Create Another Health Card
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
