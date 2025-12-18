/**
 * Report Generator Service
 * Generates comprehensive PDF design reports
 */

import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { ElevatorDesign, DesignReport, TrafficAnalysisResult, ComplianceResult } from '@elevator-design/shared';

/**
 * Generate comprehensive design report
 */
export async function generateDesignReport(design: ElevatorDesign): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([612, 792]); // Letter size
  const { width, height } = page.getSize();

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const titleFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let yPosition = height - 50;

  // Title
  page.drawText('Elevator Design Report', {
    x: 50,
    y: yPosition,
    size: 20,
    font: titleFont,
  });
  yPosition -= 30;

  if (design.name) {
    page.drawText(`Project: ${design.name}`, {
      x: 50,
      y: yPosition,
      size: 14,
      font: boldFont,
    });
    yPosition -= 25;
  }

  // Building Parameters
  yPosition -= 20;
  page.drawText('Building Parameters', {
    x: 50,
    y: yPosition,
    size: 14,
    font: boldFont,
  });
  yPosition -= 20;

  const buildingParams = design.buildingParameters;
  const params = [
    `Building Type: ${buildingParams.buildingType}`,
    `Number of Floors: ${buildingParams.numberOfFloors}`,
    `Interfloor Distance: ${buildingParams.interfloorDistance} feet`,
    `Building Population: ${buildingParams.buildingPopulation}`,
    `Traffic Pattern: ${buildingParams.trafficPattern}`,
  ];

  for (const param of params) {
    page.drawText(param, {
      x: 70,
      y: yPosition,
      size: 10,
      font,
    });
    yPosition -= 15;
  }

  // Traffic Analysis
  if (design.trafficAnalysis) {
    yPosition -= 20;
    page.drawText('Traffic Analysis Results', {
      x: 50,
      y: yPosition,
      size: 14,
      font: boldFont,
    });
    yPosition -= 20;

    const analysis = design.trafficAnalysis;
    const analysisData = [
      `Round Trip Time: ${analysis.roundTripTime.toFixed(1)} seconds`,
      `Handling Capacity: ${analysis.handlingCapacity.toFixed(1)} passengers per 5 minutes`,
      `Interval: ${analysis.interval.toFixed(1)} seconds`,
      `Waiting Time: ${analysis.waitingTime.toFixed(1)} seconds`,
      `Number of Elevators Required: ${analysis.numberOfElevatorsRequired}`,
      `Quality of Service: ${analysis.qualityOfService}`,
      `Average Passengers per Trip: ${analysis.averagePassengersPerTrip.toFixed(1)}`,
      `Average Stops: ${analysis.averageStops.toFixed(1)}`,
    ];

    for (const data of analysisData) {
      if (yPosition < 100) {
        // New page
        const newPage = pdfDoc.addPage([612, 792]);
        yPosition = height - 50;
      }
      page.drawText(data, {
        x: 70,
        y: yPosition,
        size: 10,
        font,
      });
      yPosition -= 15;
    }
  }

  // Selected Product
  if (design.selectedModel) {
    yPosition -= 20;
    if (yPosition < 100) {
      const newPage = pdfDoc.addPage([612, 792]);
      yPosition = height - 50;
    }
    page.drawText('Selected Elevator Product', {
      x: 50,
      y: yPosition,
      size: 14,
      font: boldFont,
    });
    yPosition -= 20;

    const model = design.selectedModel;
    const productData = [
      `Manufacturer: ${model.manufacturerId.toUpperCase()}`,
      `Series: ${model.series}`,
      `Type: ${model.type}`,
      `Capacity: ${model.performance.capacity.min}-${model.performance.capacity.max} lbs`,
      `Speed: ${model.performance.speed.min}-${model.performance.speed.max} fpm`,
      `Max Travel: ${model.performance.travel.maxHeight} feet`,
    ];

    for (const data of productData) {
      if (yPosition < 100) {
        const newPage = pdfDoc.addPage([612, 792]);
        yPosition = height - 50;
      }
      page.drawText(data, {
        x: 70,
        y: yPosition,
        size: 10,
        font,
      });
      yPosition -= 15;
    }
  }

  // Compliance
  if (design.compliance) {
    yPosition -= 20;
    if (yPosition < 100) {
      const newPage = pdfDoc.addPage([612, 792]);
      yPosition = height - 50;
    }
    page.drawText('Compliance Status', {
      x: 50,
      y: yPosition,
      size: 14,
      font: boldFont,
    });
    yPosition -= 20;

    if (design.compliance.ada) {
      const ada = design.compliance.ada;
      page.drawText(`ADA Compliance: ${ada.compliant ? 'Compliant' : 'Non-Compliant'}`, {
        x: 70,
        y: yPosition,
        size: 10,
        font: ada.compliant ? font : boldFont,
        color: ada.compliant ? rgb(0, 0, 0) : rgb(1, 0, 0),
      });
      yPosition -= 15;

      if (ada.violations.length > 0) {
        page.drawText(`Violations: ${ada.violations.length}`, {
          x: 70,
          y: yPosition,
          size: 10,
          font,
        });
        yPosition -= 15;
      }
    }

    if (design.compliance.safety) {
      const safety = design.compliance.safety;
      page.drawText(`Safety Compliance (ASME A17.1): ${safety.compliant ? 'Compliant' : 'Non-Compliant'}`, {
        x: 70,
        y: yPosition,
        size: 10,
        font: safety.compliant ? font : boldFont,
        color: safety.compliant ? rgb(0, 0, 0) : rgb(1, 0, 0),
      });
      yPosition -= 15;
    }
  }

  // Footer
  const footerY = 30;
  page.drawText(`Generated: ${new Date().toLocaleString()}`, {
    x: 50,
    y: footerY,
    size: 8,
    font,
    color: rgb(0.5, 0.5, 0.5),
  });

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}


