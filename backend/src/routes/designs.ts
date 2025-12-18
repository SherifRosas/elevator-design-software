import { Router, Request, Response } from 'express';
import { query, isDatabaseAvailable } from '../database/connection';
import { ElevatorDesign } from '@elevator-design/shared';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

/**
 * GET /api/designs
 * Get all saved designs
 */
router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const dbAvailable = await isDatabaseAvailable();
    if (!dbAvailable) {
      // Return empty array if database is not available
      return res.json([]);
    }
    
    const result = await query(
      'SELECT id, name, building_type, number_of_floors, created_at, updated_at FROM elevator_designs ORDER BY updated_at DESC'
    );
    res.json(result.rows);
  })
);

/**
 * GET /api/designs/:id
 * Get design by ID
 */
router.get(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const dbAvailable = await isDatabaseAvailable();
    if (!dbAvailable) {
      return res.status(503).json({ 
        error: 'Database not available',
        message: 'PostgreSQL is not installed or not running. Please install PostgreSQL to use this feature.'
      });
    }
    
    const { id } = req.params;
    const result = await query(
      'SELECT * FROM elevator_designs WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Design not found' });
    }

    const design = result.rows[0];
    design.design_data = typeof design.design_data === 'string'
      ? JSON.parse(design.design_data)
      : design.design_data;

    res.json(design);
  })
);

/**
 * POST /api/designs
 * Save a new design
 */
router.post(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const dbAvailable = await isDatabaseAvailable();
    if (!dbAvailable) {
      return res.status(503).json({ 
        error: 'Database not available',
        message: 'PostgreSQL is not installed or not running. Please install PostgreSQL to save designs.'
      });
    }
    
    const design = req.body as ElevatorDesign;

    if (!design.name || !design.buildingParameters) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await query(
      `INSERT INTO elevator_designs (name, building_type, number_of_floors, design_data)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, created_at`,
      [
        design.name,
        design.buildingParameters.buildingType,
        design.buildingParameters.numberOfFloors,
        JSON.stringify(design),
      ]
    );

    res.status(201).json(result.rows[0]);
  })
);

/**
 * PUT /api/designs/:id
 * Update an existing design
 */
router.put(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const dbAvailable = await isDatabaseAvailable();
    if (!dbAvailable) {
      return res.status(503).json({ 
        error: 'Database not available',
        message: 'PostgreSQL is not installed or not running. Please install PostgreSQL to update designs.'
      });
    }
    
    const { id } = req.params;
    const design = req.body as ElevatorDesign;

    const result = await query(
      `UPDATE elevator_designs
       SET name = $1, design_data = $2, updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING id, name, updated_at`,
      [design.name, JSON.stringify(design), id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Design not found' });
    }

    res.json(result.rows[0]);
  })
);

/**
 * DELETE /api/designs/:id
 * Delete a design
 */
router.delete(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const dbAvailable = await isDatabaseAvailable();
    if (!dbAvailable) {
      return res.status(503).json({ 
        error: 'Database not available',
        message: 'PostgreSQL is not installed or not running. Please install PostgreSQL to delete designs.'
      });
    }
    
    const { id } = req.params;
    const result = await query('DELETE FROM elevator_designs WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Design not found' });
    }

    res.json({ message: 'Design deleted successfully' });
  })
);

export default router;

