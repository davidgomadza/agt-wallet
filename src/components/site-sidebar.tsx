'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BarChart3,
  ArrowLeftRight,
  Crown,
  Sparkles,
  CreditCard,
  Bell,
  Globe,
  Mail,
  Phone,
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { AssetFolioLogo } from './icons';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

export const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/markets', label: 'Markets', icon: BarChart3 },
  { href: '/markets/bitcoinayt', label: 'BITCOINAYT', icon: BarChart3 },
  { href: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { href: '/rich-list', label: 'Rich List', icon: Crown },
  { href: '/diversify', label: 'Diversify', icon: Sparkles },
  { href: '/payments', label: 'Payments', icon: CreditCard },
];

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

const contactDetails = [
    { href: 'mailto:btcyt@bitcoinayt.world', label: 'btcyt@bitcoinayt.world', icon: Mail },
    { href: 'mailto:liveforever@buythecurefordeath.world', label: 'liveforever@buythecurefordeath.world', icon: Mail },
    { href: 'mailto:agt@agt.world', label: 'agt@agt.world', icon: Mail },
    { href: 'mailto:davidgomadza@hotmail.com', label: 'davidgomadza@hotmail.com', icon: Mail },
    { href: 'tel:00447719210295', label: '00447719210295', icon: Phone },
]


export function SiteSidebar() {
  const pathname = usePathname();
  return (
    <div className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <AssetFolioLogo className="h-8 w-8 text-primary" />
            <span className="font-headline text-lg">AGT Wallet</span>
          </Link>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" className="ml-auto h-8 w-8">
                  <Bell className="h-4 w-4" />
                  <span className="sr-only">Toggle notifications</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Notifications</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <div className="flex-1 overflow-auto py-2">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 transition-all',
                  pathname === href
                    ? 'bg-muted text-primary'
                    : 'text-muted-foreground hover:text-primary'
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </nav>
          <Separator className="my-4" />
           <div className="px-4 lg:px-6 mb-2">
             <p className="text-xs text-muted-foreground">
               Developed by Gtps.Finance
               <br />
               Part of Tomorrow's World Order
             </p>
           </div>
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
             <p className="px-3 py-2 text-xs font-semibold text-muted-foreground">External Links</p>
            {externalLinks.map(({ href, label }) => (
                <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 transition-all text-muted-foreground hover:text-primary'
                )}
              >
                <Globe className="h-4 w-4" />
                {label}
              </a>
            ))}
          </nav>
          <Separator className="my-4" />
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                <p className="px-3 py-2 text-xs font-semibold text-muted-foreground">Contact</p>
                {contactDetails.map(({ href, label, icon: Icon }) => (
                    <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 transition-all text-muted-foreground hover:text-primary'
                    )}
                    >
                    <Icon className="h-4 w-4" />
                    {label}
                    </a>
                ))}
            </nav>
        </div>
      </div>
    </div>
  );
}
