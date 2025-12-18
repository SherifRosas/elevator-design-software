import { Router, Request, Response } from 'express';
import { runValidationTests } from '../utils/testHelpers';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

/**
 * GET /api/test/validation
 * Run validation tests (for development/testing)
 */
router.get(
  '/validation',
  asyncHandler(async (req: Request, res: Response) => {
    // Only allow in development
    if (process.env.NODE_ENV === 'production') {
      return res.status(403).json({ error: 'Test endpoints disabled in production' });
    }

    const results = runValidationTests();
    res.json(results);
  })
);

export default router;

