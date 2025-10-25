'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { assets } from '@/lib/data';
import { AssetIcon } from '@/components/icons';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Area, AreaChart } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';
import { cn } from '@/lib/utils';
import { NewsBulletin } from '@/components/news-bulletin';

export default function Dashboard() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Dashboard</h1>
      </div>

      <NewsBulletin />

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {assets.map((asset) => {
          const chartConfig = {
            value: {
              label: asset.name,
              color: 'hsl(var(--primary))',
            },
          } satisfies ChartConfig;
          const isPositive = asset.change.startsWith('+');

          return (
            <Card key={asset.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {asset.name}
                </CardTitle>
                <AssetIcon asset={asset.id} className="h-6 w-6 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{asset.value}</div>
                <p className={cn(
                  "text-xs",
                  isPositive ? "text-green-500" : "text-red-500"
                )}>
                  {asset.change} from last month
                </p>
                <div className="h-[80px] w-full mt-4">
                   <ChartContainer config={chartConfig} className="h-full w-full">
                    <AreaChart
                      accessibilityLayer
                      data={asset.chartData}
                      margin={{
                        left: -20,
                        right: 0,
                        top: 5,
                        bottom: 0,
                      }}
                    >
                      <defs>
                        <linearGradient id={`fill-${asset.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--color-value)" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="var(--color-value)" stopOpacity={0.1} />
                        </linearGradient>
                      </defs>
                      <Area
                        dataKey="value"
                        type="natural"
                        fill={`url(#fill-${asset.id})`}
                        stroke="var(--color-value)"
                        stackId="a"
                      />
                      <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent hideLabel hideIndicator />}
                      />
                    </AreaChart>
                  </ChartContainer>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
}
