import type { MarketQuote } from '@/lib/types';

interface MarketDataProvider {
  getLatestSp500Quote(): Promise<MarketQuote>;
}

class ApiMarketDataProvider implements MarketDataProvider {
  constructor(private readonly endpoint = '/api/market/sp500') {}

  async getLatestSp500Quote(): Promise<MarketQuote> {
    const response = await fetch(this.endpoint, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error(`Market data request failed with status ${response.status}`);
    }

    return (await response.json()) as MarketQuote;
  }
}

const defaultProvider = new ApiMarketDataProvider();

export async function getLatestSp500Quote(provider: MarketDataProvider = defaultProvider) {
  return provider.getLatestSp500Quote();
}
