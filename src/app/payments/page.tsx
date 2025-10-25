import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CreditCard, ExternalLink, Globe } from 'lucide-react';

const externalLinks = [
    { href: 'https://ag-tagt.vercel.app/', label: 'ag-tagt.vercel.app' },
    { href: 'https://agt-platform.vercel.app/', label: 'agt-platform.vercel.app' },
    { href: 'https://studio-beta-rose-46.vercel.app/', label: 'studio-beta-rose-46.vercel.app' },
    { href: 'https://agt-forever.vercel.app/', label: 'agt-forever.vercel.app' },
    { href: 'https://agt-collateral-immortality.vercel.app/', label: 'agt-collateral-immortality' },
    { href: 'https://agt-35plus.vercel.app/', label: 'agt-35plus.vercel.app' },
    { href: 'https://agt-forever-ec19.vercel.app/', label: 'agt-forever-ec19.vercel.app' },
    { href: 'https://agt-forever-app.vercel.app/', label: 'agt-forever-app.vercel.app' },
    { href: 'https://84-woad.vercel.app/', label: '84-woad.vercel.app' },
    { href: '#', label: 'Placeholder 10' },
    { href: '#', label: 'Placeholder 11' },
    { href: '#', label: 'Placeholder 12' },
    { href: '#', label: 'Placeholder 13' },
    { href: '#', label: 'Placeholder 14' },
    { href: '#', label: 'Placeholder 15' },
    { href: '#', label: 'Placeholder 16' },
    { href: '#', label: 'Placeholder 17' },
    { href: '#', label: 'Placeholder 18' },
    { href: '#', label: 'Placeholder 19' },
    { href: '#', label: 'Placeholder 20' },
]

export default function PaymentsPage() {
  return (
    <div className="grid gap-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Payments, Borrowing &amp; Rewards</h1>
      </div>
      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-6 w-6" />
                <span>Advanced Features</span>
            </CardTitle>
            <CardDescription>
                For payments, borrowing, rewards, and everything else, please visit the AGT Forever App.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <a href="https://agt-forever-app.vercel.app/" target="_blank" rel="noopener noreferrer">
                <Button>
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Go to AGT Forever App
                </Button>
            </a>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Globe className="h-6 w-6" />
                <span>Ecosystem Links</span>
            </CardTitle>
            <CardDescription>
                Explore other applications and services in the Tomorrow's World Order ecosystem.
            </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {externalLinks.map(({ href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full justify-start">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        {label}
                    </Button>
                </a>
            ))}
          </div>
          <Separator />
           <a href="https://worldcoin.org/world-id" target="_blank" rel="noopener noreferrer">
                <Button className="w-full">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Verify with World ID
                </Button>
            </a>
        </CardContent>
      </Card>
    </div>
  );
}
