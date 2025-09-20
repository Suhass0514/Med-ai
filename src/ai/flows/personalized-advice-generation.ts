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
  medications: z.array(z.object({
    drugName: z.string().describe("The generic drug name of the medication."),
    description: z.string().describe("A brief description of what the medication is used for and important considerations.")
  })).describe("A list of relevant over-the-counter medications. This should only be populated for non-emergency symptoms.")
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

VERY IMPORTANT: You are NOT a medical professional. Your advice is for informational purposes ONLY and is NOT a substitute for professional medical advice, diagnosis, or treatment. Always begin your response with a clear, prominent disclaimer stating this.

User's Symptoms: {{{symptoms}}}

Based on these symptoms, generate the following:
1.  **Advice**: Provide patient-friendly advice and general recommendations. Be empathetic and reassuring. Explain potential causes in simple terms if possible.
2.  **Next Steps**: Provide a clear, numbered list of actionable next steps. This could include suggesting lifestyle changes, advising a doctor's visit (specifying urgency), or recommending seeking immediate medical attention.
3.  **Medications**: For non-emergency symptoms ONLY, suggest a few common, over-the-counter first-aid medications. For each medication, provide the generic **Drug Name** (e.g., "Ibuprofen", "Loperamide") and a brief, simple **Description**. Explicitly state that users should read the label and consult a pharmacist or doctor before taking any medication. If the symptoms are serious or an emergency, this list should be empty.

The tone should be professional, caring, and easy for a layperson to understand. Avoid overly technical jargon. Prioritize safety above all else.`,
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
