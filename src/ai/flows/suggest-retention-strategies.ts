'use server';
/**
 * @fileOverview An AI agent that suggests retention strategies based on a customer's churn risk level.
 *
 * - suggestRetentionStrategies - A function that suggests retention strategies.
 * - SuggestRetentionStrategiesInput - The input type for the suggestRetentionStrategies function.
 * - SuggestRetentionStrategiesOutput - The return type for the suggestRetentionStrategies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRetentionStrategiesInputSchema = z.object({
  riskScore: z.number().describe('The churn risk score of the customer (0-100).'),
  customerDetails: z.string().describe('Details about the customer, including their industry, company size, and key product usage.'),
  pastInteractions: z.string().describe('A summary of past interactions with the customer, including support tickets and sales calls.'),
});
export type SuggestRetentionStrategiesInput = z.infer<typeof SuggestRetentionStrategiesInputSchema>;

const SuggestRetentionStrategiesOutputSchema = z.object({
  strategySuggestions: z.array(z.string()).describe('A list of suggested retention strategies tailored to the customer.'),
  rationale: z.string().describe('The rationale behind the suggested strategies, explaining why they are appropriate for this customer.'),
});
export type SuggestRetentionStrategiesOutput = z.infer<typeof SuggestRetentionStrategiesOutputSchema>;

export async function suggestRetentionStrategies(input: SuggestRetentionStrategiesInput): Promise<SuggestRetentionStrategiesOutput> {
  return suggestRetentionStrategiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRetentionStrategiesPrompt',
  input: {schema: SuggestRetentionStrategiesInputSchema},
  output: {schema: SuggestRetentionStrategiesOutputSchema},
  prompt: `You are an expert customer success manager. Based on the customer's risk score, details, and past interactions, suggest retention strategies.

Risk Score: {{{riskScore}}}
Customer Details: {{{customerDetails}}}
Past Interactions: {{{pastInteractions}}}

Consider these factors when suggesting strategies:
*   Customer industry and company size
*   Key product usage
*   Past support issues
*   Sales call history

Provide specific and actionable strategies, along with a clear rationale for each suggestion.

Output should be an array of strategy suggestions, and a single string describing the rationale.
`,
});

const suggestRetentionStrategiesFlow = ai.defineFlow(
  {
    name: 'suggestRetentionStrategiesFlow',
    inputSchema: SuggestRetentionStrategiesInputSchema,
    outputSchema: SuggestRetentionStrategiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
