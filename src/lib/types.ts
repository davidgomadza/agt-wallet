export type ChartDataPoint = {
  date: string;
  value: number;
};

export type Asset = {
  id: string;
  name: string;
  value: string;
  change: string;
  marketCap: string;
  chartData: ChartDataPoint[];
};

export type Transaction = {
  id: string;
  assetId: string;
  assetName: string;
  type: 'Purchase' | 'Sale' | 'Transfer';
  date: string;
  amount: number;
  price: number;
  counterparty: string;
  network: string;
};

export type RichListItem = {
  rank: number;
  address: string;
  balance: number;
  assetId: string;
};
