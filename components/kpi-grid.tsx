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
        <Card key={item.title} className="space-y-3 px-4 py-4 sm:space-y-4 sm:px-5 sm:py-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.78rem] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)] sm:text-sm">
              {item.title}
            </p>
            <div className="rounded-full border border-white/10 bg-white/5 p-2">
              <item.icon className="h-4 w-4 text-[var(--accent-secondary)]" />
            </div>
          </div>
          <div className="space-y-2">
            <p className="font-[var(--font-display)] text-[1.8rem] font-semibold tracking-[-0.05em] text-[var(--text-primary)] sm:text-3xl">
              {item.value}
            </p>
            <p className="text-sm leading-6 text-[var(--text-secondary)]">{item.detail}</p>
          </div>
        </Card>
      ))}
    </section>
  );
}
