/**
 * Unit Conversion Utilities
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
 * Convert pounds to kilograms
 */
export function lbsToKg(lbs: number): number {
  return lbs * 0.453592;
}

/**
 * Convert kilograms to pounds
 */
export function kgToLbs(kg: number): number {
  return kg * 2.20462;
}

/**
 * Format dimension with units
 */
export function formatDimension(value: number, unit: 'imperial' | 'metric', type: 'length' | 'speed' | 'weight'): string {
  if (unit === 'metric') {
    switch (type) {
      case 'length':
        if (value < 1) {
          return `${(value * 1000).toFixed(0)} mm`;
        }
        return `${value.toFixed(2)} m`;
      case 'speed':
        return `${value.toFixed(2)} m/s`;
      case 'weight':
        return `${value.toFixed(0)} kg`;
    }
  } else {
    switch (type) {
      case 'length':
        if (value < 12) {
          return `${value.toFixed(1)}"`;
        }
        const feet = Math.floor(value / 12);
        const inches = value % 12;
        return inches === 0 ? `${feet}'` : `${feet}' ${inches.toFixed(1)}"`;
      case 'speed':
        return `${value.toFixed(0)} fpm`;
      case 'weight':
        return `${value.toFixed(0)} lbs`;
    }
  }
  return value.toString();
}

