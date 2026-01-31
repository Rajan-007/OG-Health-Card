// Card Display Component - Visual health card for emergencies

import { HealthCard } from '@/lib/types';

interface Props {
  card: HealthCard;
  compact?: boolean;
}

export function CardDisplay({ card, compact = false }: Props) {
  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden border-2 border-red-500 ${compact ? 'max-w-sm' : 'max-w-md'} mx-auto print:shadow-none print:border`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-500 text-white p-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span className="text-2xl">🏥</span>
              EMERGENCY HEALTH CARD
            </h2>
          </div>
          {card.bloodGroup && (
            <div className="bg-white text-red-600 px-4 py-2 rounded-lg font-bold text-2xl shadow">
              {card.bloodGroup}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={`p-4 space-y-4 ${compact ? 'text-sm' : ''}`}>
        {/* Allergies - Most Critical */}
        {card.allergies.length > 0 && (
          <div className="bg-red-50 p-3 rounded-lg border border-red-200">
            <h3 className="font-bold text-red-700 mb-2 flex items-center gap-2">
              <span className="text-lg">⚠️</span>
              ALLERGIES
            </h3>
            <div className="flex flex-wrap gap-2">
              {card.allergies.map((allergy, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-red-200 text-red-900 rounded-full text-sm font-semibold"
                >
                  {allergy}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Conditions */}
        {card.conditions.length > 0 && (
          <div>
            <h3 className="font-bold text-amber-700 mb-2 flex items-center gap-2">
              <span className="text-lg">📋</span>
              CONDITIONS
            </h3>
            <ul className="space-y-1">
              {card.conditions.map((condition, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-700">
                  <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                  {condition}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Medications */}
        {card.medications.length > 0 && (
          <div>
            <h3 className="font-bold text-blue-700 mb-2 flex items-center gap-2">
              <span className="text-lg">💊</span>
              MEDICATIONS
            </h3>
            <ul className="space-y-1">
              {card.medications.map((med, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span className="font-medium">{med.name}</span>
                  {med.dosage && (
                    <span className="text-gray-500">— {med.dosage}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Emergency Contact */}
        {card.emergencyContact && (
          <div className="bg-green-50 p-3 rounded-lg border border-green-200">
            <h3 className="font-bold text-green-700 mb-1 flex items-center gap-2">
              <span className="text-lg">📞</span>
              EMERGENCY CONTACT
            </h3>
            <p className="text-green-900 font-medium">{card.emergencyContact}</p>
          </div>
        )}

        {/* Notes */}
        {card.notes && (
          <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
            <h3 className="font-bold text-purple-700 mb-1 flex items-center gap-2">
              <span className="text-lg">📝</span>
              NOTES
            </h3>
            <p className="text-purple-900 text-sm">{card.notes}</p>
          </div>
        )}

        {/* Empty State */}
        {card.allergies.length === 0 &&
          card.conditions.length === 0 &&
          card.medications.length === 0 &&
          !card.emergencyContact &&
          !card.notes && (
            <div className="text-center py-8 text-gray-400">
              <p>No health information added yet</p>
            </div>
          )}
      </div>

      {/* Footer */}
      <div className="bg-gray-100 px-4 py-3 text-center text-xs text-gray-500 border-t">
        <div className="flex justify-between items-center">
          <span>
            Created: {new Date(card.createdAt).toLocaleDateString()}
          </span>
          {card.hash && (
            <span className="flex items-center gap-1 text-green-600">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Verified
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
