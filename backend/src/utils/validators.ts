/**
 * Validation Utilities
 */

import { BuildingParameters, RTTParameters } from '@elevator-design/shared';

/**
 * Validate building parameters
 */
export function validateBuildingParameters(params: Partial<BuildingParameters>): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!params.buildingType) {
    errors.push('Building type is required');
  }

  if (!params.numberOfFloors || params.numberOfFloors < 2) {
    errors.push('Number of floors must be at least 2');
  }

  if (!params.interfloorDistance || params.interfloorDistance < 8 || params.interfloorDistance > 20) {
    errors.push('Interfloor distance must be between 8 and 20 feet');
  }

  if (!params.buildingPopulation || params.buildingPopulation < 1) {
    errors.push('Building population must be at least 1');
  }

  if (!params.trafficPattern) {
    errors.push('Traffic pattern is required');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Validate RTT parameters
 */
export function validateRTTParameters(params: Partial<RTTParameters>): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!params.numberOfFloors || params.numberOfFloors < 2) {
    errors.push('Number of floors must be at least 2');
  }

  if (!params.interfloorDistance || params.interfloorDistance <= 0) {
    errors.push('Interfloor distance must be greater than 0');
  }

  if (!params.ratedSpeed || params.ratedSpeed <= 0) {
    errors.push('Rated speed must be greater than 0');
  }

  if (!params.carCapacity || params.carCapacity < 1) {
    errors.push('Car capacity must be at least 1 passenger');
  }

  if (!params.doorWidth || params.doorWidth < 24) {
    errors.push('Door width must be at least 24 inches');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Sanitize input to prevent injection
 */
export function sanitizeInput(input: string): string {
  return input.replace(/[<>\"']/g, '');
}


