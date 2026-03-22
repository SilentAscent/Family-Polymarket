import { ArrowRight, CalendarRange } from 'lucide-react';
import { marketSeed } from '@/data/predictions';
import { formatIndexValue } from '@/lib/formatters';
import type { LiveMarketState } from '@/lib/types';
import { Card, Pill } from '@/components/ui';

export function HeroBanner({ dashboardState }: { dashboardState: LiveMarketState }) {
  return (
    <Card className="relative overflow-hidden bg-slate-950 px-5 py-6 text-white shadow-glow sm:px-7 sm:py-7 lg:px-8 lg:py-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.28),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.22),transparent_30%)]" />
      <div className="relative grid gap-6 lg:grid-cols-[1.35fr_0.85fr] lg:gap-8">
        <div className="space-y-5">
          <Pill tone="muted">Family prediction tracker · 2026 season</Pill>
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Top Economist 2026
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base lg:text-lg">
              A polished family dashboard for tracking S&amp;P 500 predictions, Fed rate calls, and the most entertaining side bets of 2026.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-300">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <CalendarRange className="h-4 w-4" />
              Baseline anchored to {marketSeed.startingReferenceLabel}
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <ArrowRight className="h-4 w-4" />
              Local edits today, API-ready structure next
            </div>
          </div>
        </div>

        <div className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">Latest market note</p>
            <p className="text-base font-medium leading-7 text-white sm:text-lg">{dashboardState.marketCommentary}</p>
          </div>

          <div className="grid gap-3 rounded-2xl border border-white/10 bg-slate-950/20 p-4 text-sm text-slate-200">
            <MetricRow label="Current S&P seed" value={formatIndexValue(dashboardState.currentSp500)} />
            <MetricRow label="Seed note" value={dashboardState.currentValueNote} />
            <MetricRow label="Actual rate direction" value={dashboardState.actualRateDirection} />
            <MetricRow label="Rate note" value={dashboardState.rateDirectionNote} />
          </div>
        </div>
      </div>
    </Card>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[0.9fr_1.1fr] sm:items-start sm:gap-3">
      <span className="text-slate-400">{label}</span>
      <span className="font-medium text-white sm:text-right">{value}</span>
    </div>
  );
}
