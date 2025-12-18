import { useState, useCallback } from 'react';
import { BuildingParameters, TrafficAnalysisResult } from '@elevator-design/shared';
import { trafficAPI } from '../services/api';

export function useTrafficAnalysis() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrafficAnalysisResult | null>(null);

  const analyze = useCallback(async (
    buildingParams: BuildingParameters,
    elevatorParams: {
      ratedSpeed: number;
      carCapacity: number;
      doorType: 'single-slide' | 'center-opening' | 'two-speed' | 'side-opening';
      doorWidth: number;
    },
    numberOfElevators: number = 1
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await trafficAPI.analyze({
        buildingParams,
        elevatorParams,
        numberOfElevators,
      });
      setResult(response.data);
      return response.data;
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || 'Failed to perform traffic analysis';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const optimize = useCallback(async (
    buildingParams: BuildingParameters,
    elevatorParams: {
      ratedSpeed: number;
      carCapacity: number;
      doorType: 'single-slide' | 'center-opening' | 'two-speed' | 'side-opening';
      doorWidth: number;
    },
    targetInterval: number = 30,
    targetWaitingTime: number = 25
  ) => {
    setLoading(true);
    setError(null);
    try {
      const response = await trafficAPI.optimize({
        buildingParams,
        elevatorParams,
        targetInterval,
        targetWaitingTime,
      });
      return response.data;
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || 'Failed to optimize';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    analyze,
    optimize,
    loading,
    error,
    result,
    clearError: () => setError(null),
    clearResult: () => setResult(null),
  };
}

