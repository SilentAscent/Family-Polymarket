'use client';

import { CheckCircle2, CircleOff, Filter, ShieldAlert } from 'lucide-react';
import type { LeaderboardEntry } from '@/lib/types';
import { formatPercent, formatScore } from '@/lib/formatters';
import { Card, Pill, SectionHeading } from '@/components/ui';

function getStatusTone(status: LeaderboardEntry['status']): 'default' | 'good' | 'warn' | 'muted' {
  if (status === 'On Track') return 'good';
  if (status === 'No Target') return 'default';
  if (status === 'Running Hot') return 'muted';
  return 'warn';
}

function getSidePredictionTone(status: 'Pending' | 'True' | 'False'): 'default' | 'good' | 'warn' {
  if (status === 'True') return 'good';
  if (status === 'False') return 'warn';
  return 'default';
}

export function LeaderboardTable({
  entries,
  sortKey,
  setSortKey,
  showOnlyWithTargets,
  setShowOnlyWithTargets,
}: {
  entries: LeaderboardEntry[];
  sortKey: 'rank' | 'name' | 'gap';
  setSortKey: (value: 'rank' | 'name' | 'gap') => void;
  showOnlyWithTargets: boolean;
  setShowOnlyWithTargets: (value: boolean) => void;
}) {
  return (
    <Card className="space-y-5 overflow-hidden px-4 py-5 sm:px-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <SectionHeading
          eyebrow="Live leaderboard"
          title="Current contest standings"
          description="This table uses the live editable market state. Historical snapshots and the seeded final results are shown separately."
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <label className="inline-flex min-h-12 items-center justify-between gap-3 rounded-[1.3rem] border border-white/10 bg-black/20 px-4 py-3 text-sm text-[var(--text-secondary)] sm:justify-start">
            <span className="inline-flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Only show market targets
            </span>
            <input
              type="checkbox"
              checked={showOnlyWithTargets}
              onChange={(event) => setShowOnlyWithTargets(event.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-transparent text-[var(--accent-primary)]"
            />
          </label>
          <select
            value={sortKey}
            onChange={(event) => setSortKey(event.target.value as 'rank' | 'name' | 'gap')}
            className="min-h-12 rounded-[1.3rem] border border-white/10 bg-black/20 px-4 py-3 text-sm text-[var(--text-secondary)]"
          >
            <option value="rank">Sort by rank</option>
            <option value="name">Sort by name</option>
            <option value="gap">Sort by market gap</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 lg:hidden">
        {entries.map((entry) => (
          <article key={entry.name} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 shadow-sm sm:rounded-[1.8rem]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    Rank #{entry.rank}
                  </span>
                  {entry.mostBullish ? <Pill tone="good">Most Bullish</Pill> : null}
                  {entry.mostBearish ? <Pill tone="warn">Most Bearish</Pill> : null}
                </div>
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                  {entry.name}
                </h3>
              </div>
              <div className="self-start">
                <Pill tone={getStatusTone(entry.status)}>{entry.status}</Pill>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <Metric label="S&P target" value={formatPercent(entry.sp500TargetPct)} />
              <Metric label="Actual YTD" value={formatPercent(entry.actualYtdPct, 2)} />
              <Metric label="Gap vs actual" value={formatPercent(entry.gapVsActual, 2)} />
              <Metric label="Contest score" value={entry.sp500TargetPct === null ? '--' : formatScore(entry.score)} />
              <Metric label="Rate call" value={entry.rateDirection ?? '--'} />
              <Metric label="Side predictions" value={`${entry.sidePredictionSummary.True}/${entry.sidePredictions.length} true`} />
            </dl>

            <div className="mt-4 flex flex-wrap gap-2">
              {entry.sidePredictions.map((prediction) => (
                <Pill key={prediction.label} tone={getSidePredictionTone(prediction.status)}>
                  {prediction.label}
                </Pill>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <table className="min-w-full border-separate border-spacing-y-3 text-left text-sm">
          <thead>
            <tr className="text-[var(--text-muted)]">
              <th className="px-3 py-2 font-medium">Rank</th>
              <th className="px-3 py-2 font-medium">Name</th>
              <th className="px-3 py-2 font-medium">S&amp;P target</th>
              <th className="px-3 py-2 font-medium">Actual YTD</th>
              <th className="px-3 py-2 font-medium">Gap</th>
              <th className="px-3 py-2 font-medium">Score</th>
              <th className="px-3 py-2 font-medium">Rate call</th>
              <th className="px-3 py-2 font-medium">Side outcomes</th>
              <th className="px-3 py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.name} className="bg-white/5 text-[var(--text-secondary)] shadow-sm">
                <td className="rounded-l-3xl px-3 py-4 font-semibold">#{entry.rank}</td>
                <td className="px-3 py-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-[var(--font-display)] font-semibold text-[var(--text-primary)]">{entry.name}</span>
                      {entry.mostBullish ? <Pill tone="good">Most Bullish</Pill> : null}
                      {entry.mostBearish ? <Pill tone="warn">Most Bearish</Pill> : null}
                    </div>
                  </div>
                </td>
                <td className="px-3 py-4">{formatPercent(entry.sp500TargetPct)}</td>
                <td className="px-3 py-4">{formatPercent(entry.actualYtdPct, 2)}</td>
                <td className="px-3 py-4">{formatPercent(entry.gapVsActual, 2)}</td>
                <td className="px-3 py-4">{entry.sp500TargetPct === null ? '--' : formatScore(entry.score)}</td>
                <td className="px-3 py-4">
                  <div className="space-y-1">
                    <div>{entry.rateDirection ?? '--'}</div>
                    <div className="text-xs text-[var(--text-muted)]">{renderRateResult(entry.rateCallCorrect)}</div>
                  </div>
                </td>
                <td className="px-3 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Pill tone="good">True {entry.sidePredictionSummary.True}</Pill>
                    <Pill tone="warn">False {entry.sidePredictionSummary.False}</Pill>
                    <Pill>Pending {entry.sidePredictionSummary.Pending}</Pill>
                  </div>
                </td>
                <td className="rounded-r-3xl px-3 py-4">
                  <Pill tone={getStatusTone(entry.status)}>{entry.status}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.2rem] bg-black/20 px-3 py-3 ring-1 ring-white/8">
      <dt className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">{label}</dt>
      <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{value}</dd>
    </div>
  );
}

function renderRateResult(rateCallCorrect: boolean | null) {
  if (rateCallCorrect === true) {
    return (
      <span className="inline-flex items-center gap-1 text-emerald-300">
        <CheckCircle2 className="h-4 w-4" /> Correct
      </span>
    );
  }

  if (rateCallCorrect === false) {
    return (
      <span className="inline-flex items-center gap-1 text-rose-300">
        <ShieldAlert className="h-4 w-4" /> Missed
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
      <CircleOff className="h-4 w-4" /> No call
    </span>
  );
}
