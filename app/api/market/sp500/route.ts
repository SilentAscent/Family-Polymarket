import { NextResponse } from 'next/server';
import { marketSeed } from '@/data/predictions';
import type { MarketQuote } from '@/lib/types';

export async function GET() {
  const payload: MarketQuote = {
    symbol: 'SPX',
    price: marketSeed.currentSp500,
    asOf: marketSeed.currentValueNote,
    note: 'Mock S&P 500 feed served from the app API route.',
    source: 'mock',
  };

  return NextResponse.json(payload);
}
