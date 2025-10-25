'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

export function NewsBulletin() {
  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="font-headline text-xl">AGT &amp; Ecosystem News</CardTitle>
        <CardDescription>
          Your central hub for the latest updates on AGT and supported assets.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Welcome to the Advanced Genetic Synthesis Technology (AGT) Wallet. Stay informed on all developments within the Gtps.Finance and Tomorrow's World Order ecosystem. For real-time news, market analysis, and project updates, please visit our official news portal.
        </p>
        <a href="https://bitcoinayt.world" target="_blank" rel="noopener noreferrer">
          <Button>
            <Globe className="mr-2 h-4 w-4" />
            Visit bitcoinayt.world
          </Button>
        </a>
      </CardContent>
    </Card>
  );
}
