/**
 * RTT (Round Trip Time) Calculation Service
 * Based on formulas from electrical-knowhow.com
 * Formula: RTT = 2Htv + (S+1)ts + 2Ptp
 */

import {
  RTTParameters,
  RTTResult,
  BuildingType,
  DoorType,
} from '@elevator-design/shared';

/**
 * Calculate single floor transit time (tv)
 * tv = df/v where df is interfloor distance and v is rated speed
 */
function calculateSingleFloorTransitTime(
  interfloorDistance: number, // in feet
  ratedSpeed: number // in fpm (feet per minute)
): number {
  if (ratedSpeed === 0) return 0;
  // Convert fpm to fps (feet per second) and calculate time
  const speedFps = ratedSpeed / 60; // feet per second
  return interfloorDistance / speedFps; // seconds
}

/**
 * Calculate average number of stops (S)
 * S = N * (1 - ((N - 1)/N)^P)
 * Where N is number of floors above ground, P is passengers per trip
 */
function calculateAverageStops(
  numberOfFloors: number,
  passengersPerTrip: number
): number {
  if (numberOfFloors <= 1 || passengersPerTrip === 0) return 1;
  const n = numberOfFloors - 1; // Floors above ground
  const p = passengersPerTrip;
  return n * (1 - Math.pow((n - 1) / n, p));
}

/**
 * Calculate average highest reversal floor (H)
 * Based on probabilistic distribution of passenger destinations
 */
function calculateHighestReversalFloor(
  numberOfFloors: number,
  passengersPerTrip: number
): number {
  if (numberOfFloors <= 1) return 1;
  const n = numberOfFloors - 1;
  const p = passengersPerTrip;
  
  // Simplified calculation: H ≈ n * (1 - (1 - 1/n)^p)
  // More accurate: iterative calculation considering probability distribution
  let h = 0;
  for (let i = 1; i <= n; i++) {
    const probNotStopping = Math.pow((n - i) / n, p);
    h += (1 - probNotStopping);
  }
  return Math.max(1, Math.round(h * 10) / 10); // Round to 1 decimal
}

/**
 * Get door operating times based on door type
 * Based on standard industry values
 */
function getDoorOperatingTimes(doorType: DoorType): {
  openingTime: number; // to in seconds
  closingTime: number; // tc in seconds
} {
  // Standard door operating times (seconds)
  const times: Record<DoorType, { openingTime: number; closingTime: number }> = {
    'single-slide': { openingTime: 2.0, closingTime: 2.5 },
    'center-opening': { openingTime: 1.5, closingTime: 2.0 },
    'two-speed': { openingTime: 2.0, closingTime: 2.5 },
    'side-opening': { openingTime: 2.0, closingTime: 2.5 },
  };
  return times[doorType] || times['single-slide'];
}

/**
 * Calculate single floor flight time (tf(1))
 * Time from doors locked to level at next floor
 * Depends on speed, acceleration, and deceleration
 */
function calculateSingleFloorFlightTime(
  interfloorDistance: number, // feet
  ratedSpeed: number // fpm
): number {
  if (ratedSpeed === 0) return 0;
  
  const speedFps = ratedSpeed / 60; // feet per second
  const distance = interfloorDistance; // feet
  
  // For short distances, may not reach rated speed
  // Simplified: assume constant acceleration/deceleration
  // Typical acceleration: 2-4 ft/s², deceleration: 2-4 ft/s²
  const acceleration = 3.0; // ft/s² (typical)
  const deceleration = 3.0; // ft/s² (typical)
  
  // Time to accelerate to rated speed
  const timeToSpeed = speedFps / acceleration;
  const distanceToSpeed = 0.5 * acceleration * timeToSpeed * timeToSpeed;
  
  // If distance is short, may not reach rated speed
  if (distanceToSpeed * 2 > distance) {
    // Short distance: accelerate and decelerate without constant speed phase
    const timeToMidpoint = Math.sqrt(distance / acceleration);
    return timeToMidpoint * 2; // Total time
  } else {
    // Long distance: accelerate, constant speed, decelerate
    const constantSpeedDistance = distance - (distanceToSpeed * 2);
    const constantSpeedTime = constantSpeedDistance / speedFps;
    return timeToSpeed * 2 + constantSpeedTime;
  }
}

/**
 * Calculate stopping time (ts)
 * ts = tf(1) + tc + to - tv
 */
function calculateStoppingTime(
  singleFloorFlightTime: number,
  doorClosingTime: number,
  doorOpeningTime: number,
  singleFloorTransitTime: number
): number {
  return singleFloorFlightTime + doorClosingTime + doorOpeningTime - singleFloorTransitTime;
}

/**
 * Calculate passenger transfer time (tp)
 * Based on door width and building type
 * Standard: 1.2s for door width <= 1.0m, 1.75s for residential (ISO 4190/6)
 */
function calculatePassengerTransferTime(
  doorWidth: number, // inches
  buildingType: BuildingType
): number {
  const doorWidthMeters = doorWidth * 0.0254; // Convert inches to meters
  
  // For residential buildings, ISO 4190/6 considers 1.75s suitable
  if (buildingType === 'residential') {
    return 1.75;
  }
  
  // For door widths <= 1.0m (39.37 inches), assume single file: 1.2s
  if (doorWidthMeters <= 1.0) {
    return 1.2;
  }
  
  // For wider doors, first 6 passengers in single file, remainder in double file
  // Average: slightly less than 1.2s per passenger
  return 1.1;
}

/**
 * Calculate average number of passengers per trip (P)
 * Based on building population, arrival rate, and car capacity
 */
