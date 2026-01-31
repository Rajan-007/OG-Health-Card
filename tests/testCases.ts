// Synthetic Test Medical Reports for AI Extraction Testing
// These simulate real-world medical reports to test the extraction functionality

export const testReports = {
  // Test Case 1: Complete Medical Report
  complete: {
    name: "Complete Medical Report",
    input: `
PATIENT MEDICAL SUMMARY
========================
Patient Name: John Smith
Date of Birth: March 15, 1985
Blood Type: A+

KNOWN ALLERGIES:
- Penicillin (severe reaction - anaphylaxis)
- Sulfa drugs (moderate - rash)
- Peanuts (severe - throat swelling)
- Latex (mild - skin irritation)

CURRENT MEDICATIONS:
1. Metformin 500mg - twice daily with meals
2. Lisinopril 10mg - once daily in morning
3. Atorvastatin 20mg - once daily at bedtime
4. Aspirin 81mg - once daily

CHRONIC CONDITIONS:
- Type 2 Diabetes Mellitus (diagnosed 2018)
- Hypertension (diagnosed 2015)
- Hyperlipidemia (diagnosed 2019)

EMERGENCY CONTACT:
Jane Smith (Wife): +1-555-123-4567

ADDITIONAL NOTES:
Patient has a pacemaker implanted in 2022. Do not use MRI.
Patient is a DNR (Do Not Resuscitate) - legal documentation on file.
    `,
    expected: {
      bloodGroup: "A+",
      allergies: ["Penicillin", "Sulfa drugs", "Peanuts", "Latex"],
      conditions: ["Type 2 Diabetes Mellitus", "Hypertension", "Hyperlipidemia"],
      medications: [
        { name: "Metformin 500mg", dosage: "twice daily" },
        { name: "Lisinopril 10mg", dosage: "once daily" },
        { name: "Atorvastatin 20mg", dosage: "once daily" },
        { name: "Aspirin 81mg", dosage: "once daily" }
      ],
      emergencyContact: "Jane Smith (Wife): +1-555-123-4567",
      hasNotes: true
    }
  },

  // Test Case 2: Minimal Report
  minimal: {
    name: "Minimal Medical Report",
    input: `
Patient: Maria Garcia
Blood Group: O-
No known allergies.
No current medications.
Healthy individual, annual checkup.
    `,
    expected: {
      bloodGroup: "O-",
      allergies: [],
      conditions: [],
      medications: [],
      emergencyContact: null,
      hasNotes: false
    }
  },

  // Test Case 3: Complex Allergies
  complexAllergies: {
    name: "Patient with Multiple Complex Allergies",
    input: `
ALLERGY ALERT - HIGH RISK PATIENT
==================================
Patient ID: 78432
Name: Robert Chen
DOB: 07/22/1972
Blood Type: B+

*** CRITICAL ALLERGIES ***
- PENICILLIN CLASS ANTIBIOTICS (Amoxicillin, Ampicillin) - ANAPHYLAXIS
- CEPHALOSPORINS (cross-reactivity with penicillin)
- NSAIDs (Ibuprofen, Naproxen) - Severe GI bleeding
- Codeine/Morphine derivatives - Respiratory depression
- Shellfish (Shrimp, Crab, Lobster) - Anaphylaxis
- Iodine contrast dye - Severe reaction

CURRENT MEDICATIONS:
- Acetaminophen 500mg PRN for pain (safe alternative to NSAIDs)
- Omeprazole 20mg daily
- Loratadine 10mg daily

CONDITIONS:
- Chronic kidney disease Stage 3
- GERD

Emergency: Sarah Chen (daughter) 555-987-6543
    `,
    expected: {
      bloodGroup: "B+",
      allergiesCount: 6,
      conditionsCount: 2,
      medicationsCount: 3,
      hasEmergencyContact: true
    }
  },

  // Test Case 4: Pediatric Patient
  pediatric: {
    name: "Pediatric Patient Report",
    input: `
PEDIATRIC MEDICAL RECORD
========================
Patient: Emma Johnson
Age: 8 years old
Blood Type: AB+

Allergies:
- Amoxicillin (hives)
- Eggs (mild reaction)

Current Medications:
- Singulair (Montelukast) 5mg chewable - nightly for asthma
- Albuterol inhaler - as needed for wheezing

Conditions:
- Childhood Asthma (moderate persistent)
- Eczema

Parent/Guardian Contact:
Michael Johnson (Father): 555-222-3333
Lisa Johnson (Mother): 555-222-4444

Notes:
Keep rescue inhaler at school. Has asthma action plan on file.
    `,
    expected: {
      bloodGroup: "AB+",
      allergiesCount: 2,
      conditionsCount: 2,
      medicationsCount: 2,
      hasEmergencyContact: true,
      hasNotes: true
    }
  },

  // Test Case 5: Elderly Patient with Multiple Conditions
  elderly: {
    name: "Elderly Patient with Polypharmacy",
    input: `
GERIATRIC PATIENT SUMMARY
=========================
Patient: Dorothy Williams
Age: 82
Blood Type: O+

ALLERGIES:
- Aspirin (GI upset)
- ACE Inhibitors (angioedema)

EXTENSIVE MEDICATION LIST:
1. Metoprolol 50mg twice daily - heart rate control
2. Furosemide 40mg morning - fluid retention
3. Potassium Chloride 20mEq daily - supplement
4. Warfarin 5mg daily - blood thinner (INR monitoring required)
5. Gabapentin 300mg three times daily - neuropathy
6. Amlodipine 5mg daily - blood pressure
7. Omeprazole 40mg daily - acid reflux
8. Vitamin D3 2000IU daily

MEDICAL CONDITIONS:
- Atrial Fibrillation
- Congestive Heart Failure (Class II)
- Diabetic Peripheral Neuropathy
- Osteoporosis
- Chronic Kidney Disease Stage 2

EMERGENCY CONTACT:
William Williams (Son): 555-888-9999

CRITICAL NOTES:
Falls risk - uses walker. Lives alone.
Weekly INR checks required for Warfarin.
DNR status confirmed.
    `,
    expected: {
      bloodGroup: "O+",
      allergiesCount: 2,
      conditionsCount: 5,
      medicationsCount: 8,
      hasEmergencyContact: true,
      hasNotes: true
    }
  },

  // Test Case 6: Mental Health Focus
  mentalHealth: {
    name: "Patient with Mental Health Conditions",
    input: `
CONFIDENTIAL PSYCHIATRIC RECORD
===============================
Patient: Alex Rivera
DOB: 11/03/1990
Blood Type: A-

Allergies: NKDA (No Known Drug Allergies)

Current Psychiatric Medications:
- Sertraline (Zoloft) 100mg daily - depression/anxiety
- Trazodone 50mg at bedtime - sleep
- Propranolol 10mg as needed - performance anxiety

Medical Conditions:
- Major Depressive Disorder, recurrent
- Generalized Anxiety Disorder
- Insomnia

Emergency Contact:
Crisis Hotline: 988
Personal: Mom - Carmen Rivera 555-111-2222

Notes:
Stable on current regimen. No recent suicidal ideation.
Therapist: Dr. Sarah Kim, 555-333-4444
    `,
    expected: {
      bloodGroup: "A-",
      allergiesCount: 0,
      conditionsCount: 3,
      medicationsCount: 3,
      hasEmergencyContact: true
    }
  },

  // Test Case 7: Foreign Language Mixed
  mixedLanguage: {
    name: "Report with Some Non-English Terms",
    input: `
MEDICAL REPORT
Patient: Hans Mueller
Blood Group: B-

Allergies:
- Penicillin
- Kontrastmittel (Contrast dye)

Medications:
- Ramipril 5mg täglich (daily)
- Simvastatin 20mg abends (evening)

Conditions:
- Hypertonie (Hypertension)
- Diabetes Typ 2

Emergency: Anna Mueller 0049-30-12345678
    `,
    expected: {
      bloodGroup: "B-",
      allergiesCount: 2,
      conditionsCount: 2,
      medicationsCount: 2
    }
  },

  // Test Case 8: Unstructured Notes
  unstructured: {
    name: "Unstructured Doctor Notes",
    input: `
Saw patient today for follow-up. 45yo male, blood type unknown but labs pending. 
He mentioned he's allergic to shellfish - had a bad reaction last year with 
throat swelling. Also says penicillin gives him hives.

Currently taking metformin for his diabetes and lisinopril for BP. Was also 
prescribed atorvastatin last visit but he admits he hasn't been taking it 
regularly.

Has type 2 diabetes, high blood pressure, and mentioned some joint pain that 
sounds like early arthritis.

Wife Sarah is emergency contact at 555-000-1234.

Need to discuss medication compliance next visit.
    `,
    expected: {
      bloodGroup: null,
      allergiesCount: 2,
      conditionsCount: 3,
      medicationsCount: 3,
      hasEmergencyContact: true
    }
  }
};

