/**
 * Frontend Application Configuration
 */

export const config = {
  api: {
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
    timeout: 30000, // 30 seconds
  },
  
  app: {
    name: 'Elevator Design Software',
    version: '1.0.0',
  },
  
  features: {
    enable3D: true,
    enableBIMExport: true,
    enableReportGeneration: true,
  },
};

