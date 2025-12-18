import { Router, Request, Response } from 'express';
import { validateElevatorDesign, validateTrafficAnalysis } from '../services/validationService';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

/**
 * POST /api/validation/design
 * Validate elevator design
 */
router.post(
  '/design',
  asyncHandler(async (req: Request, res: Response) => {
    const design = req.body;
    const result = validateElevatorDesign(design);
    res.json(result);
  })
);

/**
 * POST /api/validation/traffic
 * Validate traffic analysis results
 */
router.post(
  '/traffic',
  asyncHandler(async (req: Request, res: Response) => {
    const analysis = req.body;
    const result = validateTrafficAnalysis(analysis);
    res.json(result);
  })
);

export default router;

