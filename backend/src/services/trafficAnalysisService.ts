/**
 * Comprehensive Traffic Analysis Service
 * Handles different traffic patterns and provides detailed analysis
 */

import {
  BuildingParameters,
  TrafficAnalysisResult,
  TrafficPattern,
  RTTParameters,
  RTTResult,
} from '@elevator-design/shared';
import { calculateRTT, optimizeElevatorCount } from './rttCalculationService';

/**
 * Perform comprehensive traffic analysis
 */
export function performTrafficAnalysis(
  buildingParams: BuildingParameters,
  elevatorParams: {
    ratedSpeed: number; // fpm
    carCapacity: number; // passengers
    doorType: 'single-slide' | 'center-opening' | 'two-speed' | 'side-opening';
    doorWidth: number; // inches
  },
  numberOfElevators: number = 1
): TrafficAnalysisResult {
  // Convert to RTT parameters
  const rttParams: RTTParameters = {
    numberOfFloors: buildingParams.numberOfFloors,
    interfloorDistance: buildingParams.interfloorDistance,
    buildingType: buildingParams.buildingType,
    ratedSpeed: elevatorParams.ratedSpeed,
    carCapacity: elevatorParams.carCapacity,
    doorType: elevatorParams.doorType,
    doorWidth: elevatorParams.doorWidth,
    buildingPopulation: buildingParams.buildingPopulation,
    effectivePopulation: buildingParams.effectivePopulation,
    arrivalRate: buildingParams.arrivalRate,
  };

  // Calculate RTT
  const rttResult = calculateRTT(rttParams, numberOfElevators);

  // Calculate additional intermediate values for detailed analysis
  const interfloorDistance = buildingParams.interfloorDistance;
  const ratedSpeed = elevatorParams.ratedSpeed;
  const speedFps = ratedSpeed / 60;
  const tv = interfloorDistance / speedFps; // Single floor transit time

  // Door operating times
  const doorTimes = getDoorOperatingTimes(elevatorParams.doorType);
  const tf1 = calculateSingleFloorFlightTime(interfloorDistance, ratedSpeed);
  const ts = tf1 + doorTimes.closingTime + doorTimes.openingTime - tv;
  const tp = calculatePassengerTransferTime(elevatorParams.doorWidth, buildingParams.buildingType);

  return {
    ...rttResult,
    buildingParameters: buildingParams,
    analysisData: {
      singleFloorTransitTime: Math.round(tv * 100) / 100,
      stoppingTime: Math.round(ts * 100) / 100,
      passengerTransferTime: Math.round(tp * 100) / 100,
      doorOperatingTime: Math.round((doorTimes.openingTime + doorTimes.closingTime) * 100) / 100,
      calculations: {
        rttFormula: 'RTT = 2Htv + (S+1)ts + 2Ptp',
        intermediateValues: {
          H: rttResult.highestReversalFloor,
          tv,
          S: rttResult.averageStops,
          ts,
          P: rttResult.averagePassengersPerTrip,
          tp,
        },
      },
    },
  };
}

/**
 * Analyze traffic for different patterns
 */
export function analyzeTrafficPattern(
  buildingParams: BuildingParameters,
  elevatorParams: {
    ratedSpeed: number;
    carCapacity: number;
    doorType: 'single-slide' | 'center-opening' | 'two-speed' | 'side-opening';
    doorWidth: number;
  },
  pattern: TrafficPattern
): TrafficAnalysisResult {
  // Adjust parameters based on traffic pattern
  let adjustedParams = { ...buildingParams };

  switch (pattern) {
    case 'up-peak':
      // Morning rush - high arrival rate at lobby
      adjustedParams.arrivalRate = adjustedParams.arrivalRate || getArrivalRateByBuildingType(adjustedParams.buildingType);
      break;
    case 'down-peak':
      // Evening rush - high departure rate
      adjustedParams.arrivalRate = (adjustedParams.arrivalRate || getArrivalRateByBuildingType(adjustedParams.buildingType)) * 0.8;
      break;
    case 'two-way':
      // Balanced traffic
      adjustedParams.arrivalRate = (adjustedParams.arrivalRate || getArrivalRateByBuildingType(adjustedParams.buildingType)) * 0.6;
      break;
    case 'interfloor':
      // Traffic between floors, not from lobby
      adjustedParams.arrivalRate = (adjustedParams.arrivalRate || getArrivalRateByBuildingType(adjustedParams.buildingType)) * 0.4;
      break;
    case 'batch-arrival':
      // Passengers arrive in batches
      adjustedParams.arrivalRate = (adjustedParams.arrivalRate || getArrivalRateByBuildingType(adjustedParams.buildingType)) * 1.2;
      break;
  }

  return performTrafficAnalysis(adjustedParams, elevatorParams);
}

