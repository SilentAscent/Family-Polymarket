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
    <Card className="space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <SectionHeading
          eyebrow="Live controls"
          title="Current editable state"
          description="This panel controls the live scoreboard only. Historical monthly snapshots and final-year scoring stay separate below."
        />
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={handleRefreshFromMockFeed}
            disabled={refreshState === 'loading'}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <RefreshCw className={`h-4 w-4 ${refreshState === 'loading' ? 'animate-spin' : ''}`} />
            Refresh from mock feed
          </button>
          {refreshState === 'error' ? (
            <Pill tone="warn">Mock feed unavailable</Pill>
          ) : refreshState === 'success' ? (
            <Pill tone="good">Mock feed synced</Pill>
          ) : (
            <Pill>Live state only</Pill>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700">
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
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-accent focus:bg-white"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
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
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-accent focus:bg-white"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          Actual rate direction
          <select
            value={liveState.actualRateDirection}
            onChange={(event) =>
              setLiveState((current) => ({
                ...current,
                actualRateDirection: event.target.value as RateDirection,
              }))
            }
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-accent focus:bg-white"
          >
            {rateOptions.map((rateOption) => (
              <option key={rateOption} value={rateOption}>
                {rateOption}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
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
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-accent focus:bg-white"
          />
        </label>
      </div>
      <label className="block space-y-2 text-sm font-medium text-slate-700">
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
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-accent focus:bg-white"
        />
      </label>
    </Card>
  );
}
