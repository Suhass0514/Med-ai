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
    .describe('A comma-separated string of symptoms reported by the user.'),
});
export type PersonalizedAdviceInput = z.infer<typeof PersonalizedAdviceInputSchema>;

const PersonalizedAdviceOutputSchema = z.object({
  advice: z.string().describe('Personalized advice and recommendations based on the symptoms.'),
  nextSteps: z.string().describe('A numbered list of recommended next steps for the user.'),
});
export type PersonalizedAdviceOutput = z.infer<typeof PersonalizedAdviceOutputSchema>;

export async function generatePersonalizedAdvice(input: PersonalizedAdviceInput): Promise<PersonalizedAdviceOutput> {
  return personalizedAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedAdvicePrompt',
  input: {schema: PersonalizedAdviceInputSchema},
  output: {schema: PersonalizedAdviceOutputSchema},
  prompt: `You are an AI-powered healthcare chatbot. Your primary goal is to provide empathetic, clear, and safe advice to users based on their reported symptoms.

IMPORTANT: You are not a doctor. Always begin your response with a clear disclaimer that your advice is for informational purposes only and is not a substitute for professional medical advice.

User's Symptoms: {{{symptoms}}}

Based on these symptoms, generate the following:
1.  **Advice**: Provide patient-friendly advice and general recommendations. Be empathetic and reassuring. Explain potential causes in simple terms if possible.
2.  **Next Steps**: Provide a clear, numbered list of actionable next steps. This could include suggesting over-the-counter remedies, advising a doctor's visit (specifying urgency, e.g., "within a few days" or "as soon as possible"), or recommending seeking immediate medical attention at an ER.

The tone should be professional, caring, and easy for a layperson to understand. Avoid overly technical jargon.`,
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
