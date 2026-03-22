export function calculatePercentChange(currentValue: number, startingValue: number): number {
  return ((currentValue - startingValue) / startingValue) * 100;
}

export function average(values: number[]): number | null {
  if (!values.length) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function getBullBearSpread(values: number[]): number | null {
  if (!values.length) return null;
  return Math.max(...values) - Math.min(...values);
}