/**
 * Optimize elevator system for given requirements
 */
export function optimizeElevatorSystem(
  buildingParams: BuildingParameters,
  elevatorParams: {
    ratedSpeed: number;
    carCapacity: number;
    doorType: 'single-slide' | 'center-opening' | 'two-speed' | 'side-opening';
    doorWidth: number;
  },
  targetInterval: number = 30,
  targetWaitingTime: number = 25
): {
  recommendedCount: number;
  analysis: TrafficAnalysisResult;
  alternatives: TrafficAnalysisResult[];
} {
  const rttParams: RTTParameters = {
    numberOfFloors: buildingParams.numberOfFloors,
    interfloorDistance: buildingParams.interfloorDistance,
    buildingType: buildingParams.buildingType,
    ratedSpeed: elevatorParams.ratedSpeed,
    carCapacity: elevatorParams.carCapacity,
    doorType: elevatorParams.doorType,
    doorWidth: elevatorParams.doorWidth,
    buildingPopulation: buildingParams.buildingPopulation,
    effectivePopulation: buildingParams.effectivePopulation,
    arrivalRate: buildingParams.arrivalRate,
  };

  const optimization = optimizeElevatorCount(rttParams, targetInterval, targetWaitingTime);
  const recommendedAnalysis = performTrafficAnalysis(buildingParams, elevatorParams, optimization.recommendedCount);

  // Generate alternatives (one less and one more elevator)
  const alternatives: TrafficAnalysisResult[] = [];
  if (optimization.recommendedCount > 1) {
    alternatives.push(performTrafficAnalysis(buildingParams, elevatorParams, optimization.recommendedCount - 1));
  }
  alternatives.push(performTrafficAnalysis(buildingParams, elevatorParams, optimization.recommendedCount + 1));

  return {
    recommendedCount: optimization.recommendedCount,
    analysis: recommendedAnalysis,
    alternatives,
  };
}

// Helper functions (same as in rttCalculationService)
function getDoorOperatingTimes(doorType: string): { openingTime: number; closingTime: number } {
  const times: Record<string, { openingTime: number; closingTime: number }> = {
    'single-slide': { openingTime: 2.0, closingTime: 2.5 },
    'center-opening': { openingTime: 1.5, closingTime: 2.0 },
    'two-speed': { openingTime: 2.0, closingTime: 2.5 },
    'side-opening': { openingTime: 2.0, closingTime: 2.5 },
  };
  return times[doorType] || times['single-slide'];
}

function calculateSingleFloorFlightTime(interfloorDistance: number, ratedSpeed: number): number {
  if (ratedSpeed === 0) return 0;
  const speedFps = ratedSpeed / 60;
  const distance = interfloorDistance;
  const acceleration = 3.0;
  const timeToSpeed = speedFps / acceleration;
  const distanceToSpeed = 0.5 * acceleration * timeToSpeed * timeToSpeed;
  
  if (distanceToSpeed * 2 > distance) {
    const timeToMidpoint = Math.sqrt(distance / acceleration);
    return timeToMidpoint * 2;
  } else {
    const constantSpeedDistance = distance - (distanceToSpeed * 2);
    const constantSpeedTime = constantSpeedDistance / speedFps;
    return timeToSpeed * 2 + constantSpeedTime;
  }
}

function calculatePassengerTransferTime(doorWidth: number, buildingType: string): number {
  const doorWidthMeters = doorWidth * 0.0254;
  if (buildingType === 'residential') {
    return 1.75;
  }
  if (doorWidthMeters <= 1.0) {
    return 1.2;
  }
  return 1.1;
}

function getArrivalRateByBuildingType(buildingType: string): number {
  const rates: Record<string, number> = {
    'office': 15,
    'residential': 6,
    'hotel': 12,
    'hospital': 9,
    'school': 20,
    'shopping-center': 15,
    'mixed-use': 12,
  };
  return rates[buildingType] || 12;
}


