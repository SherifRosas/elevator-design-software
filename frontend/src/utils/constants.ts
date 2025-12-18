/**
 * Frontend Constants
 */

export const BUILDING_TYPES = [
  { value: 'office', label: 'Office' },
  { value: 'residential', label: 'Residential' },
  { value: 'hotel', label: 'Hotel' },
  { value: 'hospital', label: 'Hospital' },
  { value: 'school', label: 'School' },
  { value: 'shopping-center', label: 'Shopping Center' },
  { value: 'mixed-use', label: 'Mixed Use' },
] as const;

export const TRAFFIC_PATTERNS = [
  { value: 'up-peak', label: 'Up-Peak' },
  { value: 'down-peak', label: 'Down-Peak' },
  { value: 'two-way', label: 'Two-Way' },
  { value: 'interfloor', label: 'Interfloor' },
  { value: 'batch-arrival', label: 'Batch Arrival' },
] as const;

export const DOOR_TYPES = [
  { value: 'single-slide', label: 'Single Slide' },
  { value: 'center-opening', label: 'Center Opening' },
  { value: 'two-speed', label: 'Two-Speed' },
  { value: 'side-opening', label: 'Side Opening' },
] as const;

export const ELEVATOR_TYPES = [
  { value: 'hydraulic', label: 'Hydraulic' },
  { value: 'geared-traction', label: 'Geared Traction' },
  { value: 'gearless-traction', label: 'Gearless Traction' },
  { value: 'mrl', label: 'Machine-Room-Less (MRL)' },
] as const;

export const QUALITY_LABELS = {
  excellent: { label: 'Excellent', color: 'success' },
  good: { label: 'Good', color: 'info' },
  acceptable: { label: 'Acceptable', color: 'warning' },
  poor: { label: 'Poor', color: 'error' },
} as const;

export const DEFAULT_VALUES = {
  interfloorDistance: 12,
  peakPeriodDuration: 5,
  ratedSpeed: 200,
  carCapacity: 13,
  doorWidth: 42,
  numberOfElevators: 2,
} as const;

