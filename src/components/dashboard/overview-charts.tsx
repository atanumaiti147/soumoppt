'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, Pie, PieChart, Cell } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';

type OverviewChartsProps = {
  data: {
    retentionData: { name: string; value: number, fill: string }[];
    varData: { month: string; var: number }[];
  };
};

const barChartConfig = {
  var: {
    label: 'Value at Risk',
  },
} satisfies ChartConfig;

const pieChartConfig = {
  customers: {
    label: 'Customers',
  },
  'At-Risk': {
    label: 'At-Risk',
  },
  Retained: {
    label: 'Retained',
  },
  Active: {
    label: 'Active',
  },
} satisfies ChartConfig;


export function OverviewCharts({ data }: OverviewChartsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Value at Risk (VAR) - Last 5 Months</CardTitle>
          <CardDescription>
            This chart shows the potential monthly revenue loss from customers
            predicted to churn.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={barChartConfig} className="h-[250px] w-full">
            <BarChart accessibilityLayer data={data.varData}>
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
              />
              <YAxis
                tickFormatter={(value) => `$${value / 1000}k`}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={35}
                fontSize={12}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar
                dataKey="var"
                fill="hsl(var(--primary))"
                radius={8}
                barSize={40}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Customer Retention Status</CardTitle>
          <CardDescription>
            A breakdown of customers by their current churn risk status.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
        <ChartContainer
            config={pieChartConfig}
            className="h-[250px] w-full max-w-[300px]"
          >
            <PieChart accessibilityLayer>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
               <Pie
                data={data.retentionData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                strokeWidth={5}
              >
                 {data.retentionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <ChartLegend content={<ChartLegendContent nameKey="name" />} />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
