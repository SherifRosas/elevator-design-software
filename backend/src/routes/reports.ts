import { Router, Request, Response } from 'express';
import { generateDesignReport } from '../services/reportGeneratorService';
import { generateHoistwayPlan, generateHoistwaySection, generateHoistwayPlanSVG } from '../services/drawingGeneratorService';
import { ElevatorDesign } from '@elevator-design/shared';

const router = Router();

/**
 * POST /api/reports/design
 * Generate comprehensive design report
 */
router.post('/design', async (req: Request, res: Response) => {
  try {
    const design = req.body as ElevatorDesign;

    if (!design) {
      return res.status(400).json({ error: 'Missing design data' });
    }

    const pdfBuffer = await generateDesignReport(design);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="elevator-design-report.pdf"');
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Report generation error:', error);
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

/**
 * POST /api/reports/drawing/plan
 * Generate hoistway plan drawing
 */
router.post('/drawing/plan', async (req: Request, res: Response) => {
  try {
    const { dimensions, design } = req.body;

    if (!dimensions || !design) {
      return res.status(400).json({ error: 'Missing dimensions or design data' });
    }

    const pdfBuffer = await generateHoistwayPlan(dimensions, design);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="hoistway-plan.pdf"');
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Drawing generation error:', error);
    res.status(500).json({ error: 'Failed to generate drawing' });
  }
});

/**
 * POST /api/reports/drawing/section
 * Generate hoistway section drawing
 */
router.post('/drawing/section', async (req: Request, res: Response) => {
  try {
    const { dimensions, design, numberOfFloors, interfloorDistance } = req.body;

    if (!dimensions || !design) {
      return res.status(400).json({ error: 'Missing dimensions or design data' });
    }

    const pdfBuffer = await generateHoistwaySection(
      dimensions,
      design,
      numberOfFloors || 5,
      interfloorDistance || 12
    );

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="hoistway-section.pdf"');
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Drawing generation error:', error);
    res.status(500).json({ error: 'Failed to generate drawing' });
  }
});

/**
 * POST /api/reports/drawing/plan/svg
 * Generate hoistway plan as SVG
 */
router.post('/drawing/plan/svg', async (req: Request, res: Response) => {
  try {
    const { dimensions } = req.body;

    if (!dimensions) {
      return res.status(400).json({ error: 'Missing dimensions' });
    }

    const svg = generateHoistwayPlanSVG(dimensions);

    res.setHeader('Content-Type', 'image/svg+xml');
    res.send(svg);
  } catch (error) {
    console.error('SVG generation error:', error);
    res.status(500).json({ error: 'Failed to generate SVG' });
  }
});

export default router;


