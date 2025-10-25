'use server';

/**
 * @fileOverview A diversification plan suggestion AI agent.
 *
 * - suggestDiversificationPlans - A function that suggests diversification plans.
 * - SuggestDiversificationPlansInput - The input type for the suggestDiversificationPlans function.
 * - SuggestDiversificationPlansOutput - The return type for the suggestDiversificationPlans function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDiversificationPlansInputSchema = z.object({
  portfolioComposition: z
    .string()
    .describe(
      'A description of the user\'s current portfolio composition, including the assets held and their relative proportions.'
    ),
  riskTolerance: z
    .string()
    .describe(
      'The user\'s risk tolerance level (e.g., low, medium, high).'
    ),
  investmentGoals: z
    .string()
    .describe(
      'The user\'s investment goals (e.g., long-term growth, income generation, capital preservation).'
    ),
});
export type SuggestDiversificationPlansInput = z.infer<
  typeof SuggestDiversificationPlansInputSchema
>;

const SuggestDiversificationPlansOutputSchema = z.object({
  diversificationPlan: z
    .string()
    .describe(
      'A suggested diversification plan, including specific asset allocations and rationale.'
    ),
});
export type SuggestDiversificationPlansOutput = z.infer<
  typeof SuggestDiversificationPlansOutputSchema
>;

export async function suggestDiversificationPlans(
  input: SuggestDiversificationPlansInput
): Promise<SuggestDiversificationPlansOutput> {
  return suggestDiversificationPlansFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDiversificationPlansPrompt',
  input: {schema: SuggestDiversificationPlansInputSchema},
  output: {schema: SuggestDiversificationPlansOutputSchema},
  prompt: `You are an expert financial advisor specializing in diversification strategies.

You will use this information to suggest a diversification plan for the user.

Consider the user's current portfolio composition, risk tolerance, and investment goals.

Current Portfolio Composition: {{{portfolioComposition}}}
Risk Tolerance: {{{riskTolerance}}}
Investment Goals: {{{investmentGoals}}}

Suggest a diversification plan that includes specific asset allocations and rationale.
`,
});

const suggestDiversificationPlansFlow = ai.defineFlow(
  {
    name: 'suggestDiversificationPlansFlow',
    inputSchema: SuggestDiversificationPlansInputSchema,
    outputSchema: SuggestDiversificationPlansOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
