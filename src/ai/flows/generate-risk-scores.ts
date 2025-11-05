'use server';

/**
 * @fileOverview Assigns risk scores to customers using a churn prediction model.
 *
 * - generateRiskScores - A function that handles the generation of risk scores.
 * - GenerateRiskScoresInput - The input type for the generateRiskScores function.
 * - GenerateRiskScoresOutput - The return type for the generateRiskScores function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRiskScoresInputSchema = z.object({
  customerData: z.string().describe('Customer data including login frequency, feature adoption rates, support ticket volume/sentiment, and billing history.'),
});
export type GenerateRiskScoresInput = z.infer<typeof GenerateRiskScoresInputSchema>;

const GenerateRiskScoresOutputSchema = z.object({
  riskScore: z.number().describe('The risk score assigned to the customer, ranging from 0 to 1, where higher scores indicate higher churn risk.'),
  riskTier: z.string().describe('The risk tier of the customer (e.g., Low, Medium, High) based on the risk score.'),
  suggestedIntervention: z.string().describe('A suggested intervention strategy for the customer based on their risk tier.'),
});
export type GenerateRiskScoresOutput = z.infer<typeof GenerateRiskScoresOutputSchema>;

export async function generateRiskScores(input: GenerateRiskScoresInput): Promise<GenerateRiskScoresOutput> {
  return generateRiskScoresFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRiskScoresPrompt',
  input: {schema: GenerateRiskScoresInputSchema},
  output: {schema: GenerateRiskScoresOutputSchema},
  prompt: `You are an expert data analyst specializing in predicting customer churn.

You will use the provided customer data to assess the customer's risk of churning and assign a risk score, determine a risk tier, and suggest an intervention strategy.

Customer Data: {{{customerData}}}

Instructions:
1.  Analyze the customer data to determine the likelihood of churn.
2.  Assign a risk score between 0 and 1, where 0 indicates very low risk and 1 indicates very high risk.
3.  Determine the risk tier based on the following score ranges:
    -   0-0.3: Low Risk
    -   0.3-0.7: Medium Risk
    -   0.7-1: High Risk
4.  Suggest an intervention strategy based on the risk tier:
    -   Low Risk: Automated email with helpful tips and resources.
    -   Medium Risk: Personalized email offering additional support and training.
    -   High Risk: Personalized call from a Customer Success Manager with a feature incentive.

Output the riskScore, riskTier, and suggestedIntervention in JSON format.
`,
});

const generateRiskScoresFlow = ai.defineFlow(
  {
    name: 'generateRiskScoresFlow',
    inputSchema: GenerateRiskScoresInputSchema,
    outputSchema: GenerateRiskScoresOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
