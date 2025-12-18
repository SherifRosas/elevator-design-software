/**
 * Technical Drawing Generator Service
 * Generates 2D hoistway plans and sections
 */

import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { ElevatorDimensions, ElevatorDesign } from '@elevator-design/shared';

/**
 * Generate hoistway plan view (top view)
 */
export async function generateHoistwayPlan(
  dimensions: ElevatorDimensions,
  design: ElevatorDesign
): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([612, 792]); // Letter size
  const { width, height } = page.getSize();

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Title
  page.drawText('Hoistway Plan View', {
    x: 50,
    y: height - 50,
    size: 16,
    font: boldFont,
  });

  // Drawing area (centered, scaled)
  const drawingWidth = 500;
  const drawingHeight = 600;
  const startX = (width - drawingWidth) / 2;
  const startY = height - 200;

  // Get dimensions in inches
  const hoistwayWidth = dimensions.hoistway.width.max || dimensions.hoistway.width.min;
  const hoistwayDepth = dimensions.hoistway.depth.max || dimensions.hoistway.depth.min;
  const carWidth = dimensions.car.width.max || dimensions.car.width.min;
  const carDepth = dimensions.car.depth.max || dimensions.car.depth.min;

  // Scale factor (fit to drawing area)
  const scaleX = drawingWidth / (hoistwayWidth + 20);
  const scaleY = drawingHeight / (hoistwayDepth + 20);
  const scale = Math.min(scaleX, scaleY);

  // Draw hoistway outline
  const hwX = startX + 10;
  const hwY = startY - (hoistwayDepth * scale);
  const hwW = hoistwayWidth * scale;
  const hwH = hoistwayDepth * scale;

  page.drawRectangle({
    x: hwX,
    y: hwY,
    width: hwW,
    height: hwH,
    borderColor: rgb(0, 0, 0),
    borderWidth: 2,
  });

  // Draw car outline (centered)
  const carX = hwX + (hwW - (carWidth * scale)) / 2;
  const carY = hwY + (hwH - (carDepth * scale)) / 2;
  const carW = carWidth * scale;
  const carH = carDepth * scale;

  page.drawRectangle({
    x: carX,
    y: carY,
    width: carW,
    height: carH,
    borderColor: rgb(0.5, 0.5, 0.5),
    borderWidth: 1.5,
  });

  // Draw door opening
  const doorWidth = Math.max(...dimensions.door.width);
  const doorX = carX + (carW - (doorWidth * scale)) / 2;
  page.drawLine({
    start: { x: doorX, y: carY + carH },
    end: { x: doorX + (doorWidth * scale), y: carY + carH },
    thickness: 2,
    color: rgb(1, 0, 0),
  });

  // Dimensions
  page.drawText(`Hoistway: ${hoistwayWidth}" x ${hoistwayDepth}"`, {
    x: 50,
    y: startY - drawingHeight - 30,
    size: 10,
    font,
  });
  page.drawText(`Car: ${carWidth}" x ${carDepth}"`, {
    x: 50,
    y: startY - drawingHeight - 45,
    size: 10,
    font,
  });
  page.drawText(`Door: ${doorWidth}"`, {
    x: 50,
    y: startY - drawingHeight - 60,
    size: 10,
    font,
  });

  // Notes
  page.drawText('Notes:', {
    x: 50,
    y: startY - drawingHeight - 90,
    size: 12,
    font: boldFont,
  });
  page.drawText('All dimensions in inches', {
    x: 50,
    y: startY - drawingHeight - 105,
    size: 10,
    font,
  });
  if (design.selectedModel) {
    page.drawText(`Model: ${design.selectedModel.series}`, {
      x: 50,
      y: startY - drawingHeight - 120,
      size: 10,
      font,
    });
  }

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

/**
 * Generate hoistway section view (side view)
 */
