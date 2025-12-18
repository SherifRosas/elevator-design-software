import { Router, Request, Response } from 'express';
import {
  findMatchingProducts,
  compareProducts,
  getProductById,
  getAllProducts,
  getProductsByManufacturer,
  getProductsByType,
} from '../services/productSelectionService';
import { ProductSelectionCriteria } from '@elevator-design/shared';

const router = Router();

/**
 * GET /api/products
 * Get all products or filter by query parameters
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const { manufacturer, type } = req.query;

    let products;
    if (manufacturer) {
      products = getProductsByManufacturer(manufacturer as string);
    } else if (type) {
      products = getProductsByType(type as any);
    } else {
      products = getAllProducts();
    }

    res.json(products);
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Failed to get products' });
  }
});

/**
 * GET /api/products/:id
 * Get product by ID
 */
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = getProductById(id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Failed to get product' });
  }
});

/**
 * POST /api/products/search
 * Find matching products based on criteria
 */
router.post('/search', async (req: Request, res: Response) => {
  try {
    const criteria = req.body as ProductSelectionCriteria;

    if (!criteria) {
      return res.status(400).json({ error: 'Missing selection criteria' });
    }

    const matches = findMatchingProducts(criteria);
    res.json(matches);
  } catch (error) {
    console.error('Product search error:', error);
    res.status(500).json({ error: 'Failed to search products' });
  }
});

/**
 * POST /api/products/compare
 * Compare multiple products
 */
router.post('/compare', async (req: Request, res: Response) => {
  try {
    const { productIds } = req.body;

    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
      return res.status(400).json({ error: 'Invalid product IDs' });
    }

    const comparison = compareProducts(productIds);
    res.json(comparison);
  } catch (error) {
    console.error('Product comparison error:', error);
    res.status(500).json({ error: 'Failed to compare products' });
  }
});

export default router;


