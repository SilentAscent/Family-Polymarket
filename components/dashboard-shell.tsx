'use client';

import { useMemo, useState } from 'react';
import { BarChart3, BadgeDollarSign, CircleGauge, Sparkles, TrendingDown, TrendingUp } from 'lucide-react';
import {
  familyPredictions,
  finalYearReview,
  marketSeed,
  monthlySnapshots,
  nextUpgradeIdeas,
  type RateDirection,
} from '@/data/predictions';
import { calculatePercentChange, average, getBullBearSpread } from '@/lib/calculations';
import { formatIndexValue, formatPercent, formatScore } from '@/lib/formatters';
import { buildLeaderboard } from '@/lib/scoring';
import type { LiveMarketState } from '@/lib/types';
import { EditableControls } from '@/components/editable-controls';
import { FinalScoringView } from '@/components/final-scoring-view';
import { HeroBanner } from '@/components/hero-banner';
import { KpiGrid } from '@/components/kpi-grid';
import { LeaderboardTable } from '@/components/leaderboard-table';
import { MonthlyNotes } from '@/components/monthly-notes';
import { PredictionChart } from '@/components/prediction-chart';

const rateOptions: RateDirection[] = ['Down', 'Flat', 'Up'];

type SortKey = 'rank' | 'name' | 'gap';

export function DashboardShell() {
  const [liveState, setLiveState] = useState<LiveMarketState>({
    currentSp500: marketSeed.currentSp500,
    currentValueNote: marketSeed.currentValueNote,
    actualRateDirection: marketSeed.actualRateDirection,
    rateDirectionNote: marketSeed.rateDirectionNote,
    marketCommentary: marketSeed.marketCommentary,
  });
  const [sortKey, setSortKey] = useState<SortKey>('rank');
  const [showOnlyWithTargets, setShowOnlyWithTargets] = useState(false);

  const actualYtdPct = useMemo(
    () => calculatePercentChange(liveState.currentSp500, marketSeed.startingSp500),
    [liveState.currentSp500],
  );

  const liveLeaderboard = useMemo(
    () => buildLeaderboard(familyPredictions, actualYtdPct, liveState.actualRateDirection),
    [actualYtdPct, liveState.actualRateDirection],
  );

  const finalYtdPct = useMemo(
    () => calculatePercentChange(finalYearReview.finalSp500, marketSeed.startingSp500),
    [],
  );

  const finalLeaderboard = useMemo(
    () =>
      buildLeaderboard(familyPredictions, finalYtdPct, finalYearReview.actualRateDirection, {
        includeResolvedEvents: true,
      }),
    [finalYtdPct],
  );

  const filteredLeaderboard = useMemo(() => {
    const baseEntries = showOnlyWithTargets
      ? liveLeaderboard.filter((entry) => entry.sp500TargetPct !== null)
      : liveLeaderboard;

    return [...baseEntries].sort((left, right) => {
      if (sortKey === 'name') return left.name.localeCompare(right.name);
      if (sortKey === 'gap') {
        return (left.gapVsActual ?? Number.POSITIVE_INFINITY) - (right.gapVsActual ?? Number.POSITIVE_INFINITY);
      }
      return left.rank - right.rank;
    });
  }, [liveLeaderboard, showOnlyWithTargets, sortKey]);

  const submittedTargets = familyPredictions
    .map((prediction) => prediction.sp500TargetPct)
    .filter((value): value is number => value !== null);

  const averagePrediction = average(submittedTargets);
  const bullBearSpread = getBullBearSpread(submittedTargets);
  const currentLeader = liveLeaderboard[0];

  const kpis = [
    {
      title: 'Current S&P 500',
      value: formatIndexValue(liveState.currentSp500),
      detail: liveState.currentValueNote,
      icon: CircleGauge,
    },
    {
      title: 'YTD Return vs Baseline',
      value: formatPercent(actualYtdPct, 2),
      detail: `Baseline: ${formatIndexValue(marketSeed.startingSp500)} (${marketSeed.startingReferenceLabel})`,
      icon: actualYtdPct >= 0 ? TrendingUp : TrendingDown,
    },
    {
      title: 'Current Leader',
      value: currentLeader?.name ?? 'TBD',
      detail: currentLeader ? `Score ${formatScore(currentLeader.score)} • ${currentLeader.status}` : 'No leaderboard yet',
      icon: BadgeDollarSign,
    },
    {
      title: 'Bull vs Bear Spread',
      value: bullBearSpread !== null ? formatPercent(bullBearSpread, 1) : '—',
      detail: 'Distance between the highest and lowest market calls',
      icon: BarChart3,
    },
    {
      title: 'Average Family Call',
      value: averagePrediction !== null ? formatPercent(averagePrediction, 1) : '—',
      detail: `${submittedTargets.length} family members submitted a market target`,
      icon: Sparkles,
    },
  ];

  return (
    <main className="min-h-screen bg-hero text-slate-900">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
        <HeroBanner dashboardState={liveState} />
        <KpiGrid items={kpis} />

        <section className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr] xl:gap-6">
          <EditableControls liveState={liveState} setLiveState={setLiveState} rateOptions={rateOptions} />
          <PredictionChart leaderboard={liveLeaderboard} actualYtdPct={actualYtdPct} />
        </section>

        <section className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr] xl:gap-6">
          <LeaderboardTable
            entries={filteredLeaderboard}
            showOnlyWithTargets={showOnlyWithTargets}
            setShowOnlyWithTargets={setShowOnlyWithTargets}
            sortKey={sortKey}
            setSortKey={setSortKey}
          />
          <MonthlyNotes
            snapshots={monthlySnapshots}
            nextUpgradeIdeas={nextUpgradeIdeas}
            finalYearReview={finalYearReview}
          />
        </section>

        <FinalScoringView entries={finalLeaderboard} finalReview={finalYearReview} finalYtdPct={finalYtdPct} />
      </div>
    </main>
  );
}
