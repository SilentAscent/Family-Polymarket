# Top Economist 2026

Top Economist 2026 is a polished family dashboard for your 2026 prediction contest. It now supports both **live tracking** and a **year-end final scoring view**, while staying mock-based so a real market API can be plugged in later without rewriting the UI.

## What is new in this version

- A simple market-data service layer in `lib/market-data.ts`
- A mock API route at `/api/market/sp500`
- A richer monthly snapshot model for historical records
- Side-prediction outcomes marked as `Pending`, `True`, or `False`
- A seeded year-end final scoring section
- Clear separation between:
  - live editable dashboard state
  - historical monthly snapshots
  - seeded final-year review data

## Owner Quick Start

If you are not technical, this is the shortest version:

1. Ask someone to run `npm install` one time.
2. Start the app with `npm run dev`.
3. Open `http://localhost:3000`.
4. Update the live fields in the dashboard whenever you want a fresh leaderboard.
5. Use **Refresh from mock feed** to load the seeded S&P number from the built-in mock API route.

## Where to edit things

### Live dashboard defaults
Edit `marketSeed` in `data/predictions.ts` if you want to change:
- the starting S&P baseline
- the seeded current S&P value
- the current note/date label
- the current actual rate direction
- the live commentary

### Family predictions
Edit `familyPredictions` in `data/predictions.ts` if you want to change:
- names
- S&P targets
- rate-direction calls
- side predictions
- whether each side prediction is `Pending`, `True`, or `False`

### Historical snapshots
Edit `monthlySnapshots` in `data/predictions.ts` if you want to add new monthly checkpoints.

### Year-end final view
Edit `finalYearReview` in `data/predictions.ts` when you are ready to publish final official results.

## How scoring works

### Live leaderboard
The live leaderboard is intentionally simple:
1. Every person with an S&P target gets a gap score based on how far their target is from the current actual YTD return.
2. Smaller gap = better rank.
3. A correct rate-direction call gets a tiny bonus.
4. An incorrect rate-direction call gets a tiny penalty.
5. People without a market target still appear, but rank below people who submitted one.

### Final year-end leaderboard
The final leaderboard uses the same market logic, but can also include resolved side predictions:
- `True` side predictions slightly help the final score.
- `False` side predictions slightly hurt the final score.
- `Pending` predictions do not affect scoring yet.

## Architecture overview

- `app/` – Next.js pages and API routes
- `app/api/market/sp500/route.ts` – mock S&P 500 endpoint
- `components/` – reusable dashboard building blocks
- `data/` – contest seed data, monthly snapshots, and final review data
- `lib/market-data.ts` – service layer for fetching market data
- `lib/scoring.ts` – leaderboard and final scoring logic
- `lib/types.ts` – shared UI/service types

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the app in your browser:

   ```text
   http://localhost:3000
   ```

## Future Enhancements

- Replace the mock feed with a real market API provider
- Persistent data storage for live updates and audit history
- Admin tools for publishing official monthly and year-end results
- Event-resolution workflow for side predictions
- Year-over-year competition archive
