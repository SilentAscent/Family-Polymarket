'use client';

import { ResponsiveContainer, BarChart, Bar, CartesianGrid, Legend, Tooltip, XAxis, YAxis, ReferenceLine } from 'recharts';
import type { LeaderboardEntry } from '@/lib/types';
import { Card, SectionHeading } from '@/components/ui';

export function PredictionChart({ leaderboard, actualYtdPct }: { leaderboard: LeaderboardEntry[]; actualYtdPct: number }) {
  const chartData = leaderboard
    .filter((entry) => entry.sp500TargetPct !== null)
    .map((entry) => ({
      name: entry.name,
      target: entry.sp500TargetPct,
      actual: Number(actualYtdPct.toFixed(2)),
    }));

  return (
    <Card className="space-y-5">
      <SectionHeading
        eyebrow="Market view"
        title="Targets vs the live 2026 tape"
        description="Compare every family S&P target against the current year-to-date return since the Dec. 31, 2025 baseline."
      />
      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barGap={10}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis tickFormatter={(value) => `${value}%`} tickLine={false} axisLine={false} />
            <Tooltip formatter={(value: number) => `${value}%`} />
            <Legend />
            <ReferenceLine y={0} stroke="#94a3b8" />
            <Bar dataKey="target" name="Prediction" radius={[10, 10, 0, 0]} fill="#2563eb" />
            <Bar dataKey="actual" name="Actual YTD" radius={[10, 10, 0, 0]} fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
