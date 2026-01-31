// Report Input Component - Text input for AI extraction

'use client';

import { useState } from 'react';
import { ExtractionResponse } from '@/lib/types';

interface Props {
  onExtract: (data: ExtractionResponse) => void;
  onManualEntry: () => void;
}

export function ReportInput({ onExtract, onManualEntry }: Props) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleExtract = async () => {
    if (text.trim().length < 20) {
      setError('Please enter more text from your medical report.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Extraction failed');
      }

      onExtract(data);
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Failed to extract data';
      setError(`${message}. Try manual entry instead.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Privacy Notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <p className="text-amber-800 text-sm">
          <strong>⚠️ Privacy Notice:</strong> Your medical report will be sent to Google&apos;s 
          AI service for processing. For maximum privacy, use manual entry instead.
        </p>
      </div>

      {/* Text Input */}
      <div>
        <label htmlFor="report-text" className="block text-sm font-medium text-gray-700 mb-2">
          Paste your medical report text
        </label>
        <textarea
          id="report-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste the text content from your medical report here...

Example:
Patient Name: John Doe
Blood Group: O+
Known Allergies: Penicillin (severe), Peanuts
Current Medications: Metformin 500mg twice daily, Lisinopril 10mg daily
Conditions: Type 2 Diabetes, Hypertension..."
          className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          disabled={loading}
        />
        <p className="mt-1 text-sm text-gray-500">
          {text.length} characters entered
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleExtract}
          disabled={loading || text.trim().length < 20}
          className="flex-1 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Extracting...
            </span>
          ) : (
            '🤖 Extract with AI'
          )}
        </button>
        <button
          onClick={onManualEntry}
          disabled={loading}
          className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors"
        >
          ✏️ Enter Manually
        </button>
      </div>
    </div>
  );
}
