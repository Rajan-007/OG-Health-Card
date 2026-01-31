// Create Health Card Page

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ReportInput } from '@/components/ReportInput';
import { CardForm } from '@/components/CardForm';
import { CardDisplay } from '@/components/CardDisplay';
import { useCards } from '@/hooks/useCards';
import { CardFormData, ExtractionResponse, HealthCard } from '@/lib/types';

type Step = 'input' | 'form' | 'preview';

export default function CreatePage() {
  const router = useRouter();
  const { createCard } = useCards();
  const [step, setStep] = useState<Step>('input');
  const [extractedData, setExtractedData] = useState<Partial<CardFormData>>({});
  const [previewCard, setPreviewCard] = useState<HealthCard | null>(null);
  const [saving, setSaving] = useState(false);

  const handleExtract = (data: ExtractionResponse) => {
    // Convert extraction response to form data
    setExtractedData({
      bloodGroup: data.bloodGroup || '',
      allergies: data.allergies || [],
      conditions: data.conditions || [],
      medications: data.medications || [],
      emergencyContact: data.emergencyContact || '',
      notes: data.notes || '',
    });
    setStep('form');
  };

  const handleFormSubmit = (data: CardFormData) => {
    // Create preview card
    const preview: HealthCard = {
      ...data,
      id: 'preview',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setPreviewCard(preview);
    setExtractedData(data);
    setStep('preview');
  };

  const handleSave = async () => {
    if (!previewCard) return;
    
    setSaving(true);
    try {
      const id = await createCard(extractedData as CardFormData);
      router.push(`/card/${id}`);
    } catch (error) {
      console.error('Failed to save card:', error);
      setSaving(false);
    }
  };

  const handleBack = () => {
    if (step === 'form') setStep('input');
    else if (step === 'preview') setStep('form');
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-gray-600 hover:text-gray-900 flex items-center gap-2">
            <span>←</span> Back
          </Link>
          <h1 className="font-bold text-gray-900">Create Health Card</h1>
          <div className="w-16"></div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-2 mb-8">
          {[
            { id: 'input', label: '1. Input', icon: '📄' },
            { id: 'form', label: '2. Review', icon: '✏️' },
            { id: 'preview', label: '3. Save', icon: '✓' },
          ].map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  step === s.id
                    ? 'bg-red-600 text-white'
                    : ['input', 'form', 'preview'].indexOf(step) > i
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                <span>{s.icon}</span>
                <span className="hidden sm:inline">{s.label}</span>
              </div>
              {i < 2 && (
                <div className="w-8 h-0.5 bg-gray-200 mx-1"></div>
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          {step === 'input' && (
            <>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Add Your Medical Information
              </h2>
              <p className="text-gray-600 mb-6">
                Paste your medical report for AI extraction, or enter information manually.
              </p>
              <ReportInput
                onExtract={handleExtract}
                onManualEntry={() => setStep('form')}
              />
            </>
          )}

          {step === 'form' && (
            <>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Review & Edit
                  </h2>
                  <p className="text-gray-600">
                    Verify the information and make any corrections.
                  </p>
                </div>
                <button
                  onClick={handleBack}
                  className="text-blue-600 hover:underline"
                >
                  ← Back
                </button>
              </div>
              <CardForm
                initialData={extractedData}
                onSubmit={handleFormSubmit}
                submitLabel="Preview Card"
              />
            </>
          )}

          {step === 'preview' && previewCard && (
            <>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Preview Your Health Card
                  </h2>
                  <p className="text-gray-600">
                    This is how your card will appear to emergency responders.
                  </p>
                </div>
                <button
                  onClick={handleBack}
                  className="text-blue-600 hover:underline"
                >
                  ← Edit
                </button>
              </div>

              <div className="mb-8">
                <CardDisplay card={previewCard} />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleBack}
                  className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-gray-400 transition-colors"
                >
                  ✏️ Make Changes
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 px-6 py-4 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  {saving ? 'Saving...' : '✓ Save Health Card'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
