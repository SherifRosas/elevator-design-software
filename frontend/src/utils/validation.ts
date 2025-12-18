/**
 * Frontend Validation Utilities
 */

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate number is within range
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

/**
 * Validate required field
 */
export function isRequired(value: any): boolean {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined;
}

/**
 * Validate positive number
 */
export function isPositive(value: number): boolean {
  return value > 0;
}

/**
 * Validate integer
 */
export function isInteger(value: number): boolean {
  return Number.isInteger(value);
}

/**
 * Validate building parameters
 */
export function validateBuildingParams(params: {
  numberOfFloors?: number;
  interfloorDistance?: number;
  buildingPopulation?: number;
}): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (params.numberOfFloors !== undefined) {
    if (!isInteger(params.numberOfFloors)) {
      errors.push('Number of floors must be an integer');
    }
    if (!isPositive(params.numberOfFloors)) {
      errors.push('Number of floors must be positive');
    }
    if (params.numberOfFloors < 2) {
      errors.push('Number of floors must be at least 2');
    }
  }

  if (params.interfloorDistance !== undefined) {
    if (!isPositive(params.interfloorDistance)) {
      errors.push('Interfloor distance must be positive');
    }
    if (!isInRange(params.interfloorDistance, 8, 20)) {
      errors.push('Interfloor distance should be between 8 and 20 feet');
    }
  }

  if (params.buildingPopulation !== undefined) {
    if (!isInteger(params.buildingPopulation)) {
      errors.push('Building population must be an integer');
    }
    if (!isPositive(params.buildingPopulation)) {
      errors.push('Building population must be positive');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