// Manual entry test data - for testing CardForm component
export const manualEntryTestCases = [
  {
    name: "Basic Card",
    data: {
      bloodGroup: "A+",
      allergies: ["Penicillin"],
      conditions: ["Asthma"],
      medications: [{ name: "Ventolin", dosage: "as needed" }],
      emergencyContact: "Mom: 555-1234",
      notes: ""
    }
  },
  {
    name: "Empty Card",
    data: {
      bloodGroup: "",
      allergies: [],
      conditions: [],
      medications: [],
      emergencyContact: "",
      notes: ""
    }
  },
  {
    name: "Full Card",
    data: {
      bloodGroup: "O-",
      allergies: ["Penicillin", "Latex", "Peanuts", "Shellfish", "Bee stings"],
      conditions: ["Type 1 Diabetes", "Epilepsy", "Asthma"],
      medications: [
        { name: "Insulin Lantus", dosage: "20 units at bedtime" },
        { name: "Insulin NovoRapid", dosage: "per sliding scale" },
        { name: "Keppra", dosage: "500mg twice daily" },
        { name: "Ventolin", dosage: "2 puffs as needed" }
      ],
      emergencyContact: "Jane Doe (Sister): +1-555-999-8888",
      notes: "Carries insulin and glucagon kit. Seizure protocol on file. Medical alert bracelet worn."
    }
  }
];

// Edge cases for hash verification
export const hashTestCases = [
  {
    name: "Identical cards should have same hash",
    card1: {
      id: "test-1",
      createdAt: 1000000,
      updatedAt: 1000000,
      bloodGroup: "A+",
      allergies: ["Penicillin"],
      conditions: [],
      medications: []
    },
    card2: {
      id: "test-1",
      createdAt: 1000000,
      updatedAt: 1000000,
      bloodGroup: "A+",
      allergies: ["Penicillin"],
      conditions: [],
      medications: []
    },
    expectSameHash: true
  },
  {
    name: "Different allergies should have different hash",
    card1: {
      id: "test-2",
      createdAt: 1000000,
      updatedAt: 1000000,
      allergies: ["Penicillin"]
    },
    card2: {
      id: "test-2",
      createdAt: 1000000, 
      updatedAt: 1000000,
      allergies: ["Aspirin"]
    },
    expectSameHash: false
  }
];
