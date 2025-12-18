/**
 * Database Seed Script
 * Populates database with initial data
 */

import { query } from './connection';
import fs from 'fs';
import path from 'path';

async function seed() {
  try {
    console.log('Starting database seed...');

    // Load manufacturer data
    const manufacturersPath = path.join(__dirname, '../data/manufacturers/manufacturers.json');
    const manufacturers = JSON.parse(fs.readFileSync(manufacturersPath, 'utf-8'));

    // Insert manufacturers
    for (const manufacturer of manufacturers) {
      await query(
        `INSERT INTO manufacturers (id, name, website, brochure_library_url, planning_tools_url, bim_tools_url)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (name) DO NOTHING`,
        [
          manufacturer.id,
          manufacturer.name,
          manufacturer.website,
          manufacturer.brochureLibraryUrl,
          manufacturer.planningToolsUrl || null,
          manufacturer.bimToolsUrl || null,
        ]
      );
    }

    console.log(`Inserted ${manufacturers.length} manufacturers`);

    // Load product data
    const productsDir = path.join(__dirname, '../data/manufacturers/products');
    const productFiles = fs.readdirSync(productsDir).filter(f => f.endsWith('.json'));

    let productCount = 0;
    for (const file of productFiles) {
      const productPath = path.join(productsDir, file);
      const product = JSON.parse(fs.readFileSync(productPath, 'utf-8'));

      // Insert elevator model
      const modelResult = await query(
        `INSERT INTO elevator_models (manufacturer_id, series, model_name, type, brochure_url, brochure_version)
         SELECT id, $1, $2, $3, $4, $5
         FROM manufacturers WHERE id = $6
         ON CONFLICT (manufacturer_id, series) DO UPDATE
         SET model_name = EXCLUDED.model_name,
             type = EXCLUDED.type,
             brochure_url = EXCLUDED.brochure_url,
             brochure_version = EXCLUDED.brochure_version
         RETURNING id`,
        [
          product.series,
          product.modelName,
          product.type,
          product.brochureUrl || null,
          product.brochureVersion || null,
          product.manufacturerId,
        ]
      );

      if (modelResult.rows.length > 0) {
        const modelId = modelResult.rows[0].id;
        productCount++;

        // Insert performance specs
        await query(
          `INSERT INTO performance_specs (model_id, capacity_min, capacity_max, speed_min, speed_max, speed_options, max_travel, max_stops)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           ON CONFLICT DO NOTHING`,
          [
            modelId,
            product.performance.capacity.min,
            product.performance.capacity.max,
            product.performance.speed.min,
            product.performance.speed.max,
            JSON.stringify(product.performance.speed.options),
            product.performance.travel.maxHeight,
            product.performance.travel.maxStops,
          ]
        );

        // Insert technical specs
        await query(
          `INSERT INTO technical_specs (model_id, drive_system, suspension_media, control_system, motor_type, regenerative_drive, energy_efficiency_rating)
           VALUES ($1, $2, $3, $4, $5, $6, $7)
           ON CONFLICT DO NOTHING`,
          [
            modelId,
            product.technical.driveSystem,
            product.technical.suspensionMedia,
            product.technical.controlSystem || null,
            product.technical.motorType,
            product.technical.regenerativeDrive || false,
            product.technical.energyEfficiency || null,
          ]
        );

        // Insert compliance standards
        for (const standard of product.compliance.standards) {
          await query(
            `INSERT INTO compliance_standards (model_id, standard_code, compliant)
             VALUES ($1, $2, true)
             ON CONFLICT DO NOTHING`,
            [modelId, standard]
          );
        }
      }
    }

    console.log(`Inserted ${productCount} products`);
    console.log('Database seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

// Run seed if this file is executed directly
if (require.main === module) {
  seed();
}

export default seed;

