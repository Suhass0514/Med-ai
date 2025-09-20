export type Symptom = {
  name: string;
  isEmergency: boolean;
};

export const SYMPTOMS: Symptom[] = [
  // Emergency Symptoms
  { name: 'Chest Pain', isEmergency: true },
  { name: 'Difficulty Breathing', isEmergency: true },
  { name: 'Severe Abdominal Pain', isEmergency: true },
  { name: 'Sudden Numbness or Weakness', isEmergency: true },
  { name: 'Loss of Consciousness', isEmergency: true },
  { name: 'Severe Bleeding', isEmergency: true },
  { name: 'High Fever with Stiff Neck', isEmergency: true },
  { name: 'Seizures', isEmergency: true },
  
  // Common Symptoms
  { name: 'Fever', isEmergency: false },
  { name: 'Cough', isEmergency: false },
  { name: 'Headache', isEmergency: false },
  { name: 'Sore Throat', isEmergency: false },
  { name: 'Runny or Stuffy Nose', isEmergency: false },
  { name: 'Body Aches', isEmergency: false },
  { name: 'Fatigue', isEmergency: false },
  { name: 'Nausea', isEmergency: false },
  { name: 'Vomiting', isEmergency: false },
  { name: 'Diarrhea', isEmergency: false },
  { name: 'Dizziness', isEmergency: false },
  { name: 'Rash', isEmergency: false },
  { name: 'Itching', isEmergency: false },
  { name: 'Heartburn', isEmergency: false },
  { name: 'Bloating', isEmergency: false },
  { name: 'Constipation', isEmergency: false },
  { name: 'Watery Eyes', isEmergency: false },
  { name: 'Chills', isEmergency: false },
  { name: 'Migraine', isEmergency: false },
  { name: 'Insomnia', isEmergency: false },
  { name: 'Joint Pain', isEmergency: false },
  { name: 'Back Pain', isEmergency: false },
  { name: 'Earache', isEmergency: false },
  { name: 'Sinus Pressure', isEmergency: false },
  { name: 'Allergies', isEmergency: false },
  { name: 'Anxiety', isEmergency: false },
  { name: 'Depression', isEmergency: false },
  { name: 'Acid Reflux', isEmergency: false },
  { name: 'Indigestion', isEmergency: false },
  { name: 'Frequent Urination', isEmergency: false },
  { name: 'Swelling', isEmergency: false },
  { name: 'Dry Skin', isEmergency: false },
  { name: 'Acne', isEmergency: false },
  { name: 'Hair Loss', isEmergency: false },
  { name: 'Weight Gain', isEmergency: false },
  { name: 'Weight Loss', isEmergency: false },
  { name: 'Bad Breath', isEmergency: false },
  { name: 'Toothache', isEmergency: false },
  { name: 'Blurred Vision', isEmergency: false },
  { name: 'Tinnitus (Ringing in Ears)', isEmergency: false },
];

export const KNOWN_SYMPTOM_NAMES = SYMPTOMS.map((s) => s.name);
