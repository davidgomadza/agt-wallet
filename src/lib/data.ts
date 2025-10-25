import type { Asset, Transaction, RichListItem } from './types';

const generateChartData = () => {
  const data = [];
  for (let i = 30; i >= 0; i--) {
    data.push({
      date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toLocaleDateString(),
      value: Math.floor(Math.random() * (2000 - 1000 + 1) + 1000),
    });
  }
  return data;
};

export const assets: Asset[] = [
  { id: 'BTC', name: 'Bitcoin', value: '$65,432.10', change: '+2.5%', marketCap: '$1.3T', chartData: generateChartData() },
  { id: 'GTPS', name: 'GTPS', value: '$1,234.56', change: '+5.2%', marketCap: '$1.2B', chartData: generateChartData() },
  { id: 'BTCGT', name: 'BTCGT', value: '$45,678.90', change: '-1.8%', marketCap: '$850B', chartData: generateChartData() },
  { id: 'BTCYT', name: 'BTCYT', value: '$2,345.67', change: '+2.1%', marketCap: '$230B', chartData: generateChartData() },
  { id: 'GFI', name: 'GFI', value: '$0.89', change: '+10.5%', marketCap: '$89M', chartData: generateChartData() },
  { id: 'FCI', name: 'FCI', value: '$1.23', change: '-0.5%', marketCap: '$123M', chartData: generateChartData() },
  { id: 'AGT', name: 'AGT', value: '$5.67', change: '+3.4%', marketCap: '$567M', chartData: generateChartData() },
  { id: 'CLC', name: 'CLC', value: '$0.12', change: '-5.6%', marketCap: '$12M', chartData: generateChartData() },
  { id: 'RLT', name: 'RLT', value: '$123.45', change: '+1.2%', marketCap: '$1.2B', chartData: generateChartData() },
  { id: 'UTL', name: 'UTL', value: '$2.05', change: '+0.8%', marketCap: '$205M', chartData: generateChartData() },
];

export const transactions: Transaction[] = [
  { id: '1', assetId: 'BTCGT', assetName: 'BTCGT', type: 'Purchase', date: '2024-05-01', amount: 0.5, price: 45000, counterparty: 'Coinbase', network: 'Bitcoin' },
  { id: '2', assetId: 'GTPS', assetName: 'GTPS', type: 'Sale', date: '2024-05-03', amount: 10, price: 1250, counterparty: 'Kraken', network: 'Ethereum' },
  { id: '3', assetId: 'RLT', assetName: 'RLT', type: 'Transfer', date: '2024-05-05', amount: 50, price: 120, counterparty: '0x123...abc', network: 'Polygon' },
  { id: '4', assetId: 'GFI', assetName: 'GFI', type: 'Purchase', date: '2024-05-10', amount: 1000, price: 0.85, counterparty: 'Uniswap', network: 'Ethereum' },
  { id: '5', assetId: 'FCI', assetName: 'FCI', type: 'Purchase', date: '2024-05-12', amount: 500, price: 1.20, counterparty: 'Binance', network: 'BSC' },
  { id: '6', assetId: 'BTC', assetName: 'BTC', type: 'Sale', date: '2024-05-15', amount: 0.1, price: 66000, counterparty: 'Self-custody', network: 'Bitcoin' },
  { id: '7', assetId: 'AGT', assetName: 'AGT', type: 'Purchase', date: '2024-05-20', amount: 200, price: 5.50, counterparty: 'KuCoin', network: 'Solana' },
  { id: '8', assetId: 'CLC', assetName: 'CLC', type: 'Sale', date: '2024-05-22', amount: 5000, price: 0.15, counterparty: 'Gate.io', network: 'Tron' },
];

export const richList: RichListItem[] = [
  { rank: 1, address: '0x...a1b2', balance: 1000000, assetId: 'RLT' },
  { rank: 2, address: '0x...c3d4', balance: 750000, assetId: 'RLT' },
  { rank: 3, address: '0x...e5f6', balance: 500000, assetId: 'RLT' },
  { rank: 4, address: '0x...g7h8', balance: 250000, assetId: 'RLT' },
  { rank: 5, address: '0x...i9j0', balance: 100000, assetId: 'RLT' },
  { rank: 1, address: '0x...k1l2', balance: 500000, assetId: 'GTPS' },
  { rank: 2, address: '0x...m3n4', balance: 400000, assetId: 'GTPS' },
  { rank: 3, address: '0x...o5p6', balance: 300000, assetId: 'GTPS' },
  { rank: 4, address: '0x...q7r8', balance: 200000, assetId: 'GTPS' },
  { rank: 5, address: '0x...s9t0', balance: 100000, assetId: 'GTPS' },
];
