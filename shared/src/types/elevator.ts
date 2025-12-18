/**
 * Core TypeScript type definitions for Elevator Design Software
 * Shared between frontend and backend
 */

// ============================================================================
// Building and Traffic Types
// ============================================================================

export type BuildingType = 
  | 'office'
  | 'residential'
  | 'hotel'
  | 'hospital'
  | 'school'
  | 'shopping-center'
  | 'mixed-use';

export type TrafficPattern = 
  | 'up-peak'
  | 'down-peak'
  | 'two-way'
  | 'interfloor'
  | 'batch-arrival';

export interface BuildingParameters {
  buildingType: BuildingType;
  numberOfFloors: number;
  interfloorDistance: number; // in feet
  buildingPopulation: number;
  effectivePopulation?: number; // 80-90% of total
  peakPeriodDuration?: number; // minutes, default 5
  trafficPattern: TrafficPattern;
  arrivalRate?: number; // percentage of effective population
}

// ============================================================================
// Elevator Types and Specifications
// ============================================================================

export type ElevatorType = 
  | 'hydraulic'
  | 'geared-traction'
  | 'gearless-traction'
  | 'mrl';

export type DoorType = 
  | 'single-slide'
  | 'center-opening'
  | 'two-speed'
  | 'side-opening';

export interface DimensionRange {
  min: number;
  max?: number;
  unit: 'inches' | 'mm' | 'meters' | 'feet';
  notes?: string;
}

export interface ElevatorDimensions {
  hoistway: {
    width: DimensionRange; // A dimension
    depth: DimensionRange; // B dimension
    seismicVariations?: {
      width: DimensionRange;
      depth: DimensionRange;
    };
  };
  car: {
    width: DimensionRange; // C dimension
    depth: DimensionRange; // D dimension
  };
  door: {
    width: number[]; // E dimension options (inches)
    height: number; // G dimension (inches)
    types: DoorType[];
  };
  pit: {
    depth: DimensionRange; // I dimension
    ebdDepth?: number; // Emergency Battery Device depth
  };
  overhead: {
    clearance: DimensionRange; // H dimension
    bySpeed?: Record<number, number>; // Clearance by speed
  };
}

export interface PerformanceSpecs {
  capacity: {
    min: number; // lbs or kg
    max: number;
    passengerEquivalents?: number[];
  };
  speed: {
    min: number; // fpm or m/s
    max: number;
    options: number[];
  };
  travel: {
    maxHeight: number; // feet or meters
    maxStops: number;
  };
}

export interface TechnicalSpecs {
  driveSystem: string;
  suspensionMedia: 'steel-rope' | 'coated-belt' | 'belt';
  controlSystem?: string;
  motorType: string;
  regenerativeDrive?: boolean;
  energyEfficiency?: 'A' | 'B' | 'C' | 'D' | 'E';
}

// ============================================================================
// Manufacturer and Product Types
// ============================================================================

export interface Manufacturer {
  id: string;
  name: string;
  website: string;
  brochureLibraryUrl: string;
  planningToolsUrl?: string;
  bimToolsUrl?: string;
}

export interface ElevatorModel {
  id: string;
  manufacturerId: string;
  series: string; // e.g., "MonoSpace 500 DX", "Gen3", "3300 MRL"
  modelName: string;
  type: ElevatorType;
  brochureUrl?: string;
  brochureVersion?: string;
  lastUpdated?: Date;
  dimensions: ElevatorDimensions;
  performance: PerformanceSpecs;
  technical: TechnicalSpecs;
  features: {
    standard: string[];
    optional: string[];
    safety: string[];
    accessibility: {
      adaCompliant: boolean;
      features: string[];
    };
  };
  compliance: {
    standards: string[]; // e.g., ["ASME A17.1", "EN 81-20/50"]
    seismic: boolean;
    fireRated: boolean;
  };
  applications: {
    buildingTypes: BuildingType[];
    heightRange: {
      min: number; // stories
      max: number;
    };
    suitableFor: string[];
  };
}

export interface ProductSelectionCriteria {
  buildingType: BuildingType;
  numberOfFloors: number;
  requiredCapacity: number; // passengers or lbs
  requiredSpeed: number; // fpm or m/s
  availableSpace?: {
    hoistwayWidth?: number;
    hoistwayDepth?: number;
    pitDepth?: number;
    overheadClearance?: number;
  };
  budget?: 'low' | 'medium' | 'high';
  preferences?: {
    manufacturer?: string[];
    mrlRequired?: boolean;
    regenerativeDrive?: boolean;
    specificFeatures?: string[];
  };
}

// ============================================================================
// Traffic Analysis Types
// ============================================================================

export interface RTTParameters {
  // Building parameters
  numberOfFloors: number;
  interfloorDistance: number; // df in feet
  buildingType: BuildingType;
  
  // Elevator parameters
  ratedSpeed: number; // v in fpm
  carCapacity: number; // passengers
  doorType: DoorType;
  doorWidth: number; // inches
  
  // Traffic parameters
  buildingPopulation: number;
  effectivePopulation?: number;
  arrivalRate?: number; // % from Table-1
}

