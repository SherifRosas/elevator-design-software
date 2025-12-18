# Deployment Guide

## Docker Deployment

### Prerequisites
- Docker and Docker Compose installed

### Quick Start

1. **Start services:**
```bash
docker-compose up -d
```

This will start:
- PostgreSQL database on port 5432
- Redis on port 6379

2. **Set up database:**
```bash
# Run migrations
docker exec -it elevator-db psql -U postgres -d elevator_design -f /path/to/schema.sql

# Or use the migration script
npm run build:backend
docker exec -it elevator-backend npm run db:migrate
```

3. **Build and run backend:**
```bash
docker build -f Dockerfile.backend -t elevator-backend .
docker run -p 3001:3001 --env-file backend/.env elevator-backend
```

4. **Build and run frontend:**
```bash
docker build -f Dockerfile.frontend -t elevator-frontend .
docker run -p 80:80 elevator-frontend
```

### Full Stack with Docker Compose

Create `docker-compose.full.yml`:

```yaml
version: '3.8'

services:
  postgres:
    # ... (same as above)

  redis:
    # ... (same as above)

  backend:
    build:
      context: .
      dockerfile: Dockerfile.backend
    ports:
      - "3001:3001"
    environment:
      DATABASE_URL: postgresql://postgres:postgres@postgres:5432/elevator_design
      REDIS_URL: redis://redis:6379
    depends_on:
      - postgres
      - redis

  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    ports:
      - "80:80"
    depends_on:
      - backend
```

Run: `docker-compose -f docker-compose.full.yml up -d`

## Production Deployment

### Environment Variables

**Backend (.env):**
```env
NODE_ENV=production
DATABASE_URL=postgresql://user:password@host:5432/elevator_design
REDIS_URL=redis://host:6379
PORT=3001
CORS_ORIGIN=https://yourdomain.com
```

**Frontend (.env.production):**
```env
VITE_API_URL=https://api.yourdomain.com/api
```

### Build for Production

```bash
# Build all packages
npm run build

# Backend will be in backend/dist/
# Frontend will be in frontend/dist/
```

### Server Setup

1. **Backend:**
   - Use PM2 or similar process manager
   - Set up reverse proxy (nginx)
   - Configure SSL/TLS

2. **Frontend:**
   - Serve `frontend/dist/` with nginx or similar
   - Configure API proxy
   - Enable gzip compression

### Nginx Configuration

See `nginx.conf` for example configuration.

### Database Backup

```bash
# Backup
pg_dump -U postgres elevator_design > backup.sql

# Restore
psql -U postgres elevator_design < backup.sql
```

## Cloud Deployment

### AWS
- Use RDS for PostgreSQL
- Use ElastiCache for Redis
- Deploy backend to ECS or EC2
- Deploy frontend to S3 + CloudFront

### Heroku
- Use Heroku Postgres addon
- Use Heroku Redis addon
- Deploy backend as Heroku app
- Deploy frontend as separate app or static site

### Vercel/Netlify
- Frontend can deploy to Vercel/Netlify
- Backend needs separate hosting (Railway, Render, etc.)

## Monitoring

- Set up health check monitoring
- Monitor database connections
- Track API response times
- Set up error logging (Sentry, etc.)

## Security

- Use environment variables for secrets
- Enable HTTPS
- Set up CORS properly
- Use database connection pooling
- Implement rate limiting
- Regular security updates

