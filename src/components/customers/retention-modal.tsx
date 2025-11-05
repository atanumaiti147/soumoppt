'use client';

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, Lightbulb } from 'lucide-react';
import type { Customer } from '@/lib/types';
import { Badge } from '../ui/badge';

type RetentionModalProps = {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer;
  onSuggestStrategies: (
    customerId: string
  ) => Promise<
    { strategySuggestions: string[]; rationale: string } | { error: string }
  >;
};

export function RetentionModal({
  isOpen,
  onClose,
  customer,
  onSuggestStrategies,
}: RetentionModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [strategies, setStrategies] = useState<string[] | null>(null);
  const [rationale, setRationale] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      setError(null);
      setStrategies(null);
      setRationale(null);

      const fetchStrategies = async () => {
        const result = await onSuggestStrategies(customer.id);
        if ('error' in result) {
          setError(result.error);
        } else {
          setStrategies(result.strategySuggestions);
          setRationale(result.rationale);
        }
        setIsLoading(false);
      };

      fetchStrategies();
    }
  }, [isOpen, customer, onSuggestStrategies]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>
            AI Retention Strategies for {customer.name}
          </DialogTitle>
          <DialogDescription>
            Personalized suggestions to retain this customer based on their
            profile and risk score of{' '}
            <Badge variant="secondary">{customer.riskScore}</Badge>.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6">
          {isLoading && (
            <div className="flex items-center justify-center h-40">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="ml-4 text-muted-foreground">
                Generating strategies...
              </p>
            </div>
          )}
          {error && (
            <div className="text-destructive-foreground bg-destructive/80 p-4 rounded-md">
              <p className="font-bold">Error</p>
              <p>{error}</p>
            </div>
          )}
          {strategies && (
            <div>
              <h3 className="font-semibold mb-2">Suggested Strategies:</h3>
              <ul className="space-y-2 list-disc pl-5">
                {strategies.map((strategy, index) => (
                  <li key={index}>{strategy}</li>
                ))}
              </ul>
            </div>
          )}
          {rationale && (
            <div>
              <h3 className="font-semibold mb-2 flex items-center">
                <Lightbulb className="h-4 w-4 mr-2 text-accent" />
                Rationale
              </h3>
              <p className="text-sm text-muted-foreground bg-secondary/50 p-3 rounded-md border">
                {rationale}
              </p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
