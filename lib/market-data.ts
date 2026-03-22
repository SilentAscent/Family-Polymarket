import type { MarketQuote } from '@/lib/types';
import { marketSeed } from '@/data/predictions';

interface MarketDataProvider {
  getLatestSp500Quote(): Promise<MarketQuote>;
}

class SeededMarketDataProvider implements MarketDataProvider {
  async getLatestSp500Quote(): Promise<MarketQuote> {
    return {
      symbol: 'SPX',
      price: marketSeed.currentSp500,
      asOf: marketSeed.currentValueNote,
      note: 'Seeded S&P 500 snapshot loaded from local contest data.',
      source: 'seed',
    };
  }
}

const defaultProvider = new SeededMarketDataProvider();

export async function getLatestSp500Quote(provider: MarketDataProvider = defaultProvider) {
  return provider.getLatestSp500Quote();
}
