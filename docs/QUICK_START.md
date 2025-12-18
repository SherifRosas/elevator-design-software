# Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites Check

- ✅ Node.js 18+ installed
- ✅ PostgreSQL 14+ installed and running
- ✅ npm or yarn installed

## Installation

### Option 1: Automated Setup (Recommended)

**Windows:**
```powershell
.\scripts\setup.ps1
```

**Linux/Mac:**
```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

### Option 2: Manual Setup

1. **Install dependencies:**
```bash
npm run install:all
```

2. **Build shared package:**
```bash
cd shared && npm run build && cd ..
```

3. **Set up environment:**
   - Copy `backend/.env.example` to `backend/.env`
   - Copy `frontend/.env.example` to `frontend/.env.local`
   - Update with your database credentials

4. **Set up database:**
```bash
# Create database
createdb elevator_design

# Run migrations
cd backend
npm run build
npm run db:migrate

# (Optional) Seed with sample data
npm run db:seed
```

## Start Development

```bash
# Start both frontend and backend
npm run dev
```

Or separately:
```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

## Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## First Steps

1. **Start Planning**: Click "Start Design Workflow" on the home page
2. **Enter Building Parameters**: Fill in your building details
3. **Run Traffic Analysis**: Get elevator system recommendations
4. **Select Product**: Choose from matching elevator products
5. **Check Compliance**: Verify ADA and safety compliance
6. **Generate Report**: Export your design as PDF

## Using Docker (Alternative)

If you prefer Docker:

```bash
# Start database and Redis
docker-compose up -d

# Then follow manual setup steps above
```

## Troubleshooting

See [Troubleshooting Guide](TROUBLESHOOTING.md) for common issues.

## Next Steps

- Read [Setup Guide](SETUP.md) for detailed configuration
- Check [API Documentation](API.md) for API usage
- Review [Features](FEATURES.md) for complete feature list

