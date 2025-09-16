'use server';

import {
  analyzeGameResults,
  AnalyzeGameResultsInput,
} from '@/ai/flows/analyze-game-results';
import {
  detectCrisis,
} from '@/ai/flows/detect-crisis-from-user-input';
import {
  providePersonalizedWellnessSuggestions,
  ProvidePersonalizedWellnessSuggestionsInput,
} from '@/ai/flows/provide-personalized-wellness-suggestions';
import { mockAssistantContext } from '@/lib/data';

export async function analyzeGameResultsAction(
  results: Omit<AnalyzeGameResultsInput, 'userId' | 'timestamp'>
) {
  try {
    const input: AnalyzeGameResultsInput = {
      ...results,
      userId: 'user-123', // mock user id
      timestamp: new Date().toISOString(),
    };
    const analysis = await analyzeGameResults(input);
    return { success: true, data: analysis };
  } catch (error) {
    console.error('Error analyzing game results:', error);
    return { success: false, error: 'Failed to analyze game results.' };
  }
}

export type ChatMessage = {
  speaker: 'user' | 'assistant';
  text: string;
};

export async function getAssistantResponseAction(
  userInput: string,
  conversationHistory: ChatMessage[]
) {
  try {
    // 1. Crisis Detection
    const crisisCheck = await detectCrisis({ userInput });
    if (crisisCheck.crisisDetected) {
      return { success: true, crisisDetected: true, reason: crisisCheck.reason };
    }

    // 2. Get Wellness Suggestion
    const suggestionInput: ProvidePersonalizedWellnessSuggestionsInput = {
      ...mockAssistantContext,
      conversationHistory: [
        ...conversationHistory,
        { speaker: 'user', text: userInput },
      ],
    };
    const response = await providePersonalizedWellnessSuggestions(suggestionInput);

    return { success: true, crisisDetected: false, response: response.suggestion };
  } catch (error) {
    console.error('Error with assistant:', error);
    return { success: false, error: 'Sorry, I encountered an error. Please try again.' };
  }
}
