import { Button } from '@/components/ui/button';
import { CreditCard, ExternalLink } from 'lucide-react';

export default function PaymentsPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Payments, Borrowing &amp; Rewards</h1>
      </div>
      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
        <div className="flex flex-col items-center gap-2 text-center max-w-md">
            <CreditCard className="h-12 w-12 text-muted-foreground" />
          <h3 className="text-2xl font-bold tracking-tight">
            Advanced Features Available
          </h3>
          <p className="text-sm text-muted-foreground">
            For payments, borrowing, rewards, and everything else, please visit the AGT Forever App.
          </p>
          <a href="https://agt-forever-app.vercel.app/" target="_blank" rel="noopener noreferrer">
            <Button className="mt-4">
                <ExternalLink className="mr-2 h-4 w-4" />
                Go to AGT Forever App
            </Button>
          </a>
        </div>
      </div>
    </>
  );
}
