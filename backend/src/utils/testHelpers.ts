/**
 * Test Helper Utilities
 * For validation and testing against Excel tools
 */

import { RTTParameters, RTTResult } from '@elevator-design/shared';
import { calculateRTT } from '../services/rttCalculationService';

/**
 * Test case for RTT calculation validation
 */
export interface RTTCalculationTestCase {
  name: string;
  params: RTTParameters;
  expectedRTT: number; // Expected RTT in seconds
  tolerance: number; // Acceptable difference in seconds
}

/**
 * Validate RTT calculation against expected result
 */
export function validateRTTCalculation(testCase: RTTCalculationTestCase): {
  passed: boolean;
  actual: number;
  expected: number;
  difference: number;
  percentageError: number;
} {
  const result = calculateRTT(testCase.params);
  const difference = Math.abs(result.roundTripTime - testCase.expectedRTT);
  const percentageError = (difference / testCase.expectedRTT) * 100;

  return {
    passed: difference <= testCase.tolerance,
    actual: result.roundTripTime,
    expected: testCase.expectedRTT,
    difference,
    percentageError,
  };
}

/**
 * Sample test cases based on common scenarios
 */
export const sampleTestCases: RTTCalculationTestCase[] = [
  {
    name: "Small Office Building - 5 floors",
    params: {
      numberOfFloors: 5,
      interfloorDistance: 12,
      buildingType: "office",
      ratedSpeed: 200,
      carCapacity: 13,
      doorType: "center-opening",
      doorWidth: 42,
      buildingPopulation: 200,
      arrivalRate: 15,
    },
    expectedRTT: 120,
    tolerance: 10,
  },
  {
    name: "Mid-Rise Office - 10 floors",
    params: {
      numberOfFloors: 10,
      interfloorDistance: 12,
      buildingType: "office",
      ratedSpeed: 350,
      carCapacity: 17,
      doorType: "center-opening",
      doorWidth: 48,
      buildingPopulation: 500,
      arrivalRate: 15,
    },
    expectedRTT: 180,
    tolerance: 15,
  },
];

/**
 * Run all test cases
 */
export function runValidationTests(): {
  total: number;
  passed: number;
  failed: number;
  results: Array<{
    testCase: string;
    passed: boolean;
    details: any;
  }>;
} {
  const results = sampleTestCases.map(testCase => ({
    testCase: testCase.name,
    passed: validateRTTCalculation(testCase).passed,
    details: validateRTTCalculation(testCase),
  }));

  const passed = results.filter(r => r.passed).length;
  const failed = results.length - passed;

  return {
    total: results.length,
    passed,
    failed,
    results,
  };
}

