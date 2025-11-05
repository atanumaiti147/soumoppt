'use client';

import { useState, useMemo, useTransition } from 'react';
import type { Customer } from '@/lib/types';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { OverviewCharts } from '@/components/dashboard/overview-charts';
import { CustomerTable } from '@/components/customers/customer-table';
import {
  runGenerateRiskScore,
  runSuggestRetentionStrategies,
  markAsRetained,
} from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { RetentionModal } from '../customers/retention-modal';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type RetentionModalState = {
  isOpen: boolean;
  customer: Customer | null;
};

const TOTAL_SLIDES = 3;

export function DashboardClient({
  initialCustomers,
}: {
  initialCustomers: Customer[];
}) {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [currentSlide, setCurrentSlide] = useState(1);

  const [retentionModalState, setRetentionModalState] =
    useState<RetentionModalState>({ isOpen: false, customer: null });

  const stats = useMemo(() => {
    const totalMRR = customers.reduce((sum, c) => sum + c.monthlyPlanValue, 0);
    const atRiskCustomers = customers.filter((c) => c.status === 'At-Risk');
    const valueAtRisk = atRiskCustomers.reduce(
      (sum, c) => sum + c.monthlyPlanValue,
      0
    );
    const retainedCount = customers.filter(
      (c) => c.status === 'Retained'
    ).length;
    const atRiskOrRetainedCount = atRiskCustomers.length + retainedCount;
    const successRate =
      atRiskOrRetainedCount > 0
        ? (retainedCount / atRiskOrRetainedCount) * 100
        : 0;

    return {
      totalMRR,
      valueAtRisk,
      atRiskCount: atRiskCustomers.length,
      successRate,
    };
  }, [customers]);

  const chartData = useMemo(() => {
    const atRiskCount = customers.filter(c => c.status === 'At-Risk').length;
    const retainedCount = customers.filter(c => c.status === 'Retained').length;
    const activeCount = customers.filter(c => c.status === 'Active').length;

    return {
        retentionData: [
            { name: 'At-Risk', value: atRiskCount, fill: 'hsl(var(--destructive))' },
            { name: 'Retained', value: retainedCount, fill: 'hsl(var(--accent))' },
            { name: 'Active', value: activeCount, fill: 'hsl(var(--primary))' },
        ],
        varData: [
            { month: 'Jan', var: 3200 },
            { month: 'Feb', var: 2800 },
            { month: 'Mar', var: 4100 },
            { month: 'Apr', var: 3500 },
            { month: 'May', var: stats.valueAtRisk },
        ]
    }
  }, [customers, stats.valueAtRisk]);

  const updateCustomerState = (updatedCustomer: Customer) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === updatedCustomer.id ? updatedCustomer : c))
    );
  };

  const handleGenerateRisk = (customerId: string) => {
    startTransition(async () => {
      const result = await runGenerateRiskScore(customerId);
      if ('error' in result) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      } else {
        updateCustomerState(result);
        toast({
          title: 'Success',
          description: `Risk score generated for ${result.name}.`,
        });
      }
    });
  };

  const handleMarkAsRetained = (customerId: string) => {
    startTransition(async () => {
      const result = await markAsRetained(customerId);
      if ('error' in result) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      } else {
        updateCustomerState(result);
        toast({
          title: 'Success',
          description: `${result.name} marked as retained.`,
        });
      }
    });
  };

  const handleOpenRetentionModal = (customer: Customer) => {
    setRetentionModalState({ isOpen: true, customer });
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev < TOTAL_SLIDES ? prev + 1 : 1));
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev > 1 ? prev - 1 : TOTAL_SLIDES));
  };

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 sm:p-6 md:gap-8 md:p-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl sm:text-3xl font-bold tracking-tight">
          AI DCCPE
        </h1>
        <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{currentSlide} / {TOTAL_SLIDES}</span>
            <Button variant="outline" size="icon" onClick={goToPrevSlide}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Previous Slide</span>
            </Button>
            <Button variant="outline" size="icon" onClick={goToNextSlide}>
                <ArrowRight className="h-4 w-4" />
                <span className="sr-only">Next Slide</span>
            </Button>
        </div>
      </div>

      <div className="flex-1">
        {currentSlide === 1 && <StatsCards stats={stats} />}
        {currentSlide === 2 && <OverviewCharts data={chartData} />}
        {currentSlide === 3 && <CustomerTable
            customers={customers}
            isPending={isPending}
            onGenerateRisk={handleGenerateRisk}
            onMarkAsRetained={handleMarkAsRetained}
            onSuggestStrategy={handleOpenRetentionModal}
        />}
      </div>
      
      {retentionModalState.customer && (
        <RetentionModal
          isOpen={retentionModalState.isOpen}
          onClose={() => setRetentionModalState({ isOpen: false, customer: null })}
          customer={retentionModalState.customer}
          onSuggestStrategies={runSuggestRetentionStrategies}
        />
      )}
    </main>
  );
}
