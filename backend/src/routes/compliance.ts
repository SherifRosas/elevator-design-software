import { Router, Request, Response } from 'express';
import {
  checkADACompliance,
  checkSafetyCompliance,
  checkCompliance,
} from '../services/complianceService';
import { ElevatorDesign } from '@elevator-design/shared';

const router = Router();

/**
 * POST /api/compliance/ada
 * Check ADA compliance
 */
router.post('/ada', async (req: Request, res: Response) => {
  try {
    const design = req.body as ElevatorDesign;

    if (!design) {
      return res.status(400).json({ error: 'Missing design data' });
    }

    const result = checkADACompliance(design);
    res.json(result);
  } catch (error) {
    console.error('ADA compliance check error:', error);
    res.status(500).json({ error: 'Failed to check ADA compliance' });
  }
});

/**
 * POST /api/compliance/safety
 * Check safety code compliance (ASME A17.1)
 */
router.post('/safety', async (req: Request, res: Response) => {
  try {
    const design = req.body as ElevatorDesign;

    if (!design) {
      return res.status(400).json({ error: 'Missing design data' });
    }

    const result = checkSafetyCompliance(design);
    res.json(result);
  } catch (error) {
    console.error('Safety compliance check error:', error);
    res.status(500).json({ error: 'Failed to check safety compliance' });
  }
});

/**
 * POST /api/compliance/check
 * Perform comprehensive compliance check
 */
router.post('/check', async (req: Request, res: Response) => {
  try {
    const design = req.body as ElevatorDesign;

    if (!design) {
      return res.status(400).json({ error: 'Missing design data' });
    }

    const result = checkCompliance(design);
    res.json(result);
  } catch (error) {
    console.error('Compliance check error:', error);
    res.status(500).json({ error: 'Failed to perform compliance check' });
  }
});

export default router;


