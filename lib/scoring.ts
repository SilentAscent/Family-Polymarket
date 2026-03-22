import type { FamilyPrediction, RateDirection, SidePrediction } from '@/data/predictions';
import type { LeaderboardEntry } from '@/lib/types';

const MATCH_BONUS = -0.35;
const MISS_PENALTY = 0.35;
const TRUE_EVENT_BONUS = -0.15;
const FALSE_EVENT_PENALTY = 0.15;
const NO_TARGET_BASE_SCORE = 999;

function getStatusLabel(gap: number | null): LeaderboardEntry['status'] {
  if (gap === null) return 'No Target';
  if (gap <= 2) return 'On Track';
  if (gap <= 5) return 'In Range';
  if (gap <= 10) return 'Needs Catch-Up';
  return 'Running Hot';
}

function summarizeSidePredictions(sidePredictions: SidePrediction[]) {
  return sidePredictions.reduce(
    (summary, prediction) => {
      summary[prediction.status] += 1;
      return summary;
    },
    { Pending: 0, True: 0, False: 0 },
  );
}

function getSidePredictionAdjustment(sidePredictions: SidePrediction[], includeResolvedEvents: boolean): number {
  if (!includeResolvedEvents) return 0;

  return sidePredictions.reduce((score, prediction) => {
    if (prediction.status === 'True') return score + TRUE_EVENT_BONUS;
    if (prediction.status === 'False') return score + FALSE_EVENT_PENALTY;
    return score;
  }, 0);
}

/**
 * Current standings focus on market accuracy first.
 * Final standings can optionally include resolved side predictions,
 * which makes the architecture ready for official year-end scoring.
 */
export function buildLeaderboard(
  predictions: FamilyPrediction[],
  actualYtdPct: number,
  actualRateDirection: RateDirection,
  options?: { includeResolvedEvents?: boolean },
): LeaderboardEntry[] {
  const includeResolvedEvents = options?.includeResolvedEvents ?? false;
  const targetValues = predictions
    .map((prediction) => prediction.sp500TargetPct)
    .filter((value): value is number => value !== null);

  const mostBullishTarget = targetValues.length ? Math.max(...targetValues) : null;
  const mostBearishTarget = targetValues.length ? Math.min(...targetValues) : null;

  return predictions
    .map((prediction) => {
      const targetPct = prediction.sp500TargetPct;
      const hasTarget = targetPct !== null;
      const gapVsActual = hasTarget ? Math.abs(targetPct - actualYtdPct) : null;
      const rateCallCorrect =
        prediction.rateDirection === null ? null : prediction.rateDirection === actualRateDirection;
      const sidePredictionAdjustment = getSidePredictionAdjustment(
        prediction.sidePredictions,
        includeResolvedEvents,
      );

      const score = hasTarget
        ? (gapVsActual ?? 0) +
          (rateCallCorrect === true ? MATCH_BONUS : rateCallCorrect === false ? MISS_PENALTY : 0) +
          sidePredictionAdjustment
        : NO_TARGET_BASE_SCORE + sidePredictionAdjustment;

      return {
        rank: 0,
        name: prediction.name,
        sp500TargetPct: targetPct,
        rateDirection: prediction.rateDirection,
        actualYtdPct,
        gapVsActual,
        rateCallCorrect,
        score,
        status: getStatusLabel(gapVsActual),
        mostBullish: prediction.sp500TargetPct !== null && prediction.sp500TargetPct === mostBullishTarget,
        mostBearish: prediction.sp500TargetPct !== null && prediction.sp500TargetPct === mostBearishTarget,
        sidePredictionSummary: summarizeSidePredictions(prediction.sidePredictions),
        sidePredictions: prediction.sidePredictions,
      };
    })
    .sort((left, right) => {
      const leftHasTarget = left.sp500TargetPct !== null;
      const rightHasTarget = right.sp500TargetPct !== null;

      if (leftHasTarget !== rightHasTarget) {
        return leftHasTarget ? -1 : 1;
      }

      if (left.score !== right.score) {
        return left.score - right.score;
      }

      return left.name.localeCompare(right.name);
    })
    .map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));
}
