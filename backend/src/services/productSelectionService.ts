/**
 * Product Selection Service
 * Matches user requirements to manufacturer products
 */

import {
  ElevatorModel,
  ProductSelectionCriteria,
  BuildingType,
  ElevatorType,
} from '@elevator-design/shared';
import fs from 'fs';
import path from 'path';

// Load product data
const productsDirectory = path.join(__dirname, '../data/manufacturers/products');

/**
 * Load all products from JSON files
 */
function loadProducts(): ElevatorModel[] {
  const products: ElevatorModel[] = [];
  
  try {
    const files = fs.readdirSync(productsDirectory);
    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(productsDirectory, file);
        const data = fs.readFileSync(filePath, 'utf-8');
        const product = JSON.parse(data) as ElevatorModel;
        products.push(product);
      }
    }
  } catch (error) {
    console.error('Error loading products:', error);
  }
  
  return products;
}

/**
 * Find matching products based on criteria
 */
export function findMatchingProducts(
  criteria: ProductSelectionCriteria
): ElevatorModel[] {
  const allProducts = loadProducts();
  const matches: Array<{ product: ElevatorModel; score: number }> = [];

  for (const product of allProducts) {
    let score = 0;
    let maxScore = 0;

    // Check building type compatibility
    maxScore += 10;
    if (product.applications.buildingTypes.includes(criteria.buildingType)) {
      score += 10;
    }

    // Check height range
    maxScore += 15;
    const heightRange = product.applications.heightRange;
    if (criteria.numberOfFloors >= heightRange.min && criteria.numberOfFloors <= heightRange.max) {
      score += 15;
    } else if (criteria.numberOfFloors < heightRange.min) {
      score += 5; // Too tall, but might work
    }

    // Check capacity requirements
    maxScore += 20;
    const capacityLbs = criteria.requiredCapacity * 150; // Approximate lbs per passenger
    if (
      capacityLbs >= product.performance.capacity.min &&
      capacityLbs <= product.performance.capacity.max
    ) {
      score += 20;
    } else if (capacityLbs < product.performance.capacity.max * 1.2) {
      score += 10; // Close match
    }

    // Check speed requirements
    maxScore += 15;
    if (
      criteria.requiredSpeed >= product.performance.speed.min &&
      criteria.requiredSpeed <= product.performance.speed.max
    ) {
      score += 15;
    } else if (criteria.requiredSpeed <= product.performance.speed.max * 1.2) {
      score += 8; // Close match
    }

    // Check available space constraints
    if (criteria.availableSpace) {
      maxScore += 20;
      const { hoistway, pit, overhead } = product.dimensions;
      
      if (criteria.availableSpace.hoistwayWidth) {
        if (
          criteria.availableSpace.hoistwayWidth >= hoistway.width.min &&
          criteria.availableSpace.hoistwayWidth <= (hoistway.width.max || Infinity)
        ) {
          score += 7;
        }
      }
      
      if (criteria.availableSpace.hoistwayDepth) {
        if (
          criteria.availableSpace.hoistwayDepth >= hoistway.depth.min &&
          criteria.availableSpace.hoistwayDepth <= (hoistway.depth.max || Infinity)
        ) {
          score += 7;
        }
      }
      
      if (criteria.availableSpace.pitDepth) {
        if (
          criteria.availableSpace.pitDepth >= pit.depth.min &&
          criteria.availableSpace.pitDepth <= (pit.depth.max || Infinity)
        ) {
          score += 3;
        }
      }
      
      if (criteria.availableSpace.overheadClearance) {
        const overheadMin = overhead.clearance.min;
        const overheadMax = overhead.clearance.max || Infinity;
        if (
          criteria.availableSpace.overheadClearance >= overheadMin &&
          criteria.availableSpace.overheadClearance <= overheadMax
        ) {
          score += 3;
        }
      }
    }

    // Check preferences
    if (criteria.preferences) {
      maxScore += 20;
      
      if (criteria.preferences.manufacturer) {
        if (criteria.preferences.manufacturer.includes(product.manufacturerId)) {
          score += 5;
        }
      }
      
      if (criteria.preferences.mrlRequired && product.type === 'mrl') {
        score += 5;
      }
      
      if (criteria.preferences.regenerativeDrive && product.technical.regenerativeDrive) {
        score += 5;
      }
      
      if (criteria.preferences.specificFeatures) {
        const matchingFeatures = criteria.preferences.specificFeatures.filter(f =>
          product.features.standard.includes(f) || product.features.optional.includes(f)
        );
        score += matchingFeatures.length * 2;
      }
    }

    // Only include products with reasonable match
    if (score > maxScore * 0.3) {
      matches.push({ product, score: (score / maxScore) * 100 });
    }
  }

  // Sort by score (highest first)
  matches.sort((a, b) => b.score - a.score);

  return matches.map(m => m.product);
}

/**
 * Compare multiple products
 */
export function compareProducts(
  productIds: string[]
): {
  products: ElevatorModel[];
  comparison: {
    parameter: string;
    values: Record<string, any>;
  }[];
} {
  const allProducts = loadProducts();
  const products = productIds
    .map(id => allProducts.find(p => p.id === id))
    .filter((p): p is ElevatorModel => p !== undefined);

  if (products.length === 0) {
    return { products: [], comparison: [] };
  }

  const comparison = [
    {
      parameter: 'Manufacturer',
      values: Object.fromEntries(products.map(p => [p.id, p.manufacturerId])),
    },
    {
      parameter: 'Type',
      values: Object.fromEntries(products.map(p => [p.id, p.type])),
    },
    {
      parameter: 'Capacity Range (lbs)',
      values: Object.fromEntries(
        products.map(p => [
          p.id,
          `${p.performance.capacity.min}-${p.performance.capacity.max}`,
        ])
      ),
    },
    {
      parameter: 'Speed Range (fpm)',
      values: Object.fromEntries(
        products.map(p => [
          p.id,
          `${p.performance.speed.min}-${p.performance.speed.max}`,
        ])
      ),
    },
    {
      parameter: 'Max Travel (ft)',
      values: Object.fromEntries(
        products.map(p => [p.id, p.performance.travel.maxHeight])
      ),
    },
    {
      parameter: 'Regenerative Drive',
      values: Object.fromEntries(
        products.map(p => [p.id, p.technical.regenerativeDrive ? 'Yes' : 'No'])
      ),
    },
    {
      parameter: 'ADA Compliant',
      values: Object.fromEntries(
        products.map(p => [p.id, p.features.accessibility.adaCompliant ? 'Yes' : 'No'])
      ),
    },
  ];

  return { products, comparison };
}

/**
 * Get product by ID
 */
export function getProductById(productId: string): ElevatorModel | null {
  const allProducts = loadProducts();
  return allProducts.find(p => p.id === productId) || null;
}

/**
 * Get all products
 */
export function getAllProducts(): ElevatorModel[] {
  return loadProducts();
}

/**
 * Get products by manufacturer
 */
export function getProductsByManufacturer(manufacturerId: string): ElevatorModel[] {
  const allProducts = loadProducts();
  return allProducts.filter(p => p.manufacturerId === manufacturerId);
}

/**
 * Get products by type
 */
export function getProductsByType(type: ElevatorType): ElevatorModel[] {
  const allProducts = loadProducts();
  return allProducts.filter(p => p.type === type);
}


