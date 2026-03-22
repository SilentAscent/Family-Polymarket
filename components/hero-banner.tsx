import { ArrowRight, CalendarRange } from 'lucide-react';
import { marketSeed } from '@/data/predictions';
import { formatIndexValue } from '@/lib/formatters';
import type { LiveMarketState } from '@/lib/types';
import { Card, Pill } from '@/components/ui';

export function HeroBanner({ dashboardState }: { dashboardState: LiveMarketState }) {
  return (
    <Card className="relative overflow-hidden px-4 py-5 shadow-glow sm:px-7 sm:py-8 lg:px-8 lg:py-10">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,107,44,0.18),transparent_38%,rgba(134,215,255,0.08)_100%)]" />
      <div className="absolute inset-y-0 right-0 hidden w-[38%] bg-[radial-gradient(circle_at_center,rgba(255,179,107,0.18),transparent_55%)] lg:block" />

      <div className="relative grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-8">
        <div className="space-y-6">
          <Pill tone="muted">Live family market desk / 2026 season</Pill>

          <div className="space-y-4">
            <h1 className="max-w-4xl font-[var(--font-display)] text-[2.35rem] font-semibold leading-[0.95] tracking-[-0.06em] text-[var(--text-primary)] sm:text-5xl lg:text-7xl">
              Top Economist 2026
            </h1>
            <p className="max-w-2xl text-[0.98rem] leading-7 text-[var(--text-secondary)] lg:text-lg">
              A family prediction dashboard with the mood of a modern radio landing page: heavy display type, moody glow, and live market storytelling front and center.
            </p>
          </div>

          <div className="grid gap-3 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
            <div className="inline-flex items-start gap-2 rounded-[1.2rem] border border-white/10 bg-black/20 px-4 py-3 sm:items-center sm:rounded-[1.35rem]">
              <CalendarRange className="h-4 w-4" />
              Baseline anchored to {marketSeed.startingReferenceLabel}
            </div>
            <div className="inline-flex items-start gap-2 rounded-[1.2rem] border border-white/10 bg-black/20 px-4 py-3 sm:items-center sm:rounded-[1.35rem]">
              <ArrowRight className="h-4 w-4" />
              Radiocast-inspired presentation, same scoring engine
            </div>
          </div>
        </div>

        <div className="grid gap-4 rounded-[1.6rem] border border-white/10 bg-black/20 p-4 backdrop-blur-xl sm:rounded-[2rem] sm:p-5">
          <div className="space-y-3 rounded-[1.35rem] border border-white/10 bg-white/5 p-4 sm:rounded-[1.6rem]">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--accent-secondary)]">
              Latest market note
            </p>
            <p className="text-base font-medium leading-7 text-[var(--text-primary)] sm:text-lg">
              {dashboardState.marketCommentary}
            </p>
          </div>

          <div className="grid gap-3 rounded-[1.35rem] border border-white/10 bg-[#0c0e12]/80 p-4 text-sm text-[var(--text-secondary)] sm:rounded-[1.6rem]">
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
    <div className="grid gap-1 border-b border-white/6 pb-3 last:border-b-0 last:pb-0 sm:grid-cols-[0.9fr_1.1fr] sm:items-start sm:gap-3">
      <span className="text-[var(--text-muted)]">{label}</span>
      <span className="font-medium text-[var(--text-primary)] sm:text-right">{value}</span>
    </div>
  );
}
