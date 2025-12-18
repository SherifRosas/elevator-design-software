import { useState, useCallback } from 'react';
import { ElevatorModel, ProductSelectionCriteria } from '@elevator-design/shared';
import { productsAPI } from '../services/api';

export function useProducts() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<ElevatorModel[]>([]);

  const search = useCallback(async (criteria: ProductSelectionCriteria) => {
    setLoading(true);
    setError(null);
    try {
      const response = await productsAPI.search(criteria);
      setProducts(response.data);
      return response.data;
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || 'Failed to search products';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const getAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await productsAPI.getAll();
      setProducts(response.data);
      return response.data;
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || 'Failed to get products';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const getById = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await productsAPI.getById(id);
      return response.data;
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || 'Failed to get product';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    search,
    getAll,
    getById,
    loading,
    error,
    products,
    clearError: () => setError(null),
  };
}

