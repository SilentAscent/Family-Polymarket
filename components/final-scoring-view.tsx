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
        <div className="space-y-4 rounded-[1.55rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,107,44,0.14),rgba(13,15,19,0.96))] p-4 text-white sm:rounded-[1.9rem] sm:p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-secondary)]">
              Seeded final market close
            </p>
            <p className="mt-2 font-[var(--font-display)] text-3xl font-semibold">
              {formatIndexValue(finalReview.finalSp500)}
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{finalReview.finalReferenceLabel}</p>
          </div>
          <div className="grid gap-2 text-sm text-[var(--text-secondary)]">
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
          <p className="text-sm leading-6 text-[var(--text-secondary)]">{finalReview.summary}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {entries.slice(0, 3).map((entry) => (
            <div key={entry.name} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 sm:rounded-[1.8rem]">
              <Pill tone={entry.rank === 1 ? 'good' : 'default'}>Final rank #{entry.rank}</Pill>
              <h3 className="mt-3 font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                {entry.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">Score {formatScore(entry.score)}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--text-muted)]">Target</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{formatPercent(entry.sp500TargetPct)}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--text-muted)]">Gap</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{formatPercent(entry.gapVsActual, 2)}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--text-muted)]">Resolved side wins</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{entry.sidePredictionSummary.True}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
