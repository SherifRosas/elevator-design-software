/**
 * Error Handling Utilities
 */

/**
 * Extract error message from API error
 */
export function getErrorMessage(error: any): string {
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected error occurred';
}

/**
 * Check if error is network error
 */
export function isNetworkError(error: any): boolean {
  return !error.response && error.message?.includes('Network');
}

/**
 * Check if error is timeout
 */
export function isTimeoutError(error: any): boolean {
  return error.code === 'ECONNABORTED' || error.message?.includes('timeout');
}

/**
 * Format error for display
 */
export function formatError(error: any): string {
  if (isNetworkError(error)) {
    return 'Network error. Please check your connection.';
  }
  if (isTimeoutError(error)) {
    return 'Request timed out. Please try again.';
  }
  return getErrorMessage(error);
}

