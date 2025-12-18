/**
 * Unified Export Service
 * Coordinates all export types
 */

import { ElevatorDesign } from '@elevator-design/shared';
import { generateDesignReport } from './reportGeneratorService';
import { generateHoistwayPlan, generateHoistwaySection } from './drawingGeneratorService';
import { generateIFC } from './bimExportService';

export interface ExportOptions {
  includeTrafficAnalysis?: boolean;
  includeCompliance?: boolean;
  includeAesthetics?: boolean;
  includeDrawings?: boolean;
}

/**
 * Export design as PDF report
 */
export async function exportPDF(design: ElevatorDesign, options: ExportOptions = {}): Promise<Buffer> {
  return await generateDesignReport(design);
}

/**
 * Export hoistway plan as PDF
 */
export async function exportHoistwayPlan(
  design: ElevatorDesign,
  options: ExportOptions = {}
): Promise<Buffer> {
  if (!design.selectedModel) {
    throw new Error('No elevator model selected');
  }
  return await generateHoistwayPlan(design.selectedModel.dimensions, design);
}

/**
 * Export hoistway section as PDF
 */
export async function exportHoistwaySection(
  design: ElevatorDesign,
  options: ExportOptions = {}
): Promise<Buffer> {
  if (!design.selectedModel || !design.buildingParameters) {
    throw new Error('Missing required design data');
  }
  return await generateHoistwaySection(
    design.selectedModel.dimensions,
    design,
    design.buildingParameters.numberOfFloors,
    design.buildingParameters.interfloorDistance
  );
}

/**
 * Export as IFC (BIM)
 */
export function exportIFC(design: ElevatorDesign): Buffer {
  return generateIFC(design);
}

/**
 * Export all formats
 */
export async function exportAll(design: ElevatorDesign): Promise<{
  pdf: Buffer;
  plan?: Buffer;
  section?: Buffer;
  ifc?: Buffer;
}> {
  const results: any = {
    pdf: await exportPDF(design),
  };

  if (design.selectedModel) {
    results.plan = await exportHoistwayPlan(design);
    if (design.buildingParameters) {
      results.section = await exportHoistwaySection(design);
    }
    results.ifc = exportIFC(design);
  }

  return results;
}

