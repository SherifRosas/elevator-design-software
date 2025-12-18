import { Router, Request, Response } from 'express';
import { performTrafficAnalysis, analyzeTrafficPattern, optimizeElevatorSystem } from '../services/trafficAnalysisService';
import { BuildingParameters } from '@elevator-design/shared';

const router = Router();

/**
 * POST /api/traffic/analyze
 * Perform comprehensive traffic analysis
 */
router.post('/analyze', async (req: Request, res: Response) => {
  try {
    const {
      buildingParams,
      elevatorParams,
      numberOfElevators = 1,
    } = req.body;

    if (!buildingParams || !elevatorParams) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    const analysis = performTrafficAnalysis(
      buildingParams as BuildingParameters,
      elevatorParams,
      numberOfElevators
    );

    res.json(analysis);
  } catch (error) {
    console.error('Traffic analysis error:', error);
    res.status(500).json({ error: 'Failed to perform traffic analysis' });
  }
});

/**
 * POST /api/traffic/analyze-pattern
 * Analyze specific traffic pattern
 */
router.post('/analyze-pattern', async (req: Request, res: Response) => {
  try {
    const {
      buildingParams,
      elevatorParams,
      pattern,
    } = req.body;

    if (!buildingParams || !elevatorParams || !pattern) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    const analysis = analyzeTrafficPattern(
      buildingParams as BuildingParameters,
      elevatorParams,
      pattern
    );

    res.json(analysis);
  } catch (error) {
    console.error('Traffic pattern analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze traffic pattern' });
  }
});

/**
 * POST /api/traffic/optimize
 * Optimize elevator system configuration
 */
router.post('/optimize', async (req: Request, res: Response) => {
  try {
    const {
      buildingParams,
      elevatorParams,
      targetInterval = 30,
      targetWaitingTime = 25,
    } = req.body;

    if (!buildingParams || !elevatorParams) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    const optimization = optimizeElevatorSystem(
      buildingParams as BuildingParameters,
      elevatorParams,
      targetInterval,
      targetWaitingTime
    );

    res.json(optimization);
  } catch (error) {
    console.error('Optimization error:', error);
    res.status(500).json({ error: 'Failed to optimize elevator system' });
  }
});

export default router;


