/**
 * Formatting Utilities for Frontend
 */

/**
 * Format number with units
 */
export function formatNumber(value: number, unit: string, decimals: number = 2): string {
  return `${value.toFixed(decimals)} ${unit}`;
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format time in seconds to readable format
 */
export function formatTime(seconds: number): string {
  if (seconds < 60) {
    return `${seconds.toFixed(1)}s`;
  }
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  if (remainingSeconds === 0) {
    return `${minutes}m`;
  }
  return `${minutes}m ${remainingSeconds.toFixed(0)}s`;
}

/**
 * Format dimensions (inches to feet and inches)
 */
export function formatDimensions(inches: number): string {
  const feet = Math.floor(inches / 12);
  const remainingInches = Math.round(inches % 12);
  if (feet === 0) {
    return `${remainingInches}"`;
  }
  if (remainingInches === 0) {
    return `${feet}'`;
  }
  return `${feet}' ${remainingInches}"`;
}

/**
 * Format capacity
 */
export function formatCapacity(lbs: number): string {
  const passengers = Math.round(lbs / 150); // Approximate
  return `${lbs.toLocaleString()} lbs (${passengers} passengers)`;
}

/**
 * Format speed
 */
export function formatSpeed(fpm: number): string {
  return `${fpm} fpm`;
}

/**
 * Format quality of service
 */
export function formatQualityOfService(quality: string): string {
  return quality.charAt(0).toUpperCase() + quality.slice(1);
}

/**
 * Format currency (if needed)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

