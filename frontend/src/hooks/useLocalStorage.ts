import { useState, useEffect } from 'react';
import { saveToStorage, loadFromStorage } from '../utils/storage';

/**
 * Custom hook for local storage
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = loadFromStorage<T>(key);
      return item !== null ? item : initialValue;
    } catch (error) {
      console.error('Error loading from storage:', error);
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      saveToStorage(key, value);
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  };

  return [storedValue, setValue];
}

