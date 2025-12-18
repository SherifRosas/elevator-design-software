import { Router, Request, Response } from 'express';
import { createBIMExport } from '../services/bimExportService';
import { ElevatorDesign } from '@elevator-design/shared';

const router = Router();

/**
 * POST /api/bim/export
 * Generate IFC file for BIM export
 */
router.post('/export', async (req: Request, res: Response) => {
  try {
    const design = req.body as ElevatorDesign;

    if (!design) {
      return res.status(400).json({ error: 'Missing design data' });
    }

    if (!design.selectedModel) {
      return res.status(400).json({ error: 'No elevator model selected' });
    }

    const bimExport = createBIMExport(design);

    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Disposition', 'attachment; filename="elevator-design.ifc"');
    res.send(bimExport.data);
  } catch (error: any) {
    console.error('BIM export error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate BIM export' });
  }
});

/**
 * POST /api/bim/metadata
 * Get BIM export metadata
 */
router.post('/metadata', async (req: Request, res: Response) => {
  try {
    const design = req.body as ElevatorDesign;

    if (!design) {
      return res.status(400).json({ error: 'Missing design data' });
    }

    if (!design.selectedModel) {
      return res.status(400).json({ error: 'No elevator model selected' });
    }

    const bimExport = createBIMExport(design);
    res.json(bimExport.metadata);
  } catch (error: any) {
    console.error('BIM metadata error:', error);
    res.status(500).json({ error: error.message || 'Failed to get BIM metadata' });
  }
});

export default router;


