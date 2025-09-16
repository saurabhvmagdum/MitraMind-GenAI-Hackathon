'use server';

/**
 * @fileOverview Analyzes game results and provides insights related to mental wellbeing.
 *
 * - analyzeGameResults - A function that handles the game result analysis process.
 * - AnalyzeGameResultsInput - The input type for the analyzeGameResults function.
 * - AnalyzeGameResultsOutput - The return type for the analyzeGameResults function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeGameResultsInputSchema = z.object({
  gameType: z.string().describe('The type of game played (e.g., memory, reaction time, mood survey).'),
  results: z.string().describe('The game results data as a string.'),
  userId: z.string().describe('The ID of the user who played the game.'),
  timestamp: z.string().describe('The timestamp of when the game was played.'),
});
export type AnalyzeGameResultsInput = z.infer<typeof AnalyzeGameResultsInputSchema>;

const AnalyzeGameResultsOutputSchema = z.object({
  insights: z.string().describe('Insights related to the user\'s mental wellbeing based on the game results.'),
  concerns: z.string().describe('Potential areas of concern identified from the game results.'),
});
export type AnalyzeGameResultsOutput = z.infer<typeof AnalyzeGameResultsOutputSchema>;

export async function analyzeGameResults(input: AnalyzeGameResultsInput): Promise<AnalyzeGameResultsOutput> {
  return analyzeGameResultsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeGameResultsPrompt',
  input: {schema: AnalyzeGameResultsInputSchema},
  output: {schema: AnalyzeGameResultsOutputSchema},
  prompt: `You are an AI assistant designed to analyze game results and provide insights related to the user\'s mental wellbeing.

  Analyze the following game results and identify any patterns or potential areas of concern.

  Game Type: {{{gameType}}}
  Results: {{{results}}}
  User ID: {{{userId}}}
  Timestamp: {{{timestamp}}}

  Provide insights and identify any potential concerns related to the user\'s mental wellbeing.
  Be concise and focus on the most important aspects of the results.
`,
});

const analyzeGameResultsFlow = ai.defineFlow(
  {
    name: 'analyzeGameResultsFlow',
    inputSchema: AnalyzeGameResultsInputSchema,
    outputSchema: AnalyzeGameResultsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
