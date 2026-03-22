import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16 text-[var(--text-primary)]">
      <div className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-8 text-center shadow-panel backdrop-blur-xl">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[var(--accent-secondary)]">
          Page not found
        </p>
        <h1 className="mt-4 font-[var(--font-display)] text-4xl font-semibold tracking-[-0.05em]">
          This page is off the board
        </h1>
        <p className="mt-4 text-base leading-8 text-[var(--text-secondary)]">
          The static GitHub Pages build only includes published dashboard routes. Head back to the main contest page to keep tracking the family market calls.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-[1.2rem] border border-[var(--accent-primary)]/35 bg-[var(--accent-primary)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#ff7c45]"
          >
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
