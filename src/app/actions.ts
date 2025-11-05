'use server';

import { generateRiskScores } from '@/ai/flows/generate-risk-scores';
import { suggestRetentionStrategies } from '@/ai/flows/suggest-retention-strategies';
import { getCustomers } from '@/lib/data';
import type { Customer } from '@/lib/types';

const db = getCustomers();

function formatCustomerDataForRisk(customer: Customer): string {
  return `Customer Name: ${customer.name},
Monthly Plan Value: $${customer.monthlyPlanValue},
Last Login: ${customer.loginFrequency} days ago,
Feature Adoption Rate: ${customer.featureAdoptionRate}%,
Support Tickets (last 30 days): ${customer.supportTicketVolume}`;
}

function formatCustomerDataForStrategy(customer: Customer): string {
    return `Customer is in the ${customer.company} industry. They are on a $${customer.monthlyPlanValue}/month plan. Their key product usage is indicated by a ${customer.featureAdoptionRate}% feature adoption rate.`;
}

function formatPastInteractions(customer: Customer): string {
    return `The customer has had ${customer.supportTicketVolume} support tickets in the last 30 days. Their login frequency is every ${customer.loginFrequency} days.`;
}


export async function runGenerateRiskScore(
  customerId: string
): Promise<Customer | { error: string }> {
  try {
    const customer = db.find((c) => c.id === customerId);
    if (!customer) {
      throw new Error('Customer not found');
    }

    const customerData = formatCustomerDataForRisk(customer);
    const result = await generateRiskScores({ customerData });

    const updatedCustomer: Customer = {
      ...customer,
      riskScore: Math.round(result.riskScore * 100),
      riskTier: result.riskTier as 'Low' | 'Medium' | 'High',
      status:
        result.riskTier === 'High' || result.riskTier === 'Medium'
          ? 'At-Risk'
          : 'Active',
      retentionStrategy: result.suggestedIntervention,
    };

    return updatedCustomer;
  } catch (e: any) {
    return { error: e.message || 'Failed to generate risk score.' };
  }
}

export async function runSuggestRetentionStrategies(
    customerId: string
  ): Promise<{ strategySuggestions: string[]; rationale: string } | { error: string }> {
    try {
      const customer = db.find((c) => c.id === customerId);
      if (!customer || customer.riskScore === null) {
        throw new Error('Customer not found or risk score not generated.');
      }
  
      const customerDetails = formatCustomerDataForStrategy(customer);
      const pastInteractions = formatPastInteractions(customer);
  
      const result = await suggestRetentionStrategies({
        riskScore: customer.riskScore,
        customerDetails,
        pastInteractions,
      });
  
      return result;
    } catch (e: any) {
      return { error: e.message || 'Failed to suggest retention strategies.' };
    }
  }
  
  export async function markAsRetained(customerId: string): Promise<Customer | { error: string }> {
    try {
        const customer = db.find((c) => c.id === customerId);
        if (!customer) {
          throw new Error('Customer not found');
        }

        const updatedCustomer: Customer = { ...customer, status: 'Retained' };
        return updatedCustomer;

    } catch(e: any) {
        return { error: e.message || 'Failed to update customer status.' };
    }
  }