function calculateAveragePassengersPerTrip(
  buildingPopulation: number,
  arrivalRate: number, // percentage
  carCapacity: number,
  numberOfElevators: number
): number {
  // Calculate passengers arriving in 5-minute peak period
  const effectivePopulation = buildingPopulation * 0.85; // 85% effective population
  const passengersIn5Min = (effectivePopulation * arrivalRate) / 100;
  
  // Distribute across elevators
  const passengersPerElevator = passengersIn5Min / numberOfElevators;
  
  // Average passengers per trip (typically 80% of car capacity during peak)
  const averageLoadFactor = 0.8;
  const averagePassengers = Math.min(
    carCapacity * averageLoadFactor,
    passengersPerElevator / 10 // Assuming ~10 trips per 5 minutes
  );
  
  return Math.max(1, Math.round(averagePassengers * 10) / 10);
}

/**
 * Get arrival rate based on building type
 * From Table-1 in electrical-knowhow.com
 */
function getArrivalRateByBuildingType(buildingType: BuildingType): number {
  const rates: Record<BuildingType, number> = {
    'office': 15, // Regular office, can be 11-17% for prestige
    'residential': 6, // Flats, 5-7%
    'hotel': 12, // 10-15%
    'hospital': 9, // 8-10%
    'school': 20, // 15-25%
    'shopping-center': 15,
    'mixed-use': 12,
  };
  return rates[buildingType] || 12;
}

/**
 * Main RTT calculation function
 */
export function calculateRTT(
  params: RTTParameters,
  numberOfElevators: number = 1
): RTTResult {
  const {
    numberOfFloors,
    interfloorDistance,
    buildingType,
    ratedSpeed,
    carCapacity,
    doorType,
    doorWidth,
    buildingPopulation,
    effectivePopulation,
    arrivalRate,
  } = params;

  // Get arrival rate if not provided
  const actualArrivalRate = arrivalRate || getArrivalRateByBuildingType(buildingType);
  const actualEffectivePopulation = effectivePopulation || buildingPopulation * 0.85;

  // Calculate intermediate values
  const tv = calculateSingleFloorTransitTime(interfloorDistance, ratedSpeed);
  const doorTimes = getDoorOperatingTimes(doorType);
  const tf1 = calculateSingleFloorFlightTime(interfloorDistance, ratedSpeed);
  const ts = calculateStoppingTime(tf1, doorTimes.closingTime, doorTimes.openingTime, tv);
  const tp = calculatePassengerTransferTime(doorWidth, buildingType);

  // Calculate average passengers per trip
  const P = calculateAveragePassengersPerTrip(
    buildingPopulation,
    actualArrivalRate,
    carCapacity,
    numberOfElevators
  );

  // Calculate average number of stops
  const S = calculateAverageStops(numberOfFloors - 1, P); // Floors above ground

  // Calculate highest reversal floor
  const H = calculateHighestReversalFloor(numberOfFloors - 1, P);

  // Calculate RTT using formula: RTT = 2Htv + (S+1)ts + 2Ptp
  const rtt = 2 * H * tv + (S + 1) * ts + 2 * P * tp;

  // Calculate handling capacity
  // HC = (300 * P * N_elev) / RTT, where 300 = 5 minutes in seconds
  const handlingCapacity = (300 * P * numberOfElevators) / rtt;

  // Calculate interval (time between car arrivals)
  const interval = rtt / numberOfElevators;

  // Estimate waiting time (typically 60-70% of interval)
  const waitingTime = interval * 0.65;

  // Determine number of elevators required
  // Target handling capacity: 10-15% of building population for offices
  const targetHandlingCapacity = (actualEffectivePopulation * actualArrivalRate) / 100;
  const requiredElevators = Math.ceil((targetHandlingCapacity * rtt) / (300 * P));

  // Assess quality of service
  let qualityOfService: 'excellent' | 'good' | 'acceptable' | 'poor';
  if (interval <= 20 && waitingTime <= 15) {
    qualityOfService = 'excellent';
  } else if (interval <= 30 && waitingTime <= 25) {
    qualityOfService = 'good';
  } else if (interval <= 40 && waitingTime <= 35) {
    qualityOfService = 'acceptable';
  } else {
    qualityOfService = 'poor';
  }

  return {
    roundTripTime: Math.round(rtt * 100) / 100,
    averagePassengersPerTrip: Math.round(P * 100) / 100,
    averageStops: Math.round(S * 100) / 100,
    highestReversalFloor: Math.round(H * 100) / 100,
    handlingCapacity: Math.round(handlingCapacity * 100) / 100,
    interval: Math.round(interval * 100) / 100,
    numberOfElevatorsRequired: requiredElevators,
    waitingTime: Math.round(waitingTime * 100) / 100,
    qualityOfService,
  };
}

/**
 * Optimize number of elevators to meet target performance
 */
export function optimizeElevatorCount(
  params: RTTParameters,
  targetInterval: number = 30, // seconds
  targetWaitingTime: number = 25 // seconds
): {
  recommendedCount: number;
  results: RTTResult[];
} {
  const results: RTTResult[] = [];
  let count = 1;
  let bestResult: RTTResult | null = null;

  // Try different numbers of elevators
  while (count <= 20) {
    const result = calculateRTT(params, count);
    results.push(result);

    // Check if this meets targets
    if (result.interval <= targetInterval && result.waitingTime <= targetWaitingTime) {
      if (!bestResult || result.interval < bestResult.interval) {
        bestResult = result;
      }
    }

    // If we've exceeded targets significantly, we can stop
    if (result.interval < targetInterval * 0.7) {
      break;
    }

    count++;
  }

  return {
    recommendedCount: bestResult?.numberOfElevatorsRequired || results[0].numberOfElevatorsRequired,
    results,
  };
}