export async function generateHoistwaySection(
  dimensions: ElevatorDimensions,
  design: ElevatorDesign,
  numberOfFloors: number = 5,
  interfloorDistance: number = 12
): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([612, 792]);
  const { width, height } = page.getSize();

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  page.drawText('Hoistway Section View', {
    x: 50,
    y: height - 50,
    size: 16,
    font: boldFont,
  });

  // Drawing area
  const drawingWidth = 500;
  const drawingHeight = 600;
  const startX = (width - drawingWidth) / 2;
  const startY = height - 200;

  // Get dimensions
  const hoistwayDepth = dimensions.hoistway.depth.max || dimensions.hoistway.depth.min;
  const pitDepth = dimensions.pit.depth.max || dimensions.pit.depth.min;
  const overheadClearance = dimensions.overhead.clearance.max || dimensions.overhead.clearance.min;
  const totalHeight = (numberOfFloors * interfloorDistance * 12) + pitDepth + overheadClearance;

  // Scale
  const scale = drawingHeight / (totalHeight + 20);

  // Draw hoistway outline
  const hwX = startX + 10;
  const hwY = startY - (totalHeight * scale);
  const hwW = hoistwayDepth * scale;
  const hwH = totalHeight * scale;

  page.drawRectangle({
    x: hwX,
    y: hwY,
    width: hwW,
    height: hwH,
    borderColor: rgb(0, 0, 0),
    borderWidth: 2,
  });

  // Draw pit
  const pitH = pitDepth * scale;
  page.drawRectangle({
    x: hwX,
    y: hwY - pitH,
    width: hwW,
    height: pitH,
    borderColor: rgb(0.5, 0.5, 0.5),
    borderWidth: 1,
  });

  // Draw overhead
  const overheadH = overheadClearance * scale;
  page.drawRectangle({
    x: hwX,
    y: hwY + hwH,
    width: hwW,
    height: overheadH,
    borderColor: rgb(0.5, 0.5, 0.5),
    borderWidth: 1,
  });

  // Dimensions
  page.drawText(`Pit Depth: ${pitDepth}"`, {
    x: 50,
    y: startY - drawingHeight - 30,
    size: 10,
    font,
  });
  page.drawText(`Overhead Clearance: ${overheadClearance}"`, {
    x: 50,
    y: startY - drawingHeight - 45,
    size: 10,
    font,
  });
  page.drawText(`Total Travel: ${numberOfFloors * interfloorDistance}'`, {
    x: 50,
    y: startY - drawingHeight - 60,
    size: 10,
    font,
  });

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

/**
 * Generate SVG hoistway plan (for web display)
 */
export function generateHoistwayPlanSVG(
  dimensions: ElevatorDimensions
): string {
  const hoistwayWidth = dimensions.hoistway.width.max || dimensions.hoistway.width.min;
  const hoistwayDepth = dimensions.hoistway.depth.max || dimensions.hoistway.depth.min;
  const carWidth = dimensions.car.width.max || dimensions.car.width.min;
  const carDepth = dimensions.car.depth.max || dimensions.car.depth.min;

  const scale = 5; // pixels per inch
  const padding = 50;
  const svgWidth = hoistwayWidth * scale + padding * 2;
  const svgHeight = hoistwayDepth * scale + padding * 2;

  const hwX = padding;
  const hwY = padding;
  const hwW = hoistwayWidth * scale;
  const hwH = hoistwayDepth * scale;

  const carX = hwX + (hwW - (carWidth * scale)) / 2;
  const carY = hwY + (hwH - (carDepth * scale)) / 2;
  const carW = carWidth * scale;
  const carH = carDepth * scale;

  return `
    <svg width="${svgWidth}" height="${svgHeight}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${hwX}" y="${hwY}" width="${hwW}" height="${hwH}" 
            fill="none" stroke="black" stroke-width="2"/>
      <rect x="${carX}" y="${carY}" width="${carW}" height="${carH}" 
            fill="none" stroke="gray" stroke-width="1.5"/>
      <text x="${svgWidth / 2}" y="${svgHeight - 20}" 
            text-anchor="middle" font-family="Arial" font-size="12">
        Hoistway: ${hoistwayWidth}" x ${hoistwayDepth}" | Car: ${carWidth}" x ${carDepth}"
      </text>
    </svg>
  `.trim();
}


