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
        'rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5 shadow-panel backdrop-blur-xl',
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
    <div className="space-y-3">
      {eyebrow ? (
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-[var(--accent-secondary)]">
          {eyebrow}
        </p>
      ) : null}
      <div className="space-y-1">
        <h2 className="font-[var(--font-display)] text-2xl font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-3xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">{description}</p>
        ) : null}
      </div>
    </div>
  );
}

export function Pill({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'good' | 'warn' | 'muted'; }) {
  const styles = {
    default: 'border border-white/10 bg-white/5 text-[var(--text-secondary)]',
    good: 'border border-emerald-400/25 bg-emerald-500/12 text-emerald-200',
    warn: 'border border-amber-400/25 bg-amber-500/12 text-amber-100',
    muted: 'border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/14 text-white',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.18em]',
        styles[tone],
      )}
    >
      {children}
    </span>
  );
}
