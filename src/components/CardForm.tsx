// Card Form Component - Manual entry and editing

'use client';

import { useState } from 'react';
import { CardFormData, Medication } from '@/lib/types';

interface Props {
  initialData?: Partial<CardFormData>;
  onSubmit: (data: CardFormData) => void;
  submitLabel?: string;
}

export function CardForm({ initialData, onSubmit, submitLabel = 'Save Health Card' }: Props) {
  const [data, setData] = useState<CardFormData>({
    bloodGroup: initialData?.bloodGroup || '',
    allergies: initialData?.allergies || [],
    conditions: initialData?.conditions || [],
    medications: initialData?.medications || [],
    emergencyContact: initialData?.emergencyContact || '',
    notes: initialData?.notes || '',
  });

  const [allergyInput, setAllergyInput] = useState('');
  const [conditionInput, setConditionInput] = useState('');
  const [medName, setMedName] = useState('');
  const [medDosage, setMedDosage] = useState('');

  const addAllergy = () => {
    if (allergyInput.trim()) {
      setData({ ...data, allergies: [...data.allergies, allergyInput.trim()] });
      setAllergyInput('');
    }
  };

  const removeAllergy = (index: number) => {
    setData({ ...data, allergies: data.allergies.filter((_, i) => i !== index) });
  };

  const addCondition = () => {
    if (conditionInput.trim()) {
      setData({ ...data, conditions: [...data.conditions, conditionInput.trim()] });
      setConditionInput('');
    }
  };

  const removeCondition = (index: number) => {
    setData({ ...data, conditions: data.conditions.filter((_, i) => i !== index) });
  };

  const addMedication = () => {
    if (medName.trim()) {
      const newMed: Medication = { name: medName.trim(), dosage: medDosage.trim() || undefined };
      setData({ ...data, medications: [...data.medications, newMed] });
      setMedName('');
      setMedDosage('');
    }
  };

  const removeMedication = (index: number) => {
    setData({ ...data, medications: data.medications.filter((_, i) => i !== index) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(data);
  };

  const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      action();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Blood Group */}
      <div>
        <label htmlFor="bloodGroup" className="block text-sm font-medium text-gray-700 mb-1">
          Blood Group
        </label>
        <select
          id="bloodGroup"
          value={data.bloodGroup}
          onChange={(e) => setData({ ...data, bloodGroup: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select blood group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>
      </div>

      {/* Allergies */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Allergies <span className="text-red-500">*Critical for emergencies</span>
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={allergyInput}
            onChange={(e) => setAllergyInput(e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, addAllergy)}
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., Penicillin, Peanuts, Latex"
          />
          <button
            type="button"
            onClick={addAllergy}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.allergies.map((allergy, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
            >
              ⚠️ {allergy}
              <button
                type="button"
                onClick={() => removeAllergy(i)}
                className="ml-1 hover:text-red-600"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Conditions */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Medical Conditions
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={conditionInput}
            onChange={(e) => setConditionInput(e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, addCondition)}
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., Diabetes, Hypertension, Asthma"
          />
          <button
            type="button"
            onClick={addCondition}
            className="px-4 py-2 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-colors"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.conditions.map((condition, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium"
            >
              📋 {condition}
              <button
                type="button"
                onClick={() => removeCondition(i)}
                className="ml-1 hover:text-amber-600"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Medications */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Current Medications
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={medName}
            onChange={(e) => setMedName(e.target.value)}
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Medication name"
          />
          <input
            type="text"
            value={medDosage}
            onChange={(e) => setMedDosage(e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, addMedication)}
            className="w-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Dosage"
          />
          <button
            type="button"
            onClick={addMedication}
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
          >
            Add
          </button>
        </div>
        <div className="space-y-2">
          {data.medications.map((med, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-2 bg-blue-50 rounded-lg"
            >
              <span className="text-blue-800">
                💊 <strong>{med.name}</strong>
                {med.dosage && <span className="text-blue-600 ml-2">({med.dosage})</span>}
              </span>
              <button
                type="button"
                onClick={() => removeMedication(i)}
                className="text-blue-600 hover:text-blue-800"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Contact */}
      <div>
        <label htmlFor="emergencyContact" className="block text-sm font-medium text-gray-700 mb-1">
          Emergency Contact
        </label>
        <input
          type="text"
          id="emergencyContact"
          value={data.emergencyContact}
          onChange={(e) => setData({ ...data, emergencyContact: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., Jane Doe: +1-555-123-4567"
        />
      </div>

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
          Emergency Notes
        </label>
        <textarea
          id="notes"
          value={data.notes}
          onChange={(e) => setData({ ...data, notes: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 h-24 resize-none"
          placeholder="Any critical information for emergency responders..."
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors text-lg"
      >
        ✓ {submitLabel}
      </button>
    </form>
  );
}
