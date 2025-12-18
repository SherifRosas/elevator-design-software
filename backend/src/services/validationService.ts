/**
 * Validation Service
 * Centralized validation logic
 */

import { BuildingParameters, ElevatorDesign, ElevatorModel } from '@elevator-design/shared';
import { validateBuildingParameters, validateRTTParameters } from '../utils/validators';

/**
 * Validate complete elevator design
 */
export function validateElevatorDesign(design: Partial<ElevatorDesign>): {
  valid: boolean;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Validate building parameters
  if (design.buildingParameters) {
    const buildingValidation = validateBuildingParameters(design.buildingParameters);
    if (!buildingValidation.valid) {
      errors.push(...buildingValidation.errors);
    }
  } else {
    errors.push('Building parameters are required');
  }

  // Validate selected model
  if (!design.selectedModel) {
    warnings.push('No elevator model selected');
  } else {
    const modelValidation = validateModel(design.selectedModel, design.buildingParameters);
    if (!modelValidation.valid) {
      errors.push(...modelValidation.errors);
    }
    if (modelValidation.warnings.length > 0) {
      warnings.push(...modelValidation.warnings);
    }
  }

  // Validate traffic analysis
  if (!design.trafficAnalysis) {
    warnings.push('Traffic analysis not performed');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate elevator model against building requirements
 */
function validateModel(
  model: ElevatorModel,
  buildingParams?: BuildingParameters
): {
  valid: boolean;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!buildingParams) {
    return { valid: true, errors, warnings };
  }

  // Check height compatibility
  const heightRange = model.applications.heightRange;
  if (
    buildingParams.numberOfFloors < heightRange.min ||
    buildingParams.numberOfFloors > heightRange.max
  ) {
    warnings.push(
      `Building height (${buildingParams.numberOfFloors} floors) may be outside recommended range for ${model.series} (${heightRange.min}-${heightRange.max} floors)`
    );
  }

  // Check building type compatibility
  if (!model.applications.buildingTypes.includes(buildingParams.buildingType)) {
    warnings.push(
      `${model.series} may not be optimal for ${buildingParams.buildingType} buildings`
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate traffic analysis results
 */
export function validateTrafficAnalysis(analysis: any): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!analysis.roundTripTime || analysis.roundTripTime <= 0) {
    errors.push('Invalid round trip time');
  }

  if (!analysis.handlingCapacity || analysis.handlingCapacity <= 0) {
    errors.push('Invalid handling capacity');
  }

  if (!analysis.interval || analysis.interval <= 0) {
    errors.push('Invalid interval');
  }

  if (analysis.numberOfElevatorsRequired < 1) {
    errors.push('At least one elevator is required');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

