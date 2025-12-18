# Setup Guide

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+ (for database features)
- Redis (optional, for caching)

## Installation Steps

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all workspace dependencies
npm run install:all
```

Or install individually:
```bash
cd frontend && npm install
cd ../backend && npm install
cd ../shared && npm install
```

### 2. Environment Configuration

#### Backend (.env)
Create `backend/.env`:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/elevator_design
REDIS_URL=redis://localhost:6379
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

#### Frontend (.env.local)
Create `frontend/.env.local`:
```env
VITE_API_URL=http://localhost:3001/api
```

### 3. Database Setup

#### Create Database
```sql
CREATE DATABASE elevator_design;
```

#### Run Migrations
```bash
cd backend
npm run build
npm run db:migrate
```

Or manually:
```bash
psql -U postgres -d elevator_design -f src/database/schema.sql
```

### 4. Build Shared Package

```bash
cd shared
npm run build
```

### 5. Start Development Servers

#### Option 1: Run Both Together
```bash
npm run dev
```

#### Option 2: Run Separately
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 6. Access Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- API Health Check: http://localhost:3001/health

## Development Workflow

### Building for Production

```bash
# Build all packages
npm run build

# Build individually
npm run build:shared
npm run build:backend
npm run build:frontend
```

### Running Production Build

```bash
# Backend
cd backend
npm start

# Frontend (serve dist folder with a static server)
cd frontend
npm run preview
```

## Troubleshooting

### Port Already in Use
If port 3001 or 5173 is already in use:
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change port in `frontend/vite.config.ts`

### Database Connection Issues
- Verify PostgreSQL is running
- Check `DATABASE_URL` in `backend/.env`
- Ensure database exists and user has permissions

### Module Not Found Errors
- Run `npm run install:all` to ensure all dependencies are installed
- Build shared package: `cd shared && npm run build`
- Clear node_modules and reinstall if needed

### TypeScript Errors
- Ensure shared package is built: `cd shared && npm run build`
- Check that all workspace dependencies are installed

## Next Steps

1. Add more manufacturer products to `backend/src/data/manufacturers/products/`
2. Configure Redis for caching (optional)
3. Set up production environment variables
4. Configure SSL/TLS for production
5. Set up CI/CD pipeline


