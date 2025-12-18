import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';
import { logger } from './utils/logger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Health check
import healthRoutes from './routes/health';
app.use('/health', healthRoutes);

// Routes
import trafficRoutes from './routes/traffic';
import productRoutes from './routes/products';
import complianceRoutes from './routes/compliance';
import reportRoutes from './routes/reports';
import bimRoutes from './routes/bim';
import designRoutes from './routes/designs';
import validationRoutes from './routes/validation';
import exampleRoutes from './routes/examples';
import testRoutes from './routes/test';
import { rateLimiter } from './utils/rateLimiter';
import { initializeCache } from './services/cacheService';

// Initialize cache
initializeCache().catch(console.error);

app.use('/api/traffic', rateLimiter(200, 15 * 60 * 1000), trafficRoutes);
app.use('/api/products', rateLimiter(200, 15 * 60 * 1000), productRoutes);
app.use('/api/compliance', rateLimiter(100, 15 * 60 * 1000), complianceRoutes);
app.use('/api/reports', rateLimiter(50, 15 * 60 * 1000), reportRoutes);
app.use('/api/bim', rateLimiter(50, 15 * 60 * 1000), bimRoutes);
app.use('/api/designs', rateLimiter(200, 15 * 60 * 1000), designRoutes);
app.use('/api/validation', rateLimiter(200, 15 * 60 * 1000), validationRoutes);
app.use('/api/examples', rateLimiter(100, 15 * 60 * 1000), exampleRoutes);
if (process.env.NODE_ENV !== 'production') {
  app.use('/api/test', testRoutes);
}

// Error handling middleware (must be last)
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
  logger.info(`API available at http://localhost:${PORT}/api`);
});

