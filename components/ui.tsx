import { clsx } from 'clsx';
import type { ReactNode } from 'react';

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={clsx(
        'rounded-3xl border border-slate-200/70 bg-white/80 p-5 shadow-panel backdrop-blur',
        className,
      )}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="space-y-2">
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</p> : null}
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-slate-950 sm:text-2xl">{title}</h2>
        {description ? <p className="max-w-3xl text-sm text-slate-600 sm:text-base">{description}</p> : null}
      </div>
    </div>
  );
}

export function Pill({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'good' | 'warn' | 'muted'; }) {
  const styles = {
    default: 'bg-slate-100 text-slate-700',
    good: 'bg-emerald-100 text-emerald-700',
    warn: 'bg-amber-100 text-amber-700',
    muted: 'bg-slate-900 text-white',
  };

  return (
    <span className={clsx('inline-flex items-center rounded-full px-3 py-1 text-xs font-medium', styles[tone])}>
      {children}
    </span>
  );
}
