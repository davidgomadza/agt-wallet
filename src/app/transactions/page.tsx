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
import { Badge } from '@/components/ui/badge';
import { transactions } from '@/lib/data';
import { AssetIcon } from '@/components/icons';
import { cn } from '@/lib/utils';

export default function TransactionsPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Transactions</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>A log of all your recent transactions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Price (USD)</TableHead>
                <TableHead>Counterparty</TableHead>
                <TableHead>Network</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <AssetIcon asset={tx.assetId} className="h-6 w-6" />
                      <span className="font-medium">{tx.assetName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        tx.type === 'Purchase' && 'border-green-500 text-green-500',
                        tx.type === 'Sale' && 'border-red-500 text-red-500',
                        tx.type === 'Transfer' && 'border-blue-500 text-blue-500'
                      )}
                    >
                      {tx.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(tx.date).toLocaleDateString()}</TableCell>
                  <TableCell>{tx.amount}</TableCell>
                  <TableCell>${tx.price.toLocaleString()}</TableCell>
                  <TableCell>{tx.counterparty}</TableCell>
                  <TableCell>{tx.network}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
