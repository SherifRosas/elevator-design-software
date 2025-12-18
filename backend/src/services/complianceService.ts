/**
 * Compliance Service
 * Checks ADA and safety code compliance
 */

import {
  ComplianceResult,
  ComplianceViolation,
  ADARequirements,
  ElevatorDesign,
  ElevatorDimensions,
  DoorType,
} from '@elevator-design/shared';

/**
 * ADA Requirements constants
 * Based on Stanley Elevator guide and UpCodes ADA Standards
 */
const ADA_REQUIREMENTS: ADARequirements = {
  dimensions: {
    minimumDoorWidth: 36, // inches
    minimumCarDepth: 51, // inches
    minimumCarWidth: 68, // inches
    minimumCarWidthCenterDoor: 80, // inches
  },
  controls: {
    buttonHeight: 42, // inches above floor
    buttonDiameter: 0.75, // inches minimum
    buttonIllumination: 'always-on',
  },
  doors: {
    openTime: 3, // seconds minimum
    reopening: 'automatic',
    selfLeveling: true,
  },
  communication: {
    hallLanterns: {
      visual: true,
      audible: true,
      signals: {
        up: 1,
        down: 2,
      },
    },
    emergencyCommunication: {
      twoWay: true,
      tactile: true,
      visual: true,
      accessible: true,
    },
  },
  floor: {
    stable: true,
    firm: true,
    slipResistant: true,
    carpetAttachment: 'firmly-attached',
  },
  handrails: {
    height: 30, // inches
  },
  braille: {
    entranceJams: true,
    hallStations: true,
  },
};

/**
 * Check ADA compliance for elevator dimensions
 */
function checkADADimensions(
  dimensions: ElevatorDimensions,
  doorType: DoorType
): ComplianceViolation[] {
  const violations: ComplianceViolation[] = [];

  // Check door width
  const maxDoorWidth = Math.max(...dimensions.door.width);
  if (maxDoorWidth < ADA_REQUIREMENTS.dimensions.minimumDoorWidth) {
    violations.push({
      type: 'ada',
      severity: 'error',
      code: 'ADA 409.3',
      description: `Door width ${maxDoorWidth}" is below minimum requirement of ${ADA_REQUIREMENTS.dimensions.minimumDoorWidth}"`,
      affectedComponent: 'door',
      recommendation: `Increase door width to at least ${ADA_REQUIREMENTS.dimensions.minimumDoorWidth}"`,
    });
  }

  // Check car dimensions based on door type
  const carWidth = dimensions.car.width.max || dimensions.car.width.min;
  const carDepth = dimensions.car.depth.max || dimensions.car.depth.min;

  if (doorType === 'center-opening') {
    if (carWidth < ADA_REQUIREMENTS.dimensions.minimumCarWidthCenterDoor) {
      violations.push({
        type: 'ada',
        severity: 'error',
        code: 'ADA 409.3',
        description: `Car width ${carWidth}" is below minimum requirement of ${ADA_REQUIREMENTS.dimensions.minimumCarWidthCenterDoor}" for center-opening doors`,
        affectedComponent: 'car',
        recommendation: `Increase car width to at least ${ADA_REQUIREMENTS.dimensions.minimumCarWidthCenterDoor}" or use side-opening doors`,
      });
    }
  } else {
    if (carWidth < ADA_REQUIREMENTS.dimensions.minimumCarWidth) {
      violations.push({
        type: 'ada',
        severity: 'error',
        code: 'ADA 409.3',
        description: `Car width ${carWidth}" is below minimum requirement of ${ADA_REQUIREMENTS.dimensions.minimumCarWidth}"`,
        affectedComponent: 'car',
        recommendation: `Increase car width to at least ${ADA_REQUIREMENTS.dimensions.minimumCarWidth}"`,
      });
    }
  }

  if (carDepth < ADA_REQUIREMENTS.dimensions.minimumCarDepth) {
    violations.push({
      type: 'ada',
      severity: 'error',
      code: 'ADA 409.3',
      description: `Car depth ${carDepth}" is below minimum requirement of ${ADA_REQUIREMENTS.dimensions.minimumCarDepth}"`,
      affectedComponent: 'car',
      recommendation: `Increase car depth to at least ${ADA_REQUIREMENTS.dimensions.minimumCarDepth}"`,
    });
  }

  return violations;
}

