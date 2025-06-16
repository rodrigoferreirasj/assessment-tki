
'use server';

/**
 * @fileOverview Generates personalized insights and descriptions of a user's TKI profile using AI.
 * THIS FILE IS NO LONGER ACTIVELY USED AS OF THE LATEST UPDATE.
 * Static content is now displayed based on dominant scores.
 *
 * - generateTKIInsights - A function that generates TKI insights.
 * - GenerateTKIInsightsInput - The input type for the generateTKIInsights function.
 * - GenerateTKIInsightsOutput - The return type for the generateTKIInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTKIInsightsInputSchema = z.object({
  competing: z.number().describe('The user\s score on the competing scale.'),
  collaborating: z.number().describe('The user\s score on the collaborating scale.'),
  compromising: z.number().describe('The user\s score on the compromising scale.'),
  avoiding: z.number().describe('The user\s score on the avoiding scale.'),
  accommodating: z.number().describe('The user\s score on the accommodating scale.'),
});
export type GenerateTKIInsightsInput = z.infer<typeof GenerateTKIInsightsInputSchema>;

const GenerateTKIInsightsOutputSchema = z.object({
  insights: z.string().describe('Personalized insights based on the TKI profile.'),
});
export type GenerateTKIInsightsOutput = z.infer<typeof GenerateTKIInsightsOutputSchema>;

export async function generateTKIInsights(input: GenerateTKIInsightsInput): Promise<GenerateTKIInsightsOutput> {
  // This flow is no longer called by the application but is kept for potential future use or reference.
  // It would require re-integration if AI insights are desired again.
  // For now, it will return a placeholder if somehow invoked.
  if (generateTKIInsightsFlow) {
     return generateTKIInsightsFlow(input);
  }
  return { insights: "AI Insight generation is currently disabled."};
}

const prompt = ai.definePrompt({
  name: 'generateTKIInsightsPrompt',
  input: {schema: GenerateTKIInsightsInputSchema},
  output: {schema: GenerateTKIInsightsOutputSchema},
  prompt: `You are an expert in conflict resolution and the Thomas-Kilmann Instrument (TKI). Given a user's TKI profile, provide personalized insights and descriptions of their conflict resolution tendencies.

  Competing: {{{competing}}}
  Collaborating: {{{collaborating}}}
  Compromising: {{{compromising}}}
  Avoiding: {{{avoiding}}}
  Accommodating: {{{accommodating}}}
  `,
});

const generateTKIInsightsFlow = ai.defineFlow(
  {
    name: 'generateTKIInsightsFlow',
    inputSchema: GenerateTKIInsightsInputSchema,
    outputSchema: GenerateTKIInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
