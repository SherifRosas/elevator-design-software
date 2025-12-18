/**
 * Request Validation Middleware
 */

import { Request, Response, NextFunction } from 'express';
import { validateBuildingParameters, validateRTTParameters } from '../utils/validators';

/**
 * Validate building parameters in request
 */
export function validateBuildingParams(req: Request, res: Response, next: NextFunction) {
  if (req.body.buildingParams) {
    const validation = validateBuildingParameters(req.body.buildingParams);
    if (!validation.valid) {
      return res.status(400).json({
        error: 'Invalid building parameters',
        details: validation.errors,
      });
    }
  }
  next();
}

/**
 * Validate RTT parameters in request
 */
export function validateRTTParams(req: Request, res: Response, next: NextFunction) {
  if (req.body.elevatorParams && req.body.buildingParams) {
    const rttParams = {
      ...req.body.buildingParams,
      ...req.body.elevatorParams,
    };
    const validation = validateRTTParameters(rttParams);
    if (!validation.valid) {
      return res.status(400).json({
        error: 'Invalid RTT parameters',
        details: validation.errors,
      });
    }
  }
  next();
}