/**
 * Check ADA compliance for control buttons
 */
function checkADAControls(design: ElevatorDesign): ComplianceViolation[] {
  const violations: ComplianceViolation[] = [];

  // Note: This would need actual control panel specifications
  // For now, we provide warnings about requirements
  violations.push({
    type: 'ada',
    severity: 'warning',
    code: 'ADA 409.3',
    description: 'Control buttons must be centered 42" above floor with minimum 0.75" diameter',
    affectedComponent: 'control-panel',
    recommendation: 'Ensure control panel design meets ADA button height and size requirements',
  });

  violations.push({
    type: 'ada',
    severity: 'warning',
    code: 'ADA 409.3',
    description: 'Control buttons must be illuminated at all times',
    affectedComponent: 'control-panel',
    recommendation: 'Specify illuminated buttons in control panel design',
  });

  return violations;
}

/**
 * Check ADA compliance for door operation
 */
function checkADADoorOperation(design: ElevatorDesign): ComplianceViolation[] {
  const violations: ComplianceViolation[] = [];

  violations.push({
    type: 'ada',
    severity: 'warning',
    code: 'ADA 409.3',
    description: 'Doors must remain open for minimum 3 seconds',
    affectedComponent: 'door-operation',
    recommendation: 'Configure door operation to meet minimum 3-second open time',
  });

  violations.push({
    type: 'ada',
    severity: 'warning',
    code: 'ADA 409.3',
    description: 'Doors must have automatic reopening feature when obstruction detected',
    affectedComponent: 'door-operation',
    recommendation: 'Ensure door system includes automatic reopening capability',
  });

  violations.push({
    type: 'ada',
    severity: 'warning',
    code: 'ADA 409.3',
    description: 'Elevator must be self-leveling',
    affectedComponent: 'elevator-operation',
    recommendation: 'Ensure elevator system includes self-leveling feature',
  });

  return violations;
}

/**
 * Check ADA compliance for communication systems
 */
function checkADACommunication(design: ElevatorDesign): ComplianceViolation[] {
  const violations: ComplianceViolation[] = [];

  violations.push({
    type: 'ada',
    severity: 'warning',
    code: 'ADA 409.3',
    description: 'Hall lanterns must provide visual and audible signals',
    affectedComponent: 'hall-lanterns',
    recommendation: 'Specify hall lanterns with visual and audible indicators (1 beep for up, 2 beeps for down)',
  });

  violations.push({
    type: 'ada',
    severity: 'warning',
    code: 'ADA 409.3',
    description: 'Emergency communication must be two-way, tactile, visual, and accessible to deaf and blind persons',
    affectedComponent: 'emergency-communication',
    recommendation: 'Specify emergency communication system meeting all ADA accessibility requirements',
  });

  return violations;
}

/**
 * Check ADA compliance for floor and handrails
 */
function checkADAFloorAndHandrails(design: ElevatorDesign): ComplianceViolation[] {
  const violations: ComplianceViolation[] = [];

  violations.push({
    type: 'ada',
    severity: 'info',
    code: 'ADA 409.3',
    description: 'Floor must be stable, firm, and slip-resistant',
    affectedComponent: 'floor',
    recommendation: 'Specify floor material that meets ADA requirements for stability and slip resistance',
  });

  violations.push({
    type: 'ada',
    severity: 'info',
    code: 'ADA 409.3',
    description: 'Handrails must be 30" high',
    affectedComponent: 'handrails',
    recommendation: 'Ensure handrail height is 30" above floor',
  });

  return violations;
}

/**
 * Check ADA compliance for braille requirements
 */
function checkADABraille(design: ElevatorDesign): ComplianceViolation[] {
  const violations: ComplianceViolation[] = [];

  violations.push({
    type: 'ada',
    severity: 'warning',
    code: 'ADA 409.3',
    description: 'Braille plates required on entrance jams and hall stations',
    affectedComponent: 'braille-plates',
    recommendation: 'Specify braille plates for all entrance jams and hall call stations',
  });

  return violations;
}

/**
 * Perform comprehensive ADA compliance check
 */
