'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Bot, Sparkles, CheckCircle, Hourglass } from 'lucide-react';
import type { Customer } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

type CustomerTableProps = {
  customers: Customer[];
  isPending: boolean;
  onGenerateRisk: (customerId: string) => void;
  onMarkAsRetained: (customerId: string) => void;
  onSuggestStrategy: (customer: Customer) => void;
};

const RiskBadge = ({
  tier,
}: {
  tier: 'Low' | 'Medium' | 'High' | null;
}) => {
  if (!tier)
    return <Badge variant="secondary">N/A</Badge>;

  const variant = {
    Low: 'default',
    Medium: 'secondary',
    High: 'destructive',
  }[tier] as 'default' | 'secondary' | 'destructive';
  
  const className = {
    Low: 'bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30 hover:bg-yellow-500/30',
    High: 'bg-red-500/20 text-red-700 border-red-500/30 hover:bg-red-500/30',
  }[tier];


  return <Badge variant={tier === 'High' ? 'destructive' : 'outline'} className={cn('font-semibold', className)}>{tier} Risk</Badge>;
};

const StatusBadge = ({ status }: { status: Customer['status']}) => {
    const statusInfo = {
        'Active': { icon: CheckCircle, className: 'text-green-600' },
        'At-Risk': { icon: Hourglass, className: 'text-yellow-600' },
        'Churned': { icon: 'XCircle', className: 'text-red-600' },
        'Retained': { icon: Shield, className: 'text-blue-600' },
    }
    const { icon: Icon, className } = statusInfo[status] || statusInfo['Active'];
    return (
        <Badge variant="outline" className={cn('bg-opacity-20', className)}>
            <Icon className="mr-1 h-3 w-3" />
            {status}
        </Badge>
    );
}

import { cn } from '@/lib/utils';
import { Shield, XCircle } from 'lucide-react';

export function CustomerTable({
  customers,
  isPending,
  onGenerateRisk,
  onMarkAsRetained,
  onSuggestStrategy,
}: CustomerTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Overview</CardTitle>
        <CardDescription>
          Detailed list of customers, their churn risk, and recommended actions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">MRR</TableHead>
                <TableHead className="text-center">Risk Score</TableHead>
                <TableHead className="text-center">Risk Tier</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id} className="transition-colors hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={customer.avatarUrl} alt={customer.name} data-ai-hint="person face" />
                        <AvatarFallback>
                          {customer.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{customer.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {customer.email}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-center"><StatusBadge status={customer.status} /></TableCell>
                  <TableCell className="text-right font-mono">${customer.monthlyPlanValue.toLocaleString()}</TableCell>
                  <TableCell className="text-center font-medium">
                  {isPending ? <Skeleton className="h-5 w-8 mx-auto" /> : customer.riskScore ?? 'N/A'}
                  </TableCell>
                  <TableCell className="text-center">
                    {isPending ? <Skeleton className="h-6 w-20 mx-auto" /> : <RiskBadge tier={customer.riskTier} />}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" disabled={isPending}>
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => onGenerateRisk(customer.id)}
                        >
                          <Bot className="mr-2 h-4 w-4" />
                          Generate Risk Score
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onSuggestStrategy(customer)}
                          disabled={!customer.riskScore}
                        >
                          <Sparkles className="mr-2 h-4 w-4" />
                          Suggest Strategies
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onMarkAsRetained(customer.id)}
                          disabled={customer.status !== 'At-Risk'}
                        >
                            <CheckCircle className="mr-2 h-4 w-4" />
                          Mark as Retained
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
