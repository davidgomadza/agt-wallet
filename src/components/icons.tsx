import { Coins, Bitcoin, DollarSign, Gem, Shield, Building, Link2, Factory, Globe } from 'lucide-react';

export const AssetFolioLogo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2L2 7l10 5 10-5-10-5z" fill="hsl(var(--primary))" />
    <path d="M2 17l10 5 10-5" />
    <path d="M2 12l10 5 10-5" />
  </svg>
);

export const AssetIcon = ({ asset, className }: { asset: string; className?: string }) => {
  const props = { className };
  switch (asset) {
    case 'GTPS':
      return <Coins {...props} />;
    case 'BTC':
    case 'BTCGT':
      return <Bitcoin {...props} />;
    case 'BTCYT':
      return <DollarSign {...props} />;
    case 'GFI':
      return <Gem {...props} />;
    case 'FCI':
      return <Shield {...props} />;
    case 'AGT':
      return <Building {...props} />;
    case 'CLC':
      return <Link2 {...props} />;
    case 'RLT':
      return <Factory {...props} />;
    default:
      return <Coins {...props} />;
  }
};

export const WebsiteIcon = Globe;
