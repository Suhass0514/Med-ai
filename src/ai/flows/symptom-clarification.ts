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
  prompt: `Given the following user-provided symptom description and a list of known symptoms, suggest the most relevant symptoms from the known symptoms list.

Symptom Description: {{{symptomDescription}}}

Known Symptoms: {{#each knownSymptoms}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Ensure that the suggested symptoms are chosen exclusively from the list of known symptoms. Do not invent new symptoms.  Return a small number of the best matches.  Prioritize likely matches even if the user's description contains typos.  Use your knowledge of medical terminology to understand what the user meant.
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
