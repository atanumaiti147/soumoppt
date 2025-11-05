'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DollarSign, Users, Target, TrendingUp } from 'lucide-react';

type StatsCardsProps = {
  stats: {
    totalMRR: number;
    valueAtRisk: number;
    atRiskCount: number;
    successRate: number;
  };
};

export function StatsCards({ stats }: StatsCardsProps) {
  const { totalMRR, valueAtRisk, atRiskCount, successRate } = stats;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);

  const cardData = [
    {
      title: 'Total MRR',
      value: formatCurrency(totalMRR),
      icon: DollarSign,
      description: 'Total monthly recurring revenue.',
    },
    {
      title: 'Value at Risk (VAR)',
      value: formatCurrency(valueAtRisk),
      icon: TrendingUp,
      description: 'Potential revenue from predicted churners.',
    },
    {
      title: 'At-Risk Customers',
      value: atRiskCount,
      icon: Users,
      description: 'High/medium risk customers.',
    },
    {
      title: 'Retention Success Rate',
      value: `${successRate.toFixed(1)}%`,
      icon: Target,
      description: 'Successfully retained at-risk customers.',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cardData.map((card, index) => (
        <Card key={index} className="transition-all hover:shadow-lg hover:-translate-y-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className="text-xs text-muted-foreground">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