export function checkADACompliance(design: ElevatorDesign): ComplianceResult {
  const violations: ComplianceViolation[] = [];

  // Check dimensions if available
  if (design.selectedModel?.dimensions) {
    const doorType = design.selectedModel.dimensions.door.types[0] || 'single-slide';
    violations.push(...checkADADimensions(design.selectedModel.dimensions, doorType));
  } else if (design.customSpecifications?.dimensions) {
    // Use custom dimensions if available
    const doorType = design.customSpecifications.dimensions.door?.types?.[0] || 'single-slide';
    // Note: Would need to convert custom dimensions to full ElevatorDimensions
  }

  // Check other ADA requirements
  violations.push(...checkADAControls(design));
  violations.push(...checkADADoorOperation(design));
  violations.push(...checkADACommunication(design));
  violations.push(...checkADAFloorAndHandrails(design));
  violations.push(...checkADABraille(design));

  // Filter out info-level violations for compliance check
  const errorViolations = violations.filter(v => v.severity === 'error');
  const warningViolations = violations.filter(v => v.severity === 'warning');

  const compliant = errorViolations.length === 0;

  const recommendations = [
    ...errorViolations.map(v => v.recommendation),
    ...warningViolations.map(v => v.recommendation),
  ];

  return {
    compliant,
    violations,
    recommendations: [...new Set(recommendations)], // Remove duplicates
    checkedAt: new Date(),
  };
}

/**
 * Check ASME A17.1 safety code compliance
 */
export function checkSafetyCompliance(design: ElevatorDesign): ComplianceResult {
  const violations: ComplianceViolation[] = [];

  // Check for required safety features
  if (design.selectedModel) {
    const safetyFeatures = design.selectedModel.features.safety;
    const requiredFeatures = [
      'Overspeed governor',
      'Safety gear',
      'Emergency communication',
    ];

    for (const feature of requiredFeatures) {
      if (!safetyFeatures.some(f => f.toLowerCase().includes(feature.toLowerCase()))) {
        violations.push({
          type: 'asme-a17.1',
          severity: 'error',
          code: 'ASME A17.1',
          description: `Required safety feature missing: ${feature}`,
          affectedComponent: 'safety-features',
          recommendation: `Ensure ${feature} is included in elevator specification`,
        });
      }
    }
  }

  // Check hoistway dimensions meet minimum requirements
  if (design.selectedModel?.dimensions) {
    const { hoistway, pit, overhead } = design.selectedModel.dimensions;

    // Minimum hoistway width typically 60" for passenger elevators
    if (hoistway.width.min < 60) {
      violations.push({
        type: 'asme-a17.1',
        severity: 'warning',
        code: 'ASME A17.1',
        description: `Hoistway width ${hoistway.width.min}" may be below minimum requirements`,
        affectedComponent: 'hoistway',
        recommendation: 'Verify hoistway dimensions meet ASME A17.1 requirements for selected elevator',
      });
    }

    // Minimum pit depth typically 60" for most elevators
    if (pit.depth.min < 60) {
      violations.push({
        type: 'asme-a17.1',
        severity: 'warning',
        code: 'ASME A17.1',
        description: `Pit depth ${pit.depth.min}" may be below minimum requirements`,
        affectedComponent: 'pit',
        recommendation: 'Verify pit depth meets ASME A17.1 requirements for selected elevator',
      });
    }

    // Minimum overhead clearance typically 120" for low-speed elevators
    if (overhead.clearance.min < 120) {
      violations.push({
        type: 'asme-a17.1',
        severity: 'warning',
        code: 'ASME A17.1',
        description: `Overhead clearance ${overhead.clearance.min}" may be below minimum requirements`,
        affectedComponent: 'overhead',
        recommendation: 'Verify overhead clearance meets ASME A17.1 requirements for selected elevator',
      });
    }
  }

  const errorViolations = violations.filter(v => v.severity === 'error');
  const compliant = errorViolations.length === 0;

  const recommendations = violations.map(v => v.recommendation);

  return {
    compliant,
    violations,
    recommendations: [...new Set(recommendations)],
    checkedAt: new Date(),
  };
}

/**
 * Perform comprehensive compliance check (ADA + Safety)
 */
export function checkCompliance(design: ElevatorDesign): {
  ada: ComplianceResult;
  safety: ComplianceResult;
  overallCompliant: boolean;
} {
  const ada = checkADACompliance(design);
  const safety = checkSafetyCompliance(design);

  return {
    ada,
    safety,
    overallCompliant: ada.compliant && safety.compliant,
  };
}


