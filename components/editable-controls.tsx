'use client';

import { RefreshCw } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import { useState } from 'react';
import type { RateDirection } from '@/data/predictions';
import { getLatestSp500Quote } from '@/lib/market-data';
import type { LiveMarketState } from '@/lib/types';
import { Card, Pill, SectionHeading } from '@/components/ui';

export function EditableControls({
  liveState,
  setLiveState,
  rateOptions,
}: {
  liveState: LiveMarketState;
  setLiveState: Dispatch<SetStateAction<LiveMarketState>>;
  rateOptions: RateDirection[];
}) {
  const [refreshState, setRefreshState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleRefreshFromMockFeed() {
    try {
      setRefreshState('loading');
      const quote = await getLatestSp500Quote();
      setLiveState((current) => ({
        ...current,
        currentSp500: quote.price,
        currentValueNote: quote.asOf,
        marketCommentary: current.marketCommentary,
      }));
      setRefreshState('success');
    } catch (error) {
      console.error(error);
      setRefreshState('error');
    }
  }

  return (
    <Card className="min-w-0 space-y-5 overflow-hidden">
      <div className="min-w-0 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <SectionHeading
          eyebrow="Live controls"
          title="Current editable state"
          description="This panel drives the live scoreboard only. Historical checkpoints and final scoring stay separated below, and the reload button uses local seeded data only."
        />
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={handleRefreshFromMockFeed}
            disabled={refreshState === 'loading'}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[1.3rem] border border-[var(--accent-primary)]/35 bg-[var(--accent-primary)] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#ff7c45] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            <RefreshCw className={`h-4 w-4 ${refreshState === 'loading' ? 'animate-spin' : ''}`} />
            Reload seeded data
          </button>
          {refreshState === 'error' ? (
            <Pill tone="warn">Seeded data unavailable</Pill>
          ) : refreshState === 'success' ? (
            <Pill tone="good">Seeded data loaded</Pill>
          ) : (
            <Pill>Static site ready</Pill>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-[var(--text-secondary)]">
          Current S&amp;P 500
          <input
            type="number"
            value={liveState.currentSp500}
            onChange={(event) =>
              setLiveState((current) => ({
                ...current,
                currentSp500: Number(event.target.value),
              }))
            }
            className="min-h-12 w-full rounded-[1.3rem] border border-white/10 bg-black/20 px-4 py-3 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-primary)] focus:bg-black/30"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-[var(--text-secondary)]">
          Current value note
          <input
            type="text"
            value={liveState.currentValueNote}
            onChange={(event) =>
              setLiveState((current) => ({
                ...current,
                currentValueNote: event.target.value,
              }))
            }
            className="min-h-12 w-full rounded-[1.3rem] border border-white/10 bg-black/20 px-4 py-3 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-primary)] focus:bg-black/30"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-[var(--text-secondary)]">
          Actual rate direction
          <select
            value={liveState.actualRateDirection}
            onChange={(event) =>
              setLiveState((current) => ({
                ...current,
                actualRateDirection: event.target.value as RateDirection,
              }))
            }
            className="min-h-12 w-full rounded-[1.3rem] border border-white/10 bg-black/20 px-4 py-3 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-primary)] focus:bg-black/30"
          >
            {rateOptions.map((rateOption) => (
              <option key={rateOption} value={rateOption}>
                {rateOption}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium text-[var(--text-secondary)]">
          Rate note
          <input
            type="text"
            value={liveState.rateDirectionNote}
            onChange={(event) =>
              setLiveState((current) => ({
                ...current,
                rateDirectionNote: event.target.value,
              }))
            }
            className="min-h-12 w-full rounded-[1.3rem] border border-white/10 bg-black/20 px-4 py-3 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-primary)] focus:bg-black/30"
          />
        </label>
      </div>
      <label className="block space-y-2 text-sm font-medium text-[var(--text-secondary)]">
        Market commentary
        <textarea
          value={liveState.marketCommentary}
          onChange={(event) =>
            setLiveState((current) => ({
              ...current,
              marketCommentary: event.target.value,
            }))
          }
          rows={4}
          className="w-full rounded-[1.3rem] border border-white/10 bg-black/20 px-4 py-3 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-primary)] focus:bg-black/30"
        />
      </label>
    </Card>
  );
}
