// SymptomClarification.ts
'use server';

/**
 * @fileOverview Clarifies user-reported symptoms, correcting typos and colloquial terms.
 *
 * - clarifySymptom - A function that takes a symptom description and returns a list of suggested symptoms.
 * - ClarifySymptomInput - The input type for the clarifySymptom function.
 * - ClarifySymptomOutput - The return type for the clarifySymptom function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClarifySymptomInputSchema = z.object({
  symptomDescription: z
    .string()
    .describe('The user provided description of their symptom.'),
  knownSymptoms: z.array(z.string()).describe('A list of known, valid symptoms.'),
});
export type ClarifySymptomInput = z.infer<typeof ClarifySymptomInputSchema>;

const ClarifySymptomOutputSchema = z.object({
  suggestedSymptoms: z
    .array(z.string())
    .describe(
      'A list of suggested symptoms based on the user description, chosen from the list of known symptoms.'
    ),
});
export type ClarifySymptomOutput = z.infer<typeof ClarifySymptomOutputSchema>;

export async function clarifySymptom(input: ClarifySymptomInput): Promise<ClarifySymptomOutput> {
  return clarifySymptomFlow(input);
}

const clarifySymptomPrompt = ai.definePrompt({
  name: 'clarifySymptomPrompt',
  input: {schema: ClarifySymptomInputSchema},
  output: {schema: ClarifySymptomOutputSchema},
  prompt: `You are an expert medical assistant. Your task is to analyze a user's description of their symptoms and map it to a predefined list of known medical symptoms.

Symptom Description: "{{{symptomDescription}}}"

Known Symptoms: {{#each knownSymptoms}}"{{this}}"{{#unless @last}}, {{/unless}}{{/each}}

Your goal is to identify the most likely symptom(s) from the "Known Symptoms" list that correspond to the user's description.
- The user may use colloquial terms, slang, or even misspell words. Use your medical knowledge to interpret their meaning. For example, "my tummy hurts" could map to "Abdominal Pain".
- Prioritize the most probable matches. Return a small list of the best suggestions.
- You MUST only return symptoms that are present in the "Known Symptoms" list. Do not create or suggest any symptoms not on this list.
`,
});

const clarifySymptomFlow = ai.defineFlow(
  {
    name: 'clarifySymptomFlow',
    inputSchema: ClarifySymptomInputSchema,
    outputSchema: ClarifySymptomOutputSchema,
  },
  async input => {
    const {output} = await clarifySymptomPrompt(input);
    return output!;
  }
);
