// Gemini AI Client for medical data extraction

import { GoogleGenerativeAI } from '@google/generative-ai';
import { ExtractionResponse } from './types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function extractHealthData(reportText: string): Promise<ExtractionResponse> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `Extract emergency health information from this medical report.
Return ONLY valid JSON with this exact structure (no markdown, no code blocks):
{
  "bloodGroup": "string or null",
  "allergies": ["array of allergy strings"],
  "conditions": ["array of condition strings"],
  "medications": [{"name": "string", "dosage": "string or null"}],
  "emergencyContact": "string or null",
  "notes": "critical emergency info or null"
}

Rules:
- Only include information explicitly stated in the report
- For allergies, include drug allergies, food allergies, and environmental allergies
- For conditions, include chronic/ongoing conditions only
- Keep medication names exactly as written in report
- If no information found for a field, use null or empty array
- Do not invent or assume any data

Medical Report:
${reportText}`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    // Extract JSON from response (handle potential markdown code blocks)
    let jsonText = text;
    const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      jsonText = jsonMatch[1];
    } else {
      const directJsonMatch = text.match(/\{[\s\S]*\}/);
      if (directJsonMatch) {
        jsonText = directJsonMatch[0];
      }
    }
    
    const parsed = JSON.parse(jsonText.trim());
    
    // Ensure proper structure
    return {
      bloodGroup: parsed.bloodGroup || null,
      allergies: Array.isArray(parsed.allergies) ? parsed.allergies : [],
      conditions: Array.isArray(parsed.conditions) ? parsed.conditions : [],
      medications: Array.isArray(parsed.medications) ? parsed.medications : [],
      emergencyContact: parsed.emergencyContact || null,
      notes: parsed.notes || null,
    };
  } catch (error) {
    console.error('Gemini extraction error:', error);
    throw new Error('Failed to extract health data from report');
  }
}
