export type Customer = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  company: string;
  monthlyPlanValue: number;
  loginFrequency: number;
  featureAdoptionRate: number;
  supportTicketVolume: number;
  status: 'Active' | 'At-Risk' | 'Churned' | 'Retained';
  riskScore: number | null;
  riskTier: 'Low' | 'Medium' | 'High' | null;
  retentionStrategy?: string;
};
