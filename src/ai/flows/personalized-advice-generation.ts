'use server';

/**
 * @fileOverview A personalized advice generation AI agent.
 *
 * - generatePersonalizedAdvice - A function that generates personalized advice based on symptoms.
 * - PersonalizedAdviceInput - The input type for the generatePersonalizedAdvice function.
 * - PersonalizedAdviceOutput - The return type for the generatePersonalizedAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedAdviceInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A description of the identified symptoms reported by the user.'),
});
export type PersonalizedAdviceInput = z.infer<typeof PersonalizedAdviceInputSchema>;

const PersonalizedAdviceOutputSchema = z.object({
  advice: z.string().describe('Personalized advice and recommendations based on the symptoms.'),
  nextSteps: z.string().describe('Recommended next steps for the user.'),
});
export type PersonalizedAdviceOutput = z.infer<typeof PersonalizedAdviceOutputSchema>;

export async function generatePersonalizedAdvice(input: PersonalizedAdviceInput): Promise<PersonalizedAdviceOutput> {
  return personalizedAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedAdvicePrompt',
  input: {schema: PersonalizedAdviceInputSchema},
  output: {schema: PersonalizedAdviceOutputSchema},
  prompt: `You are an AI-powered healthcare chatbot. Analyze the user's reported symptoms and provide clear, patient-friendly advice and recommendations.

Symptoms: {{{symptoms}}}

Respond with personalized advice and recommended next steps, such as suggesting over-the-counter medicine, a doctor's visit, or going to the ER.  The tone should be clear and easy for a layperson to understand.`,
});

const personalizedAdviceFlow = ai.defineFlow(
  {
    name: 'personalizedAdviceFlow',
    inputSchema: PersonalizedAdviceInputSchema,
    outputSchema: PersonalizedAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
