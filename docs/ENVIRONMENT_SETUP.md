# Environment Setup Guide

## Overview

This guide explains how to set up environment variables for the Elevator Design Software.

## Backend Environment Variables

Copy `backend/.env.example` to `backend/.env` and configure the following:

### Required Variables

```bash
# Server
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=elevator_design
DB_USER=postgres
DB_PASSWORD=postgres
```

### Optional Variables

```bash
# Redis (for caching)
REDIS_ENABLED=false
REDIS_HOST=localhost
REDIS_PORT=6379

# Email (for future features)
EMAIL_SERVICE=sendgrid
EMAIL_API_KEY=your-api-key

# Analytics
ANALYTICS_ENABLED=false
```

## Frontend Environment Variables

Copy `frontend/.env.example` to `frontend/.env` and configure:

```bash
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=Elevator Design Software
```

## Production Environment

For production, ensure:

1. **Security**:
   - Change all default secrets
   - Use strong passwords
   - Enable SSL for database connections
   - Set `NODE_ENV=production`

2. **Database**:
   - Use production database credentials
   - Enable SSL connections
   - Configure connection pooling

3. **CORS**:
   - Set `CORS_ORIGIN` to your production domain
   - Remove wildcard origins

4. **Redis**:
   - Enable Redis for caching
   - Use production Redis instance

5. **Logging**:
   - Set appropriate log levels
   - Configure log rotation

## Docker Environment

When using Docker, environment variables can be set in:
- `docker-compose.yml` (for development)
- Docker secrets (for production)
- Environment files mounted as volumes

## Environment-Specific Configurations

### Development
- `NODE_ENV=development`
- Debug logging enabled
- Test endpoints available
- Hot reload enabled

### Staging
- `NODE_ENV=staging`
- Production-like settings
- Test data allowed
- Monitoring enabled

### Production
- `NODE_ENV=production`
- Error logging only
- Test endpoints disabled
- Full monitoring
- Rate limiting enabled

## Security Best Practices

1. **Never commit `.env` files** - They're in `.gitignore`
2. **Use different secrets** for each environment
3. **Rotate secrets** regularly
4. **Use secret management** services (AWS Secrets Manager, Azure Key Vault, etc.)
5. **Limit access** to environment files

## Troubleshooting

### Database Connection Issues
- Verify database is running
- Check credentials
- Ensure database exists
- Check firewall rules

### CORS Errors
- Verify `CORS_ORIGIN` matches frontend URL
- Check browser console for exact error
- Ensure backend is running

### Redis Connection Issues
- Verify Redis is running (if enabled)
- Check `REDIS_ENABLED` setting
- Application will work without Redis (caching disabled)

## Quick Setup

```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your values

# Frontend
cd frontend
cp .env.example .env
# Edit .env with your values
```

