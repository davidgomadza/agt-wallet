'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { assets } from '@/lib/data';
import { AssetIcon } from '@/components/icons';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function MarketsPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Markets</h1>
      </div>
      <Tabs defaultValue={assets[0].id}>
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-5 lg:grid-cols-10 mb-4">
            {assets.map(asset => (
                <TabsTrigger key={asset.id} value={asset.id}>{asset.name}</TabsTrigger>
            ))}
        </TabsList>

        {assets.map(asset => {
             const chartConfig = {
                value: {
                  label: "Price (USD)",
                  color: "hsl(var(--primary))",
                },
              } satisfies ChartConfig

            return (
                <TabsContent key={asset.id} value={asset.id}>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <AssetIcon asset={asset.id} className="h-6 w-6" />
                                <span>{asset.name} Price Chart</span>
                            </CardTitle>
                            <CardDescription>
                                Historical price data for the last 30 days.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full">
                                <ChartContainer config={chartConfig}>
                                    <AreaChart
                                    accessibilityLayer
                                    data={asset.chartData}
                                    margin={{
                                        left: 12,
                                        right: 12,
                                    }}
                                    >
                                    <CartesianGrid vertical={false} />
                                    <XAxis
                                        dataKey="date"
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                        tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    />
                                    <YAxis
                                        tickFormatter={(value) => `$${value}`}
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                        width={80}
                                    />
                                    <ChartTooltip
                                        cursor={true}
                                        content={<ChartTooltipContent indicator="dot" />}
                                    />
                                    <Area
                                        dataKey="value"
                                        type="natural"
                                        fill="hsl(var(--primary) / 0.1)"
                                        stroke="hsl(var(--primary))"
                                        stackId="a"
                                    />
                                    </AreaChart>
                                </ChartContainer>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            )
        })}

      </Tabs>
      <Card>
        <CardHeader>
          <CardTitle>Asset Overview</CardTitle>
          <CardDescription>
            Summary of all tracked assets.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>24h Change</TableHead>
                <TableHead className="text-right">Market Cap</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset) => {
                const isPositive = asset.change.startsWith('+');
                return (
                  <TableRow key={asset.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <AssetIcon asset={asset.id} className="h-6 w-6" />
                        <span className="font-medium">{asset.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{asset.value}</TableCell>
                    <TableCell>
                        <Badge variant={isPositive ? 'default': 'destructive'} className={cn(!isPositive && 'bg-red-500/80', isPositive && 'bg-green-500/80')}>
                            {asset.change}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right">{asset.marketCap}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
