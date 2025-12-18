import { Router, Request, Response } from 'express';
import { readJSONFile } from '../utils/fileUtils';
import path from 'path';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

/**
 * GET /api/examples/buildings
 * Get example building configurations
 */
router.get(
  '/buildings',
  asyncHandler(async (req: Request, res: Response) => {
    const filePath = path.join(__dirname, '../data/examples/sample-buildings.json');
    const data = readJSONFile(filePath);
    
    if (!data) {
      return res.status(404).json({ error: 'Examples not found' });
    }
    
    res.json(data);
  })
);

/**
 * GET /api/examples/design
 * Get example design
 */
router.get(
  '/design',
  asyncHandler(async (req: Request, res: Response) => {
    const filePath = path.join(__dirname, '../examples/sample-design.json');
    const data = readJSONFile(filePath);
    
    if (!data) {
      return res.status(404).json({ error: 'Example design not found' });
    }
    
    res.json(data);
  })
);

export default router;

