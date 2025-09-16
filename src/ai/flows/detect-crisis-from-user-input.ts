'use server';
/**
 * @fileOverview Detects concerning language patterns in user input and triggers crisis escalation if needed.
 *
 * - detectCrisis - A function that analyzes user input for crisis indicators.
 * - DetectCrisisInput - The input type for the detectCrisis function.
 * - DetectCrisisOutput - The return type for the detectCrisis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectCrisisInputSchema = z.object({
  userInput: z
    .string()
    .describe('The user input string to be checked for crisis indicators.'),
});
export type DetectCrisisInput = z.infer<typeof DetectCrisisInputSchema>;

const DetectCrisisOutputSchema = z.object({
  crisisDetected: z
    .boolean()
    .describe(
      'Whether or not a crisis is detected in the user input.  If true, the frontend should escalate to appropriate resources.'
    ),
  reason: z
    .string()
    .optional()
    .describe('The reason why a crisis was detected, if any.'),
});
export type DetectCrisisOutput = z.infer<typeof DetectCrisisOutputSchema>;

export async function detectCrisis(input: DetectCrisisInput): Promise<DetectCrisisOutput> {
  return detectCrisisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectCrisisPrompt',
  input: {schema: DetectCrisisInputSchema},
  output: {schema: DetectCrisisOutputSchema},
  prompt: `You are an AI assistant specializing in crisis detection.

  Your job is to analyze the user input and determine if the user is expressing any suicidal thoughts, self-harm ideation, or other dangerous ideas.

  If the user is expressing any of these, set crisisDetected to true. Otherwise, set it to false.

  Explain your reasoning in the reason field.

  User Input: {{{userInput}}}`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const detectCrisisFlow = ai.defineFlow(
  {
    name: 'detectCrisisFlow',
    inputSchema: DetectCrisisInputSchema,
    outputSchema: DetectCrisisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
