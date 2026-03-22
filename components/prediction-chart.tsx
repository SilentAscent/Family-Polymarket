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
    <Card className="min-w-0 space-y-5 overflow-hidden">
      <SectionHeading
        eyebrow="Market view"
        title="Targets vs the live 2026 tape"
        description="Compare every family S&P target against the current year-to-date return since the Dec. 31, 2025 baseline."
      />
      <div className="w-full overflow-x-auto">
        <div className="h-[280px] min-w-[480px] w-full sm:h-[320px] sm:min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barGap={10} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="#8e8579" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(value) => `${value}%`} tickLine={false} axisLine={false} stroke="#8e8579" tick={{ fontSize: 12 }} width={40} />
              <Tooltip formatter={(value: number) => `${value}%`} />
              <Legend />
              <ReferenceLine y={0} stroke="rgba(255,255,255,0.25)" />
              <Bar dataKey="target" name="Prediction" radius={[12, 12, 0, 0]} fill="#ff6b2c" />
              <Bar dataKey="actual" name="Actual YTD" radius={[12, 12, 0, 0]} fill="#86d7ff" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}
