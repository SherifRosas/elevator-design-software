/**
 * Application Constants
 */

// Building type arrival rates (from electrical-knowhow.com Table-1)
export const ARRIVAL_RATES: Record<string, { min: number; max: number; interval: { min: number; max: number } }> = {
  office: { min: 11, max: 17, interval: { min: 20, max: 30 } },
  residential: { min: 5, max: 7, interval: { min: 40, max: 90 } },
  hotel: { min: 10, max: 15, interval: { min: 30, max: 50 } },
  hospital: { min: 8, max: 10, interval: { min: 30, max: 50 } },
  school: { min: 15, max: 25, interval: { min: 30, max: 50 } },
  'shopping-center': { min: 12, max: 18, interval: { min: 25, max: 40 } },
  'mixed-use': { min: 10, max: 15, interval: { min: 30, max: 45 } },
};

// Quality of service thresholds
export const QUALITY_THRESHOLDS = {
  excellent: { interval: 20, waitingTime: 15 },
  good: { interval: 30, waitingTime: 25 },
  acceptable: { interval: 40, waitingTime: 35 },
  poor: { interval: 50, waitingTime: 45 },
};

// ADA Requirements
export const ADA_MINIMUMS = {
  doorWidth: 36, // inches
  carDepth: 51, // inches
  carWidth: 68, // inches
  carWidthCenterDoor: 80, // inches
  buttonHeight: 42, // inches
  buttonDiameter: 0.75, // inches
  doorOpenTime: 3, // seconds
  handrailHeight: 30, // inches
};

// Standard door operating times (seconds)
export const DOOR_OPERATING_TIMES = {
  'single-slide': { opening: 2.0, closing: 2.5 },
  'center-opening': { opening: 1.5, closing: 2.0 },
  'two-speed': { opening: 2.0, closing: 2.5 },
  'side-opening': { opening: 2.0, closing: 2.5 },
};

// Passenger transfer times (seconds)
export const PASSENGER_TRANSFER_TIMES = {
  standard: 1.2,
  residential: 1.75, // ISO 4190/6
  wideDoor: 1.1, // For doors > 1.0m
};

// Elevator type recommendations by building height
export const ELEVATOR_TYPE_BY_HEIGHT = {
  hydraulic: { min: 2, max: 5 },
  'geared-traction': { min: 3, max: 20 },
  'gearless-traction': { min: 10, max: 100 },
  mrl: { min: 2, max: 25 },
};

// Default values
export const DEFAULTS = {
  interfloorDistance: 12, // feet
  peakPeriodDuration: 5, // minutes
  effectivePopulationFactor: 0.85, // 85% of total population
  averageLoadFactor: 0.8, // 80% of car capacity during peak
  waitingTimeFactor: 0.65, // 65% of interval
};

// Calculation constants
export const CALCULATION_CONSTANTS = {
  secondsIn5Minutes: 300,
  typicalAcceleration: 3.0, // ft/s²
  typicalDeceleration: 3.0, // ft/s²
  lbsPerPassenger: 150, // Approximate
};
