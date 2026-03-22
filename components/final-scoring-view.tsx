import type { FinalYearReview } from '@/data/predictions';
import type { LeaderboardEntry } from '@/lib/types';
import { formatIndexValue, formatPercent, formatScore } from '@/lib/formatters';
import { Card, Pill, SectionHeading } from '@/components/ui';

export function FinalScoringView({
  entries,
  finalReview,
  finalYtdPct,
}: {
  entries: LeaderboardEntry[];
  finalReview: FinalYearReview;
  finalYtdPct: number;
}) {
  const winner = entries[0];

  return (
    <Card className="space-y-5">
      <SectionHeading
        eyebrow="Year-end final scoring"
        title="Official final leaderboard view"
        description="This seeded section shows where the final standings can live once the last close of 2026 is known and side predictions are resolved."
      />

      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4 rounded-3xl bg-slate-950 p-5 text-white">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Seeded final market close</p>
            <p className="mt-2 text-3xl font-semibold">{formatIndexValue(finalReview.finalSp500)}</p>
            <p className="mt-2 text-sm text-slate-300">{finalReview.finalReferenceLabel}</p>
          </div>
          <div className="grid gap-2 text-sm text-slate-300">
            <div className="flex items-center justify-between gap-3">
              <span>Final YTD</span>
              <span>{formatPercent(finalYtdPct, 2)}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span>Final rate direction</span>
              <span>{finalReview.actualRateDirection}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span>Seeded winner</span>
              <span>{winner?.name ?? 'TBD'}</span>
            </div>
          </div>
          <p className="text-sm leading-6 text-slate-300">{finalReview.summary}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {entries.slice(0, 3).map((entry) => (
            <div key={entry.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <Pill tone={entry.rank === 1 ? 'good' : 'default'}>Final rank #{entry.rank}</Pill>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">{entry.name}</h3>
              <p className="mt-1 text-sm text-slate-500">Score {formatScore(entry.score)}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Target</dt>
                  <dd className="font-medium text-slate-950">{formatPercent(entry.sp500TargetPct)}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Gap</dt>
                  <dd className="font-medium text-slate-950">{formatPercent(entry.gapVsActual, 2)}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Resolved side wins</dt>
                  <dd className="font-medium text-slate-950">{entry.sidePredictionSummary.True}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
