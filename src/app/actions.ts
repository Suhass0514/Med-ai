'use server';

import { clarifySymptom } from '@/ai/flows/symptom-clarification';
import { generatePersonalizedAdvice, PersonalizedAdviceOutput } from '@/ai/flows/personalized-advice-generation';
import { KNOWN_SYMPTOM_NAMES } from '@/lib/symptoms';

export async function getSymptomSuggestions(
  symptomDescription: string
): Promise<string[]> {
  if (!symptomDescription.trim()) {
    return [];
  }
  try {
    const result = await clarifySymptom({
      symptomDescription,
      knownSymptoms: KNOWN_SYMPTOM_NAMES,
    });
    return result.suggestedSymptoms;
  } catch (error) {
    console.error('Error in getSymptomSuggestions:', error);
    return [];
  }
}

export async function getAdvice(
  symptoms: string[]
): Promise<PersonalizedAdviceOutput | null> {
  if (symptoms.length === 0) {
    return null;
  }
  try {
    const result = await generatePersonalizedAdvice({
      symptoms: symptoms.join(', '),
    });
    return result;
  } catch (error) {
    console.error('Error in getAdvice:', error);
    return null;
  }
}
