# Troubleshooting Guide

## Common Issues and Solutions

### Installation Issues

#### Node Modules Not Found
**Problem**: `Cannot find module` errors

**Solutions**:
1. Delete `node_modules` folders in all workspaces
2. Run `npm run install:all`
3. If using npm workspaces, ensure you're in the root directory

#### TypeScript Errors in Shared Package
**Problem**: Import errors from `@elevator-design/shared`

**Solutions**:
1. Build the shared package: `cd shared && npm run build`
2. Ensure shared package is built before building frontend/backend
3. Check `tsconfig.json` paths are correct

### Database Issues

#### Connection Refused
**Problem**: Cannot connect to PostgreSQL

**Solutions**:
1. Verify PostgreSQL is running: `pg_isready`
2. Check `DATABASE_URL` in `backend/.env`
3. Verify database exists: `psql -l`
4. Check user permissions

#### Migration Errors
**Problem**: Schema migration fails

**Solutions**:
1. Ensure database exists
2. Check user has CREATE privileges
3. Manually run SQL from `backend/src/database/schema.sql`
4. Check for existing tables that might conflict

### API Issues

#### CORS Errors
**Problem**: CORS policy blocking requests

**Solutions**:
1. Check `CORS_ORIGIN` in `backend/.env`
2. Ensure frontend URL matches CORS origin
3. Verify backend CORS middleware is configured

#### 404 on API Routes
**Problem**: API endpoints return 404

**Solutions**:
1. Verify routes are registered in `backend/src/index.ts`
2. Check API base URL in frontend `.env.local`
3. Ensure backend server is running
4. Check route paths match exactly

### Frontend Issues

#### Build Errors
**Problem**: Frontend build fails

**Solutions**:
1. Clear `node_modules` and reinstall
2. Check TypeScript errors: `npm run build`
3. Verify all dependencies are installed
4. Check for version conflicts

#### 3D Viewer Not Loading
**Problem**: Three.js components not rendering

**Solutions**:
1. Verify Three.js dependencies are installed
2. Check browser console for errors
3. Ensure WebGL is supported in browser
4. Check component imports are correct

### Calculation Issues

#### Incorrect RTT Results
**Problem**: Traffic analysis gives unexpected results

**Solutions**:
1. Verify input parameters are correct
2. Check building type matches expected values
3. Validate elevator parameters (speed, capacity)
4. Compare with Excel validation tools

#### Product Matching Issues
**Problem**: No products found or wrong matches

**Solutions**:
1. Check product database files exist
2. Verify product JSON structure is valid
3. Check search criteria are reasonable
4. Review product matching algorithm

### Performance Issues

#### Slow API Responses
**Problem**: API calls are slow

**Solutions**:
1. Enable Redis caching
2. Check database query performance
3. Optimize database indexes
4. Review calculation algorithms

#### Frontend Lag
**Problem**: UI is slow or unresponsive

**Solutions**:
1. Check for unnecessary re-renders
2. Optimize React components
3. Use React.memo for expensive components
4. Check for memory leaks

## Getting Help

1. Check error messages in console/logs
2. Review relevant documentation
3. Check GitHub issues (if applicable)
4. Verify environment configuration
5. Test with minimal configuration

## Debug Mode

Enable debug logging:
```bash
# Backend
DEBUG=* npm run dev:backend

# Frontend
# Check browser console for detailed errors
```

## Logs

- Backend logs: Check terminal output
- Frontend logs: Browser console (F12)
- Database logs: PostgreSQL logs
- API logs: Check server terminal

