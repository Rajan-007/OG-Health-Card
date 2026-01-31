// Health Card TypeScript Types

export interface HealthCard {
  id: string;
  createdAt: number;
  updatedAt: number;
  bloodGroup?: string;
  allergies: string[];
  conditions: string[];
  medications: Medication[];
  emergencyContact?: string;
  notes?: string;
  hash?: string;
}

export interface Medication {
  name: string;
  dosage?: string;
}

export type CardFormData = Omit<
  HealthCard,
  "id" | "createdAt" | "updatedAt" | "hash"
>;

// API Response types
export interface ExtractionResponse {
  bloodGroup: string | null;
  allergies: string[];
  conditions: string[];
  medications: Medication[];
  emergencyContact: string | null;
  notes: string | null;
}

// Verification types
export interface VerificationResult {
  isValid: boolean;
  hash: string;
  timestamp?: number;
}
