import type { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui';

interface KpiItem {
  title: string;
  value: string;
  detail: string;
  icon: LucideIcon;
}

export function KpiGrid({ items }: { items: KpiItem[] }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {items.map((item) => (
        <Card key={item.title} className="space-y-4 px-5 py-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-slate-500">{item.title}</p>
            <item.icon className="h-5 w-5 text-slate-400" />
          </div>
          <div className="space-y-2">
            <p className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{item.value}</p>
            <p className="text-sm leading-6 text-slate-500">{item.detail}</p>
          </div>
        </Card>
      ))}
    </section>
  );
}
