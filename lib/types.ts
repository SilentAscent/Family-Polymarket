import type { RateDirection, SidePredictionStatus } from '@/data/predictions';

export interface LiveMarketState {
  currentSp500: number;
  currentValueNote: string;
  actualRateDirection: RateDirection;
  rateDirectionNote: string;
  marketCommentary: string;
}

export interface HistoricalSnapshotSummary {
  id: string;
  label: string;
  asOfLabel: string;
  sp500Close: number;
  actualRateDirection: RateDirection;
  note: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  sp500TargetPct: number | null;
  rateDirection: RateDirection | null;
  actualYtdPct: number;
  gapVsActual: number | null;
  rateCallCorrect: boolean | null;
  score: number;
  status: 'On Track' | 'In Range' | 'Needs Catch-Up' | 'Running Hot' | 'No Target';
  mostBullish: boolean;
  mostBearish: boolean;
  sidePredictionSummary: Record<SidePredictionStatus, number>;
  sidePredictions: { label: string; status: SidePredictionStatus }[];
}

export interface MarketQuote {
  symbol: 'SPX';
  price: number;
  asOf: string;
  note: string;
  source: 'seed';
}
