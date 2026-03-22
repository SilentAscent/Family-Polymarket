# Top Economist 2026

Top Economist 2026 is a static Next.js dashboard for a family prediction contest. It keeps the current broadcast-style UI and leaderboard experience, but now builds as a pure static export for free deployment on GitHub Pages.

## Static-site setup

- Uses `output: "export"` in `next.config.ts`
- Uses seeded local data from `data/predictions.ts`
- Does not require a server, SSR, API routes, or Vercel
- Builds to the `out/` folder for GitHub Pages
- Supports deployment under a GitHub Pages repo subpath such as `/Family-Polymarket/`

## What is in the app

- Live dashboard controls powered by local seeded contest data
- Family S&P 500 predictions and rate-direction calls
- Historical monthly snapshots
- Seeded final-year scoring view
- GitHub Actions workflow for automatic GitHub Pages deployment

## Data editing

Edit [data/predictions.ts](./data/predictions.ts) to update the published site content.

### `marketSeed`

Use this for:

- starting S&P baseline
- current seeded S&P value
- current date label
- current Fed/rate direction
- current market commentary

### `familyPredictions`

Use this for:

- names
- S&P targets
- rate-direction calls
- side predictions
- side prediction statuses

### `monthlySnapshots`

Use this for:

- adding or revising historical checkpoints

### `finalYearReview`

Use this for:

- publishing the seeded or final year-end results view

## Local development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server:

   ```bash
   npm run dev
   ```

3. Open:

   ```text
   http://localhost:3000
   ```

## Local production build

Build the static site locally:

```bash
npm run build
```

The generated static files will be in `out/`.

## GitHub Pages deployment

These steps publish the site from a public GitHub repository and produce a shareable GitHub Pages URL.

1. Push this project to a public GitHub repository.
2. Commit the included workflow at `.github/workflows/deploy.yml`.
3. In GitHub, open `Settings` -> `Pages`.
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.
5. Make sure your default branch is `main`, or update the workflow if you use a different branch.
6. Push to `main`.
7. Wait for the `Deploy to GitHub Pages` workflow to finish.
8. Open the published URL shown in the workflow summary or Pages settings.

Your final URL will look like:

```text
https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/
```

Example:

```text
https://joey-ogara.github.io/Family-Polymarket/
```

## How GitHub Pages subpath support works

The app reads the repository name during the GitHub Actions build and automatically sets:

- `basePath`
- `assetPrefix`
- `trailingSlash`

That makes routes and static assets work correctly when the site is hosted under a repo subpath instead of the domain root.

For local development, no subpath is applied, so the app still runs at:

```text
http://localhost:3000
```

## Project structure

- `app/` - Next.js app router pages
- `components/` - reusable UI and dashboard sections
- `data/` - seeded contest content
- `lib/` - scoring, formatting, calculations, and local market data helpers
- `.github/workflows/deploy.yml` - GitHub Pages deployment workflow

## Verification

Run both checks before pushing:

```bash
npm run typecheck
npm run lint
```

## Notes

- GitHub Pages is static hosting only, so this project no longer uses API routes.
- The “Reload seeded data” button reloads the local seeded market snapshot from `data/predictions.ts`.
- If you rename the GitHub repository later, the published Pages URL will change to match the new repo name.
