export type RateDirection = 'Down' | 'Flat' | 'Up';
export type SidePredictionStatus = 'Pending' | 'True' | 'False';

export interface SidePrediction {
  label: string;
  status: SidePredictionStatus;
}

export interface FamilyPrediction {
  name: string;
  sp500TargetPct: number | null;
  rateDirection: RateDirection | null;
  sidePredictions: SidePrediction[];
}

export interface MarketSeed {
  startingSp500: number;
  startingReferenceLabel: string;
  currentSp500: number;
  currentValueNote: string;
  actualRateDirection: RateDirection;
  rateDirectionNote: string;
  marketCommentary: string;
}

export interface MonthlySnapshot {
  id: string;
  label: string;
  asOfLabel: string;
  sp500Close: number;
  actualRateDirection: RateDirection;
  note: string;
}

export interface FinalYearReview {
  finalSp500: number;
  finalReferenceLabel: string;
  actualRateDirection: RateDirection;
  summary: string;
}

export const familyPredictions: FamilyPrediction[] = [
  {
    name: 'Dad',
    sp500TargetPct: 8.7,
    rateDirection: 'Down',
    sidePredictions: [
      { label: 'AI/AGI accelerates', status: 'True' },
      { label: 'Robotics advances', status: 'True' },
      { label: 'Quantum computing advances', status: 'Pending' },
      { label: 'Fusion advances', status: 'Pending' },
      { label: 'Ukraine war settled in 2026', status: 'False' },
      { label: 'Taylor Swift married by June', status: 'False' },
    ],
  },
  {
    name: 'Joey',
    sp500TargetPct: 13,
    rateDirection: 'Down',
    sidePredictions: [{ label: 'State fraud exposed', status: 'Pending' }],
  },
  {
    name: 'Heather',
    sp500TargetPct: 10,
    rateDirection: 'Down',
    sidePredictions: [
      { label: 'Large military campaign in Venezuela', status: 'False' },
      { label: 'Maduro out', status: 'False' },
    ],
  },
  {
    name: 'Mom',
    sp500TargetPct: 10,
    rateDirection: 'Down',
    sidePredictions: [{ label: 'Everything is 67', status: 'Pending' }],
  },
  {
    name: 'Jeanette',
    sp500TargetPct: null,
    rateDirection: null,
    sidePredictions: [{ label: 'Botox continues', status: 'True' }],
  },
  {
    name: 'Danny',
    sp500TargetPct: -10,
    rateDirection: null,
    sidePredictions: [{ label: 'Arsenal wins Premier League', status: 'False' }],
  },
  {
    name: 'Charlotte',
    sp500TargetPct: null,
    rateDirection: null,
    sidePredictions: [
      { label: 'More toys', status: 'True' },
      { label: 'Gets better at horse riding', status: 'True' },
    ],
  },
  {
    name: 'Weston',
    sp500TargetPct: null,
    rateDirection: null,
    sidePredictions: [{ label: 'Hits 3 dingers', status: 'Pending' }],
  },
];

export const marketSeed: MarketSeed = {
  startingSp500: 6898.82,
  startingReferenceLabel: 'Dec 31, 2025 close',
  currentSp500: 6506.48,
  currentValueNote: 'March 20, 2026 close',
  actualRateDirection: 'Flat',
  rateDirectionNote: 'Fed held rates steady in March 2026.',
  marketCommentary:
    'The family contest is tracking a softer-than-expected start to 2026, with rates steady and the S&P 500 below the year-end baseline.',
};

export const monthlySnapshots: MonthlySnapshot[] = [
  {
    id: '2026-01',
    label: 'January 2026',
    asOfLabel: 'Jan 31, 2026 close',
    sp500Close: 6724.14,
    actualRateDirection: 'Flat',
    note: 'Markets started the year cautiously as investors recalibrated growth expectations.',
  },
  {
    id: '2026-02',
    label: 'February 2026',
    asOfLabel: 'Feb 28, 2026 close',
    sp500Close: 6618.92,
    actualRateDirection: 'Flat',
    note: 'Breadth narrowed and defensive sectors outperformed into month-end.',
  },
  {
    id: '2026-03',
    label: 'March 2026',
    asOfLabel: 'Mar 20, 2026 close',
    sp500Close: 6506.48,
    actualRateDirection: 'Flat',
    note: 'Fed remained on hold and the contest scoreboard tightened as bearish calls improved.',
  },
];

export const finalYearReview: FinalYearReview = {
  finalSp500: 7034.16,
  finalReferenceLabel: 'Dec 31, 2026 close (seeded final scenario)',
  actualRateDirection: 'Down',
  summary:
    'This seeded year-end view shows how the app can lock in final rankings once the 2026 close and last Fed direction are known.',
};

export const nextUpgradeIdeas = [
  'Replace the mock S&P API route with a real data provider by swapping the market data service implementation.',
  'Store live edits and monthly snapshots in persistent storage so updates survive refreshes and can be audited.',
  'Add an admin workflow for confirming side-prediction outcomes and publishing the official year-end leaderboard.',
];
