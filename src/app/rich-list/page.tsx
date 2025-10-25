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
import { richList } from '@/lib/data';

const trackableAssets = ['RLT', 'GTPS'];

export default function RichListPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Rich List</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Top Holders</CardTitle>
          <CardDescription>
            Ranking of the top holders for tracked assets.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={trackableAssets[0]}>
            <TabsList className="mb-4">
              {trackableAssets.map((assetId) => (
                <TabsTrigger key={assetId} value={assetId}>
                  {assetId}
                </TabsTrigger>
              ))}
            </TabsList>
            {trackableAssets.map((assetId) => (
              <TabsContent key={assetId} value={assetId}>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">Rank</TableHead>
                      <TableHead>Address</TableHead>
                      <TableHead className="text-right">Balance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {richList
                      .filter((item) => item.assetId === assetId)
                      .map((item) => (
                        <TableRow key={item.rank}>
                          <TableCell className="font-medium">{item.rank}</TableCell>
                          <TableCell className="font-mono">{item.address}</TableCell>
                          <TableCell className="text-right">
                            {item.balance.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </>
  );
}
