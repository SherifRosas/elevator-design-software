/**
 * Frontend Calculation Utilities
 */

/**
 * Convert feet to meters
 */
export function feetToMeters(feet: number): number {
  return feet * 0.3048;
}

/**
 * Convert meters to feet
 */
export function metersToFeet(meters: number): number {
  return meters * 3.28084;
}

/**
 * Convert inches to meters
 */
export function inchesToMeters(inches: number): number {
  return inches * 0.0254;
}

/**
 * Convert meters to inches
 */
export function metersToInches(meters: number): number {
  return meters * 39.3701;
}

/**
 * Convert fpm (feet per minute) to m/s (meters per second)
 */
export function fpmToMps(fpm: number): number {
  return (fpm * 0.3048) / 60;
}

/**
 * Convert m/s to fpm
 */
export function mpsToFpm(mps: number): number {
  return (mps * 60) / 0.3048;
}

/**
 * Format number with units
 */
export function formatWithUnits(value: number, unit: string, decimals: number = 2): string {
  return `${value.toFixed(decimals)} ${unit}`;
}

/**
 * Calculate percentage
 */
export function calculatePercentage(part: number, total: number): number {
  if (total === 0) return 0;
  return (part / total) * 100;
}