export interface RTTResult {
  roundTripTime: number; // seconds
  averagePassengersPerTrip: number; // P
  averageStops: number; // S
  highestReversalFloor: number; // H
  handlingCapacity: number; // passengers per 5 minutes
  interval: number; // seconds
  numberOfElevatorsRequired: number;
  waitingTime: number; // seconds
  qualityOfService: 'excellent' | 'good' | 'acceptable' | 'poor';
}

export interface TrafficAnalysisResult extends RTTResult {
  buildingParameters: BuildingParameters;
  analysisData: {
    singleFloorTransitTime: number; // tv
    stoppingTime: number; // ts
    passengerTransferTime: number; // tp
    doorOperatingTime: number; // td
    calculations: {
      rttFormula: string;
      intermediateValues: Record<string, number>;
    };
  };
}

// ============================================================================
// Compliance Types
// ============================================================================

export interface ADADimensions {
  minimumDoorWidth: number; // 36 inches
  minimumCarDepth: number; // 51 inches
  minimumCarWidth: number; // 68 inches
  minimumCarWidthCenterDoor: number; // 80 inches
}

export interface ADARequirements {
  dimensions: ADADimensions;
  controls: {
    buttonHeight: number; // 42 inches above floor
    buttonDiameter: number; // 0.75 inches minimum
    buttonIllumination: 'always-on';
  };
  doors: {
    openTime: number; // 3 seconds minimum
    reopening: 'automatic';
    selfLeveling: boolean;
  };
  communication: {
    hallLanterns: {
      visual: boolean;
      audible: boolean;
      signals: {
        up: number; // one beep
        down: number; // two beeps
      };
    };
    emergencyCommunication: {
      twoWay: boolean;
      tactile: boolean;
      visual: boolean;
      accessible: boolean;
    };
  };
  floor: {
    stable: boolean;
    firm: boolean;
    slipResistant: boolean;
    carpetAttachment?: 'firmly-attached';
  };
  handrails: {
    height: number; // 30 inches
  };
  braille: {
    entranceJams: boolean;
    hallStations: boolean;
  };
}

export interface ComplianceViolation {
  type: 'ada' | 'asme-a17.1' | 'local-code';
  severity: 'error' | 'warning' | 'info';
  code?: string;
  description: string;
  affectedComponent: string;
  recommendation: string;
}

export interface ComplianceResult {
  compliant: boolean;
  violations: ComplianceViolation[];
  recommendations: string[];
  checkedAt: Date;
}

// ============================================================================
// Design Types
// ============================================================================

export interface ElevatorDesign {
  id?: string;
  name: string;
  buildingParameters: BuildingParameters;
  selectedModel?: ElevatorModel;
  customSpecifications?: {
    dimensions?: Partial<ElevatorDimensions>;
    performance?: Partial<PerformanceSpecs>;
    technical?: Partial<TechnicalSpecs>;
  };
  trafficAnalysis?: TrafficAnalysisResult;
  compliance?: {
    ada?: ComplianceResult;
    safety?: ComplianceResult;
  };
  aesthetics?: AestheticDesign;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AestheticDesign {
  interior: {
    walls: MaterialSelection;
    ceiling: MaterialSelection;
    floor: MaterialSelection;
  };
  lighting: {
    type: 'led' | 'fluorescent' | 'incandescent';
    colorTemperature: 'warm' | 'neutral' | 'cool';
    intensity: number; // lumens
    fixtures: LightingFixture[];
  };
  mirrors: {
    enabled: boolean;
    type: 'full-height' | 'partial';
    placement: 'back-wall' | 'side-walls' | 'both';
  };
  controlPanel: {
    style: string;
    material: 'stainless-steel' | 'glass' | 'plastic';
    illumination: 'led-backlight' | 'halo' | 'none';
  };
  floorIndicator: {
    displayType: 'lcd' | 'led-segment' | 'dot-matrix';
    information: string[];
  };
}

export interface MaterialSelection {
  material: string; // e.g., 'stainless-steel', 'glass', 'laminate', 'wood-veneer'
  finish?: string;
  color?: string;
  durability?: string;
  maintenanceRequirements?: string;
}

export interface LightingFixture {
  type: 'recessed' | 'surface-mounted' | 'cove';
  position: string;
  intensity: number;
}

// ============================================================================
// Output and Reporting Types
// ============================================================================

export interface DesignReport {
  design: ElevatorDesign;
  summary: {
    buildingType: BuildingType;
    numberOfElevators: number;
    elevatorType: ElevatorType;
    totalCapacity: number;
    averageSpeed: number;
  };
  trafficAnalysis: TrafficAnalysisResult;
  compliance: {
    ada: ComplianceResult;
    safety: ComplianceResult;
  };
  specifications: {
    dimensions: ElevatorDimensions;
    performance: PerformanceSpecs;
    technical: TechnicalSpecs;
  };
  aesthetics?: AestheticDesign;
  generatedAt: Date;
}

export interface TechnicalDrawing {
  type: 'hoistway-plan' | 'hoistway-section' | 'door-detail';
  format: 'dwg' | 'pdf' | 'svg';
  data: Buffer | string;
}

export interface BIMExport {
  format: 'ifc' | 'rvt';
  data: Buffer;
  metadata: {
    modelId: string;
    manufacturer: string;
    series: string;
    parameters: Record<string, any>;
  };
}


