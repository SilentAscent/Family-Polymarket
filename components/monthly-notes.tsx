import type { FinalYearReview, MonthlySnapshot } from '@/data/predictions';
import { Card, Pill, SectionHeading } from '@/components/ui';

export function MonthlyNotes({
  snapshots,
  nextUpgradeIdeas,
  finalYearReview,
}: {
  snapshots: MonthlySnapshot[];
  nextUpgradeIdeas: string[];
  finalYearReview: FinalYearReview;
}) {
  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <SectionHeading
          eyebrow="Historical record"
          title="Monthly snapshots"
          description="These entries are historical checkpoints. They are intentionally separate from the live editable controls so the timeline stays stable."
        />
        <div className="space-y-4">
          {snapshots.map((snapshot) => (
            <div key={snapshot.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900">{snapshot.label}</h3>
                  <p className="text-sm text-slate-500">{snapshot.asOfLabel}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Pill>{snapshot.sp500Close.toFixed(2)}</Pill>
                  <Pill tone="default">Rate: {snapshot.actualRateDirection}</Pill>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{snapshot.note}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-5">
        <SectionHeading
          eyebrow="Year-end ready"
          title="Final scoring input"
          description="A seeded year-end scenario is included now so the app already has a place to publish official final results later."
        />
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">{finalYearReview.finalReferenceLabel}</p>
          <p className="mt-2">{finalYearReview.summary}</p>
        </div>
      </Card>

      <Card className="space-y-5">
        <SectionHeading
          eyebrow="Next upgrade"
          title="Live-ready architecture notes"
          description="The dashboard now includes a service layer and mock route so a real market provider can be introduced later with minimal UI changes."
        />
        <ul className="space-y-3 text-sm text-slate-600">
          {nextUpgradeIdeas.map((idea) => (
            <li key={idea} className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4">
              {idea}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
