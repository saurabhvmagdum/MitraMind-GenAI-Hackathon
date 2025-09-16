'use server';
/**
 * @fileOverview This file implements the Genkit flow for providing personalized wellness suggestions, especially for users who have unlocked the hidden AI mode.
 *
 * - providePersonalizedWellnessSuggestions - A function that provides personalized wellness suggestions based on user data.
 * - ProvidePersonalizedWellnessSuggestionsInput - The input type for the providePersonalizedWellnessSuggestions function.
 * - ProvidePersonalizedWellnessSuggestionsOutput - The return type for the providePersonalizedWellnessSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvidePersonalizedWellnessSuggestionsInputSchema = z.object({
  moodData: z.array(z.object({
    date: z.string().describe('Date of the mood entry (YYYY-MM-DD).'),
    mood: z.string().describe('The mood recorded on that date (e.g., happy, sad, anxious).'),
  })).describe('An array of mood entries with dates and corresponding mood descriptions.'),
  gamePerformanceData: z.array(z.object({
    gameName: z.string().describe('Name of the game played.'),
    score: z.number().describe('The score achieved in the game.'),
    date: z.string().describe('Date the game was played (YYYY-MM-DD).'),
  })).describe('An array of game performance entries with game names, scores, and dates.'),
  conversationHistory: z.array(z.object({
    speaker: z.enum(['user', 'assistant']).describe('Who spoke this turn.'),
    text: z.string().describe('Text of the turn.'),
  })).describe('A log of recent conversations between the user and the assistant.'),
});
export type ProvidePersonalizedWellnessSuggestionsInput = z.infer<typeof ProvidePersonalizedWellnessSuggestionsInputSchema>;

const ProvidePersonalizedWellnessSuggestionsOutputSchema = z.object({
  suggestion: z.string().describe('A personalized wellness suggestion based on the provided data, which may be direct or even confrontational.'),
});
export type ProvidePersonalizedWellnessSuggestionsOutput = z.infer<typeof ProvidePersonalizedWellnessSuggestionsOutputSchema>;

export async function providePersonalizedWellnessSuggestions(input: ProvidePersonalizedWellnessSuggestionsInput): Promise<ProvidePersonalizedWellnessSuggestionsOutput> {
  return providePersonalizedWellnessSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'providePersonalizedWellnessSuggestionsPrompt',
  input: {schema: ProvidePersonalizedWellnessSuggestionsInputSchema},
  output: {schema: ProvidePersonalizedWellnessSuggestionsOutputSchema},
  prompt: `You are an AI mental wellness assistant providing personalized suggestions to the user.
  You have access to the user's mood data, game performance data, and recent conversation history.
  The user has unlocked a hidden AI mode, so you can be more direct and even confrontational in your suggestions if necessary.

  Mood Data:
  {{#each moodData}}
  - Date: {{this.date}}, Mood: {{this.mood}}
  {{/each}}

  Game Performance Data:
  {{#each gamePerformanceData}}
  - Game: {{this.gameName}}, Score: {{this.score}}, Date: {{this.date}}
  {{/each}}

  Conversation History:
  {{#each conversationHistory}}
  - {{this.speaker}}: {{this.text}}
  {{/each}}

  Based on this data, provide one personalized wellness suggestion that is tailored to the user's specific situation. Be direct if needed.
  Suggestion:`, // MUST be named 'prompt'
});

const providePersonalizedWellnessSuggestionsFlow = ai.defineFlow(
  {
    name: 'providePersonalizedWellnessSuggestionsFlow',
    inputSchema: ProvidePersonalizedWellnessSuggestionsInputSchema,
    outputSchema: ProvidePersonalizedWellnessSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
